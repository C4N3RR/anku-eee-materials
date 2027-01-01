const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const rootDir = path.resolve(__dirname, '..');
const pdfViewerSrc = fs.readFileSync(path.join(rootDir, 'portal-pdf-viewer.js'), 'utf8');

function createPdfTestDom({ mobile = true, width = 390, height = 844, dpr = 3 } = {}) {
  const dom = new JSDOM('<!doctype html><html lang="tr"><body><div id="stage"></div></body></html>', {
    url: 'https://c4n3rr.github.io/anku-eee-materials/',
    pretendToBeVisual: true,
    runScripts: 'outside-only',
  });
  const w = dom.window;
  Object.defineProperty(w, 'innerWidth', { configurable: true, value: width });
  Object.defineProperty(w, 'innerHeight', { configurable: true, value: height });
  Object.defineProperty(w, 'devicePixelRatio', { configurable: true, value: dpr });
  Object.defineProperty(w.navigator, 'userAgent', {
    configurable: true,
    value: mobile
      ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
      : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  });
  Object.defineProperty(w.navigator, 'maxTouchPoints', { configurable: true, value: mobile ? 5 : 0 });
  w.matchMedia = (q) => ({
    matches: mobile ? q.includes('coarse') : q.includes('fine'),
    addEventListener() {},
    removeEventListener() {},
  });

  const createdCanvases = [];
  const origCreate = w.document.createElement.bind(w.document);
  w.document.createElement = (tag, opts) => {
    const el = origCreate(tag, opts);
    if (String(tag).toLowerCase() === 'canvas') {
      createdCanvases.push(el);
      el.getContext = () => ({
        fillStyle: '#fff',
        fillRect() {},
        clearRect() {},
      });
    }
    return el;
  };

  vm.runInContext(pdfViewerSrc, dom.getInternalVMContext());
  return { dom, w, createdCanvases };
}

function makeFakePdfJs(numPages = 12, pageW = 595, pageH = 842) {
  const state = {
    getDocumentCalls: [],
    rendered: [],
    cleanups: [],
    docDestroyed: false,
    taskDestroyed: false,
  };

  const lib = {
    getDocument(params) {
      state.getDocumentCalls.push(params);
      const doc = {
        numPages,
        async getPage(pageNumber) {
          return {
            pageNumber,
            getViewport({ scale }) {
              return { width: pageW * scale, height: pageH * scale };
            },
            render({ viewport }) {
              state.rendered.push({ pageNumber, width: viewport.width, height: viewport.height });
              return {
                promise: Promise.resolve(),
                cancel() {},
              };
            },
            cleanup() {
              state.cleanups.push(pageNumber);
            },
          };
        },
        async destroy() {
          state.docDestroyed = true;
        },
      };
      return {
        promise: Promise.resolve(doc),
        async destroy() {
          state.taskDestroyed = true;
        },
      };
    },
  };

  return { lib, state };
}

test('computeCanvasSpec strictly caps GPU pixels and edge length across mobile zoom levels', (t) => {
  const { dom, w } = createPdfTestDom({ mobile: true });
  t.after(() => dom.window.close());
  const api = w.PortalPdfViewer;

  for (const zoom of [1, 1.5, 2, 3, 4]) {
    const spec = api.computeCanvasSpec({
      pageWidth: 595,
      pageHeight: 842,
      baseScale: 374 / 595,
      zoom,
      dpr: 3,
      mobile: true,
    });
    assert.ok(spec.pixelWidth <= api.MOBILE_MAX_CANVAS_EDGE, `width cap at zoom ${zoom}`);
    assert.ok(spec.pixelHeight <= api.MOBILE_MAX_CANVAS_EDGE, `height cap at zoom ${zoom}`);
    assert.ok(
      spec.pixelWidth * spec.pixelHeight <= api.MOBILE_MAX_CANVAS_PIXELS,
      `pixel cap at zoom ${zoom}: ${spec.pixelWidth * spec.pixelHeight}`
    );
    assert.ok(spec.pixelWidth >= 1 && spec.pixelHeight >= 1);
  }

  // Extreme aspect ratio poster page at max zoom still stays bounded
  const poster = api.computeCanvasSpec({
    pageWidth: 1000,
    pageHeight: 4000,
    baseScale: 0.4,
    zoom: 4,
    dpr: 3,
    mobile: true,
  });
  assert.ok(poster.pixelHeight <= api.MOBILE_MAX_CANVAS_EDGE);
  assert.ok(poster.pixelWidth * poster.pixelHeight <= api.MOBILE_MAX_CANVAS_PIXELS);

  // Desktop allows higher cap while remaining bounded
  const desktop = api.computeCanvasSpec({
    pageWidth: 595,
    pageHeight: 842,
    baseScale: 900 / 595,
    zoom: 4,
    dpr: 2,
    mobile: false,
  });
  assert.ok(desktop.pixelWidth <= api.DESKTOP_MAX_CANVAS_EDGE);
  assert.ok(desktop.pixelHeight <= api.DESKTOP_MAX_CANVAS_EDGE);
  assert.ok(desktop.pixelWidth * desktop.pixelHeight <= api.DESKTOP_MAX_CANVAS_PIXELS);
});

test('computePinchCommit keeps focal content anchored and clamps zoom & scroll', (t) => {
  const { dom, w } = createPdfTestDom({ mobile: true });
  t.after(() => dom.window.close());
  const api = w.PortalPdfViewer;

  const commit = api.computePinchCommit({
    startZoom: 1,
    targetZoom: 2,
    startScrollLeft: 0,
    startScrollTop: 100,
    startMidX: 200,
    startMidY: 300,
    endMidX: 200,
    endMidY: 300,
    padX: 10,
    padY: 10,
  });
  assert.equal(commit.zoom, 2);
  assert.equal(commit.ratio, 2);
  // Content point before zoom was (190, 390); after 2x it is (380, 780) + pad(10) - mid(200,300)
  assert.equal(commit.scrollLeft, 190);
  assert.equal(commit.scrollTop, 490);

  const clamped = api.computePinchCommit({
    startZoom: 2,
    targetZoom: 12,
    startScrollLeft: 0,
    startScrollTop: 0,
    startMidX: 50,
    startMidY: 50,
    endMidX: 500,
    endMidY: 500,
    padX: 0,
    padY: 0,
  });
  assert.equal(clamped.zoom, api.MAX_ZOOM);
  assert.equal(clamped.scrollLeft, 0);
  assert.equal(clamped.scrollTop, 0);
});

test('virtualized mobile rendering caps live canvases, evicts off-screen pages, and cleans up on close', async (t) => {
  const { dom, w, createdCanvases } = createPdfTestDom({ mobile: true, width: 390, height: 800, dpr: 3 });
  t.after(() => dom.window.close());
  const stage = w.document.getElementById('stage');
  const { lib, state } = makeFakePdfJs(15, 595, 842);

  await w.PortalPdfViewer.open({
    container: stage,
    data: new Uint8Array([37, 80, 68, 70, 45]),
    pdfjsLoader: async () => lib,
  });

  // Give slots realistic offsetTop positions since jsdom does not run CSS layout
  const viewport = stage.querySelector('.pdf-viewport');
  Object.defineProperty(viewport, 'clientWidth', { configurable: true, value: 390 });
  Object.defineProperty(viewport, 'clientHeight', { configurable: true, value: 800 });
  const slotEls = Array.from(stage.querySelectorAll('.pdf-page-slot'));
  assert.equal(slotEls.length, 15);
  slotEls.forEach((el, idx) => {
    Object.defineProperty(el, 'offsetTop', { configurable: true, value: idx * 540 });
  });

  // Initial state at 1x zoom: strictly <= 3 canvases rendered (never all 15)
  const initialState = w.PortalPdfViewer.getState();
  assert.equal(initialState.pageCount, 15);
  assert.ok(initialState.renderedPages.length >= 1 && initialState.renderedPages.length <= 3);

  // Zoom in to 2.5x: mobile zoomed cap shrinks active canvases to <= 2 and zeroes evicted canvases
  w.PortalPdfViewer.setZoom(2.5, { x: 195, y: 400 }, 0);
  await new Promise((r) => setTimeout(r, 20));
  const zoomedState = w.PortalPdfViewer.getState();
  assert.equal(zoomedState.zoom, 2.5);
  assert.ok(zoomedState.renderedPages.length >= 1 && zoomedState.renderedPages.length <= 2);

  // Verify every created canvas respects mobile GPU pixel cap
  for (const c of createdCanvases) {
    assert.ok(c.width <= w.PortalPdfViewer.MOBILE_MAX_CANVAS_EDGE);
    assert.ok(c.height <= w.PortalPdfViewer.MOBILE_MAX_CANVAS_EDGE);
    assert.ok(c.width * c.height <= w.PortalPdfViewer.MOBILE_MAX_CANVAS_PIXELS);
  }

  // Close viewer: all canvases must be explicitly zeroed (0x0) and removed, doc destroyed
  w.PortalPdfViewer.close();
  for (const c of createdCanvases) {
    assert.equal(c.width, 0);
    assert.equal(c.height, 0);
    assert.equal(c.isConnected, false);
  }
  assert.equal(state.docDestroyed, true);
  assert.equal(state.taskDestroyed, true);
  assert.equal(stage.querySelector('#viewerPdfRoot').classList.contains('hidden'), true);
});

test('pinch-to-zoom uses CSS transform during gesture and commits crisp zoom on touchend', async (t) => {
  const { dom, w } = createPdfTestDom({ mobile: true, width: 390, height: 800, dpr: 2 });
  t.after(() => dom.window.close());
  const stage = w.document.getElementById('stage');
  const { lib, state } = makeFakePdfJs(3, 595, 842);

  await w.PortalPdfViewer.open({
    container: stage,
    data: new Uint8Array([37, 80, 68, 70, 45]),
    pdfjsLoader: async () => lib,
  });

  const viewport = stage.querySelector('.pdf-viewport');
  const pagesStage = stage.querySelector('.pdf-pages-stage');
  viewport.getBoundingClientRect = () => ({ left: 0, top: 0, width: 390, height: 800, right: 390, bottom: 800 });
  const rendersBeforePinch = state.rendered.length;

  const makeTouchEvent = (type, touches) => {
    const ev = new w.Event(type, { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'touches', { value: touches });
    return ev;
  };

  viewport.dispatchEvent(makeTouchEvent('touchstart', [
    { clientX: 150, clientY: 300 },
    { clientX: 250, clientY: 300 },
  ]));
  assert.equal(pagesStage.classList.contains('is-pinching'), true);

  viewport.dispatchEvent(makeTouchEvent('touchmove', [
    { clientX: 100, clientY: 300 },
    { clientX: 300, clientY: 300 },
  ]));
  assert.match(pagesStage.style.transform, /scale\(2\.0000\)/);
  assert.equal(state.rendered.length, rendersBeforePinch, 'must not allocate/render canvases mid-pinch');

  viewport.dispatchEvent(makeTouchEvent('touchend', []));
  assert.equal(pagesStage.classList.contains('is-pinching'), false);
  assert.equal(pagesStage.style.transform, '');
  assert.equal(w.PortalPdfViewer.getState().zoom, 2);
  assert.equal(stage.querySelector('.pdf-zoom-label').textContent, '200%');

  w.PortalPdfViewer.close();
});

test('app.js routes mobile PDFs to PortalPdfViewer (range mode for >12MB) and cleans up on modal close', async (t) => {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const dom = new JSDOM(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ''), {
    url: 'https://c4n3rr.github.io/anku-eee-materials/',
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  });
  t.after(() => dom.window.close());

  const w = dom.window;
  const ctx = dom.getInternalVMContext();
  w.Blob = Blob;
  w.tailwind = {};
  w.scrollTo = () => {};
  w.lucide = { createIcons() {} };
  w.AbortSignal = AbortSignal;
  w.structuredClone = structuredClone;
  w.matchMedia = (q) => ({ matches: q.includes('coarse'), addEventListener() {}, removeEventListener() {} });
  Object.defineProperty(w.navigator, 'userAgent', {
    configurable: true,
    value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
  });
  Object.defineProperty(w.navigator, 'maxTouchPoints', { configurable: true, value: 5 });
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
    this.setAttribute('open', '');
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.removeAttribute('open');
    this.dispatchEvent(new w.Event('close'));
  };

  const pdfBytes = new Uint8Array(Buffer.from('%PDF-1.7\n%mock\n'));
  w.fetch = async (url) => {
    if (String(url).includes('mode=tree')) {
      return {
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({
          tree: [{
            id: 'course-1',
            name: 'EEE1001',
            mimeType: 'application/vnd.google-apps.folder',
            children: [
              { id: 'small-pdf-123456', name: 'Ders Notu.pdf', mimeType: 'application/pdf', size: '500000' },
              { id: 'huge-book-123456', name: 'Dev Kitap.pdf', mimeType: 'application/pdf', size: String(35 * 1024 * 1024) },
            ],
          }],
        }),
      };
    }
    if (String(url).includes('mode=media')) {
      let sent = false;
      return {
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/pdf', 'content-length': String(pdfBytes.length) }),
        body: {
          getReader() {
            return {
              async read() {
                if (sent) return { done: true, value: undefined };
                sent = true;
                return { done: false, value: pdfBytes };
              },
            };
          },
        },
      };
    }
    return { ok: true, status: 200, headers: new Headers(), json: async () => [], text: async () => '[]' };
  };

  for (const file of ['portal-language.js', 'portal-security.js', 'theme-init.js', 'portal-config.js', 'analytics-init.js', 'portal-pdf-viewer.js', 'app.js']) {
    vm.runInContext(fs.readFileSync(path.join(rootDir, file), 'utf8'), ctx);
  }

  // Intercept PortalPdfViewer.open / close to verify app.js routing
  const calls = [];
  let closedCount = 0;
  w.PortalPdfViewer = Object.freeze({
    ...w.PortalPdfViewer,
    open: async (opts) => {
      calls.push(opts);
      return { numPages: 5 };
    },
    close: () => {
      closedCount += 1;
    },
  });

  await new Promise((r) => setTimeout(r, 40));

  // 1. Small PDF on mobile opens in canvas PDF viewer (not Drive iframe)
  w.openViewerModal('small-pdf-123456', 'EEE1001');
  await new Promise((r) => setTimeout(r, 40));
  assert.equal(w.document.documentElement.classList.contains('viewer-modal-open'), true);
  assert.equal(w.document.getElementById('viewerFrame').classList.contains('hidden'), true);
  assert.equal(calls.length, 1);
  assert.ok(ArrayBuffer.isView(calls[0].data));

  // 2. Large PDF (>12MB) on mobile uses HTTP Range streaming (url + fileSize, no full RAM buffer)
  w.openViewerModal('huge-book-123456', 'EEE1001');
  await new Promise((r) => setTimeout(r, 40));
  assert.equal(calls.length, 2);
  assert.equal(calls[1].data, undefined);
  assert.match(calls[1].url, /mode=media&file=huge-book-123456/);
  assert.equal(calls[1].fileSize, 35 * 1024 * 1024);

  // 3. Closing viewer removes viewer-modal-open and closes PortalPdfViewer
  const beforeClose = closedCount;
  w.document.getElementById('viewerCloseBtn').click();
  assert.equal(w.document.documentElement.classList.contains('viewer-modal-open'), false);
  assert.ok(closedCount > beforeClose);
});
