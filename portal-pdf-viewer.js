(() => {
  'use strict';

  const MIN_ZOOM = 1;
  const MAX_ZOOM = 4;
  const ZOOM_STEP = 0.35;
  const DOUBLE_TAP_ZOOM = 2.2;
  const MOBILE_MAX_CANVAS_PIXELS = 3_000_000;
  const MOBILE_MAX_CANVAS_EDGE = 2048;
  const DESKTOP_MAX_CANVAS_PIXELS = 8_000_000;
  const DESKTOP_MAX_CANVAS_EDGE = 4096;
  const MAX_DPR = 2;
  const RANGE_CHUNK_SIZE = 1024 * 1024;

  const assetBaseUrl = (() => {
    try {
      const src = document.currentScript && document.currentScript.src;
      return new URL('.', src || window.location.href).href;
    } catch (_) {
      return './';
    }
  })();

  let cachedPdfJsPromise = null;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function isEnglish() {
    return (document.documentElement.lang || 'tr').toLowerCase() === 'en';
  }

  function label(tr, en) {
    return isEnglish() ? en : tr;
  }

  function isMobileLike(win = window) {
    try {
      const nav = win.navigator || {};
      const ua = nav.userAgent || '';
      const isTouchMac = nav.platform === 'MacIntel' && (nav.maxTouchPoints || 0) > 1;
      if (/Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua) || isTouchMac) {
        return true;
      }
      if (typeof win.matchMedia === 'function' && win.matchMedia('(pointer: coarse)').matches) {
        return true;
      }
      const width = Number(win.innerWidth) || 0;
      if (width > 0 && width < 768 && (nav.maxTouchPoints || 0) > 0) {
        return true;
      }
    } catch (_) {}
    return false;
  }

  function computeCanvasSpec({ pageWidth, pageHeight, baseScale, zoom, dpr, mobile }) {
    const safeBase = Math.max(0.05, Number(baseScale) || 1);
    const safeZoom = clamp(Number(zoom) || 1, MIN_ZOOM, MAX_ZOOM);
    const safeW = Math.max(1, Number(pageWidth) || 595);
    const safeH = Math.max(1, Number(pageHeight) || 842);
    const cssWidth = Math.max(1, Math.round(safeW * safeBase * safeZoom));
    const cssHeight = Math.max(1, Math.round(safeH * safeBase * safeZoom));

    const maxEdge = mobile ? MOBILE_MAX_CANVAS_EDGE : DESKTOP_MAX_CANVAS_EDGE;
    const maxPixels = mobile ? MOBILE_MAX_CANVAS_PIXELS : DESKTOP_MAX_CANVAS_PIXELS;
    let renderDpr = clamp(Number(dpr) || 1, 1, MAX_DPR);

    const edgeFactor = Math.min(1, maxEdge / (cssWidth * renderDpr), maxEdge / (cssHeight * renderDpr));
    renderDpr *= edgeFactor;

    const area = cssWidth * renderDpr * cssHeight * renderDpr;
    if (area > maxPixels) {
      renderDpr *= Math.sqrt(maxPixels / area);
    }

    const pixelWidth = Math.max(1, Math.min(maxEdge, Math.floor(cssWidth * renderDpr)));
    const pixelHeight = Math.max(1, Math.min(maxEdge, Math.floor(cssHeight * renderDpr)));
    const effectiveScale = safeBase * safeZoom * (pixelWidth / cssWidth);

    return {
      cssWidth,
      cssHeight,
      pixelWidth,
      pixelHeight,
      renderScale: effectiveScale,
    };
  }

  function computePinchCommit({
    startZoom,
    targetZoom,
    startScrollLeft,
    startScrollTop,
    startMidX,
    startMidY,
    endMidX,
    endMidY,
    padX = 0,
    padY = 0,
  }) {
    const safeStart = clamp(Number(startZoom) || 1, MIN_ZOOM, MAX_ZOOM);
    const nextZoom = clamp(Number(targetZoom) || safeStart, MIN_ZOOM, MAX_ZOOM);
    const ratio = nextZoom / safeStart;
    const contentX = Math.max(0, (Number(startScrollLeft) || 0) + (Number(startMidX) || 0) - padX);
    const contentY = Math.max(0, (Number(startScrollTop) || 0) + (Number(startMidY) || 0) - padY);
    const scrollLeft = Math.max(0, contentX * ratio + padX - (Number(endMidX) || 0));
    const scrollTop = Math.max(0, contentY * ratio + padY - (Number(endMidY) || 0));
    return { zoom: nextZoom, ratio, scrollLeft, scrollTop };
  }

  async function loadPdfJs() {
    if (!cachedPdfJsPromise) {
      const moduleUrl = new URL('assets/vendor/pdfjs/pdf.min.js', assetBaseUrl).href;
      const workerUrl = new URL('assets/vendor/pdfjs/pdf.worker.min.js', assetBaseUrl).href;
      cachedPdfJsPromise = import(moduleUrl).then((lib) => {
        if (lib && lib.GlobalWorkerOptions) {
          lib.GlobalWorkerOptions.workerSrc = workerUrl;
        }
        return lib;
      }).catch((err) => {
        cachedPdfJsPromise = null;
        throw err;
      });
    }
    return cachedPdfJsPromise;
  }

  let sessionToken = 0;
  let rootEl = null;
  let viewportEl = null;
  let stageEl = null;
  let listEl = null;
  let counterEl = null;
  let zoomLabelEl = null;
  let zoomOutBtn = null;
  let zoomInBtn = null;
  let zoomResetBtn = null;

  let pdfDoc = null;
  let loadingTask = null;
  let slots = [];
  let zoom = 1;
  let currentPage = 1;
  let fitWidth = 360;
  let mobileMode = false;
  let active = false;

  let scrollRafId = 0;
  let zoomCommitTimer = null;
  let resizeTimer = null;
  let rendering = false;
  let renderPending = false;
  let windowListenerAttached = false;

  let pinchState = null;
  let lastTap = null;

  function clearTimer(id) {
    if (id !== null) clearTimeout(id);
    return null;
  }

  function releaseSlotCanvas(slot) {
    if (!slot) return;
    if (slot.renderTask) {
      try { slot.renderTask.cancel(); } catch (_) {}
      slot.renderTask = null;
    }
    if (slot.canvas) {
      slot.canvas.width = 0;
      slot.canvas.height = 0;
      slot.canvas.remove();
      slot.canvas = null;
    }
    if (slot.el) {
      slot.el.classList.remove('is-rendered');
    }
    slot.renderedKey = '';
    if (slot.pageProxy) {
      try { slot.pageProxy.cleanup(); } catch (_) {}
      slot.pageProxy = null;
    }
  }

  function updateToolbar() {
    if (counterEl) {
      counterEl.textContent = slots.length ? `${currentPage} / ${slots.length}` : '—';
    }
    if (zoomLabelEl) {
      zoomLabelEl.textContent = `${Math.round(zoom * 100)}%`;
    }
    if (zoomOutBtn) zoomOutBtn.disabled = zoom <= MIN_ZOOM + 0.01;
    if (zoomInBtn) zoomInBtn.disabled = zoom >= MAX_ZOOM - 0.01;
  }

  function applyLanguage() {
    if (!rootEl) return;
    rootEl.setAttribute('aria-label', label('PDF Önizleme', 'PDF Preview'));
    const toolbar = rootEl.querySelector('.pdf-toolbar');
    if (toolbar) toolbar.setAttribute('aria-label', label('PDF Yakınlaştırma Kontrolleri', 'PDF Zoom Controls'));
    if (zoomOutBtn) {
      const t = label('Uzaklaştır', 'Zoom out');
      zoomOutBtn.title = t;
      zoomOutBtn.setAttribute('aria-label', t);
    }
    if (zoomInBtn) {
      const t = label('Yakınlaştır', 'Zoom in');
      zoomInBtn.title = t;
      zoomInBtn.setAttribute('aria-label', t);
    }
    if (zoomResetBtn) {
      const t = label('Yakınlaştırmayı sıfırla', 'Reset zoom');
      zoomResetBtn.title = t;
      zoomResetBtn.setAttribute('aria-label', t);
    }
  }

  function getStagePadding() {
    if (!stageEl || typeof window.getComputedStyle !== 'function') return { padX: 8, padY: 10 };
    const cs = window.getComputedStyle(stageEl);
    return {
      padX: parseFloat(cs.paddingLeft) || 8,
      padY: parseFloat(cs.paddingTop) || 10,
    };
  }

  function measureFitWidth() {
    if (!viewportEl) return 360;
    const { padX } = getStagePadding();
    const raw = viewportEl.clientWidth || window.innerWidth || 360;
    const maxDesktopWidth = mobileMode ? raw : Math.min(raw, 960);
    return Math.max(200, maxDesktopWidth - padX * 2);
  }

  function applySlotDimensions(slot) {
    const baseScale = fitWidth / slot.naturalWidth;
    slot.baseScale = baseScale;
    slot.cssWidth = Math.max(1, Math.round(slot.naturalWidth * baseScale * zoom));
    slot.cssHeight = Math.max(1, Math.round(slot.naturalHeight * baseScale * zoom));
    if (slot.el) {
      slot.el.style.width = `${slot.cssWidth}px`;
      slot.el.style.height = `${slot.cssHeight}px`;
    }
  }

  function layoutAllSlots() {
    for (let i = 0; i < slots.length; i += 1) {
      applySlotDimensions(slots[i]);
    }
  }

  function getVisibleWindow() {
    if (!viewportEl || !slots.length) return { visible: [], desired: [], primaryPage: 1 };

    const viewTop = viewportEl.scrollTop;
    const viewHeight = viewportEl.clientHeight || window.innerHeight || 640;
    const viewBottom = viewTop + viewHeight;
    const viewMid = viewTop + viewHeight / 2;

    const visible = [];
    let closestPage = 1;
    let closestDist = Infinity;

    for (let i = 0; i < slots.length; i += 1) {
      const slot = slots[i];
      const top = slot.el ? slot.el.offsetTop : 0;
      const height = slot.cssHeight || 1;
      const bottom = top + height;
      const mid = top + height / 2;
      const dist = Math.abs(mid - viewMid);
      if (dist < closestDist) {
        closestDist = dist;
        closestPage = slot.pageNumber;
      }
      if (bottom >= viewTop - 24 && top <= viewBottom + 24) {
        visible.push({ slot, dist });
      }
    }

    if (!visible.length && slots[closestPage - 1]) {
      visible.push({ slot: slots[closestPage - 1], dist: 0 });
    }

    visible.sort((a, b) => a.dist - b.dist);

    // Strictly cap concurrent canvases so mobile Safari GPU memory stays low even at 4x zoom.
    const zoomedOnMobile = mobileMode && zoom > 1.25;
    const maxCanvases = zoomedOnMobile ? 2 : (mobileMode ? 3 : 5);
    const buffer = zoomedOnMobile ? 0 : 1;

    const desiredMap = new Map();
    for (const entry of visible) {
      if (desiredMap.size >= maxCanvases) break;
      desiredMap.set(entry.slot.pageNumber, entry.slot);
    }

    if (buffer > 0 && desiredMap.size < maxCanvases) {
      const anchor = visible[0].slot.pageNumber;
      for (let delta = 1; delta <= buffer && desiredMap.size < maxCanvases; delta += 1) {
        for (const candidateNum of [anchor + delta, anchor - delta]) {
          if (candidateNum >= 1 && candidateNum <= slots.length && !desiredMap.has(candidateNum) && desiredMap.size < maxCanvases) {
            desiredMap.set(candidateNum, slots[candidateNum - 1]);
          }
        }
      }
    }

    return {
      visible: visible.map((v) => v.slot),
      desired: Array.from(desiredMap.values()),
      primaryPage: closestPage,
    };
  }

  function evictOutsideWindow(desiredSet) {
    for (let i = 0; i < slots.length; i += 1) {
      const slot = slots[i];
      if (!desiredSet.has(slot.pageNumber) && (slot.canvas || slot.renderTask || slot.pageProxy)) {
        releaseSlotCanvas(slot);
      }
    }
  }

  function scheduleRender(debounceMs = 0) {
    if (!active || !pdfDoc) return;
    if (pinchState) return;
    if (debounceMs > 0) {
      zoomCommitTimer = clearTimer(zoomCommitTimer);
      zoomCommitTimer = setTimeout(() => {
        zoomCommitTimer = null;
        processRenderQueue();
      }, debounceMs);
      return;
    }
    processRenderQueue();
  }

  async function renderSlot(slot, token) {
    if (!pdfDoc || token !== sessionToken || pinchState) return;

    let page = slot.pageProxy;
    if (!page) {
      page = await pdfDoc.getPage(slot.pageNumber);
      if (token !== sessionToken || !active) {
        try { page.cleanup(); } catch (_) {}
        return;
      }
      slot.pageProxy = page;
      const naturalVp = page.getViewport({ scale: 1 });
      if (
        naturalVp.width > 0 &&
        naturalVp.height > 0 &&
        (Math.abs(naturalVp.width - slot.naturalWidth) > 1 || Math.abs(naturalVp.height - slot.naturalHeight) > 1)
      ) {
        slot.naturalWidth = naturalVp.width;
        slot.naturalHeight = naturalVp.height;
        applySlotDimensions(slot);
      }
    }

    const spec = computeCanvasSpec({
      pageWidth: slot.naturalWidth,
      pageHeight: slot.naturalHeight,
      baseScale: slot.baseScale,
      zoom,
      dpr: window.devicePixelRatio || 1,
      mobile: mobileMode,
    });

    const renderKey = `${spec.pixelWidth}x${spec.pixelHeight}@${spec.renderScale.toFixed(4)}`;
    if (slot.renderedKey === renderKey && slot.canvas && slot.canvas.isConnected) {
      return;
    }

    if (slot.renderTask) {
      try { slot.renderTask.cancel(); } catch (_) {}
      slot.renderTask = null;
    }

    // On mobile at high zoom, release the previous canvas before allocating a fresh one
    // to keep transient GPU memory strictly below one page allocation.
    const previousCanvas = slot.canvas;
    if (mobileMode && zoom > 1.8 && previousCanvas) {
      previousCanvas.width = 0;
      previousCanvas.height = 0;
      previousCanvas.remove();
      slot.canvas = null;
      slot.renderedKey = '';
    }

    const canvas = document.createElement('canvas');
    canvas.width = spec.pixelWidth;
    canvas.height = spec.pixelHeight;
    canvas.setAttribute('aria-hidden', 'true');

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      canvas.width = 0;
      canvas.height = 0;
      return;
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, spec.pixelWidth, spec.pixelHeight);

    const viewport = page.getViewport({ scale: spec.renderScale });
    const renderTask = page.render({
      canvasContext: ctx,
      viewport,
      intent: 'display',
    });
    slot.renderTask = renderTask;

    try {
      await renderTask.promise;
    } catch (err) {
      canvas.width = 0;
      canvas.height = 0;
      if (slot.renderTask === renderTask) slot.renderTask = null;
      if (err && err.name === 'RenderingCancelledException') return;
      throw err;
    }

    if (slot.renderTask === renderTask) slot.renderTask = null;

    if (token !== sessionToken || !active || !slot.el) {
      canvas.width = 0;
      canvas.height = 0;
      return;
    }

    if (slot.canvas && slot.canvas !== canvas) {
      slot.canvas.width = 0;
      slot.canvas.height = 0;
      slot.canvas.remove();
    }

    slot.canvas = canvas;
    slot.renderedKey = renderKey;
    slot.el.appendChild(canvas);
    slot.el.classList.add('is-rendered');

    if (mobileMode && slot.pageProxy) {
      try { slot.pageProxy.cleanup(); } catch (_) {}
      slot.pageProxy = null;
    }
  }

  async function processRenderQueue() {
    if (!active || !pdfDoc || pinchState) return;
    if (rendering) {
      renderPending = true;
      return;
    }
    rendering = true;
    const token = sessionToken;

    try {
      do {
        renderPending = false;
        if (!active || !pdfDoc || token !== sessionToken || pinchState) break;

        const { desired, primaryPage } = getVisibleWindow();
        if (primaryPage !== currentPage) {
          currentPage = primaryPage;
          updateToolbar();
        }

        const desiredSet = new Set(desired.map((s) => s.pageNumber));
        evictOutsideWindow(desiredSet);

        for (const slot of desired) {
          if (!active || !pdfDoc || token !== sessionToken || pinchState || renderPending) break;
          try {
            await renderSlot(slot, token);
          } catch (err) {
            if (token === sessionToken) {
              console.warn('PDF page render error:', slot.pageNumber, err);
            }
          }
        }
      } while (renderPending && active && pdfDoc && token === sessionToken && !pinchState);
    } finally {
      rendering = false;
    }
  }

  function setZoom(nextZoom, anchor = null, debounceMs = 110) {
    if (!active || !viewportEl || !slots.length) return;
    const prevZoom = zoom;
    const clamped = clamp(Number(nextZoom) || 1, MIN_ZOOM, MAX_ZOOM);
    if (Math.abs(clamped - prevZoom) < 0.005) {
      updateToolbar();
      return;
    }

    const viewW = viewportEl.clientWidth || 360;
    const viewH = viewportEl.clientHeight || 640;
    const midX = anchor && Number.isFinite(anchor.x) ? anchor.x : viewW / 2;
    const midY = anchor && Number.isFinite(anchor.y) ? anchor.y : viewH / 2;
    const { padX, padY } = getStagePadding();

    const commit = computePinchCommit({
      startZoom: prevZoom,
      targetZoom: clamped,
      startScrollLeft: viewportEl.scrollLeft,
      startScrollTop: viewportEl.scrollTop,
      startMidX: midX,
      startMidY: midY,
      endMidX: midX,
      endMidY: midY,
      padX,
      padY,
    });

    zoom = commit.zoom;
    layoutAllSlots();
    viewportEl.scrollLeft = commit.scrollLeft;
    viewportEl.scrollTop = commit.scrollTop;
    updateToolbar();
    scheduleRender(debounceMs);
  }

  function onScroll() {
    if (!active || pinchState) return;
    if (scrollRafId) return;
    const raf = typeof window.requestAnimationFrame === 'function'
      ? window.requestAnimationFrame
      : (cb) => setTimeout(cb, 16);
    scrollRafId = raf(() => {
      scrollRafId = 0;
      if (!active || pinchState) return;
      const { primaryPage } = getVisibleWindow();
      if (primaryPage !== currentPage) {
        currentPage = primaryPage;
        updateToolbar();
      }
      scheduleRender(0);
    });
  }

  function getTouchPair(touches) {
    const a = touches[0];
    const b = touches[1];
    const rect = viewportEl.getBoundingClientRect();
    return {
      dist: Math.max(10, Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY)),
      midX: (a.clientX + b.clientX) / 2 - rect.left,
      midY: (a.clientY + b.clientY) / 2 - rect.top,
    };
  }

  function cancelInFlightRenders() {
    zoomCommitTimer = clearTimer(zoomCommitTimer);
    for (let i = 0; i < slots.length; i += 1) {
      if (slots[i].renderTask) {
        try { slots[i].renderTask.cancel(); } catch (_) {}
        slots[i].renderTask = null;
      }
    }
  }

  function onTouchStart(event) {
    if (!active || !viewportEl || !stageEl) return;
    if (event.touches.length === 2) {
      event.preventDefault();
      lastTap = null;
      cancelInFlightRenders();
      const pair = getTouchPair(event.touches);
      pinchState = {
        startDist: pair.dist,
        startMidX: pair.midX,
        startMidY: pair.midY,
        lastMidX: pair.midX,
        lastMidY: pair.midY,
        startZoom: zoom,
        liveZoom: zoom,
        startScrollLeft: viewportEl.scrollLeft,
        startScrollTop: viewportEl.scrollTop,
        contentX: viewportEl.scrollLeft + pair.midX,
        contentY: viewportEl.scrollTop + pair.midY,
      };
      stageEl.classList.add('is-pinching');
      return;
    }

    if (event.touches.length === 1 && !pinchState) {
      const t = event.touches[0];
      const now = event.timeStamp || Date.now();
      if (
        lastTap &&
        now - lastTap.time <= 300 &&
        Math.hypot(t.clientX - lastTap.x, t.clientY - lastTap.y) <= 32
      ) {
        event.preventDefault();
        lastTap = null;
        const rect = viewportEl.getBoundingClientRect();
        const next = zoom > 1.25 ? MIN_ZOOM : DOUBLE_TAP_ZOOM;
        setZoom(next, { x: t.clientX - rect.left, y: t.clientY - rect.top }, 60);
      } else {
        lastTap = { x: t.clientX, y: t.clientY, time: now };
      }
    }
  }

  function onTouchMove(event) {
    if (!active) return;
    if (event.touches.length === 1 && !pinchState && lastTap) {
      const t = event.touches[0];
      if (Math.hypot(t.clientX - lastTap.x, t.clientY - lastTap.y) > 10) {
        lastTap = null;
      }
      return;
    }
    if (!pinchState || !stageEl) return;
    if (event.touches.length !== 2) return;
    event.preventDefault();
    const pair = getTouchPair(event.touches);
    const targetZoom = clamp(pinchState.startZoom * (pair.dist / pinchState.startDist), MIN_ZOOM, MAX_ZOOM);
    const ratio = targetZoom / pinchState.startZoom;
    pinchState.liveZoom = targetZoom;
    pinchState.lastMidX = pair.midX;
    pinchState.lastMidY = pair.midY;

    const tx = pair.midX + pinchState.startScrollLeft - pinchState.contentX * ratio;
    const ty = pair.midY + pinchState.startScrollTop - pinchState.contentY * ratio;
    stageEl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${ratio.toFixed(4)})`;
    if (zoomLabelEl) zoomLabelEl.textContent = `${Math.round(targetZoom * 100)}%`;
  }

  function finishPinch() {
    if (!pinchState || !stageEl || !viewportEl) return;
    const state = pinchState;
    pinchState = null;
    stageEl.classList.remove('is-pinching');
    stageEl.style.transform = '';

    const { padX, padY } = getStagePadding();
    const commit = computePinchCommit({
      startZoom: state.startZoom,
      targetZoom: state.liveZoom,
      startScrollLeft: state.startScrollLeft,
      startScrollTop: state.startScrollTop,
      startMidX: state.startMidX,
      startMidY: state.startMidY,
      endMidX: state.lastMidX,
      endMidY: state.lastMidY,
      padX,
      padY,
    });

    zoom = commit.zoom;
    layoutAllSlots();
    viewportEl.scrollLeft = commit.scrollLeft;
    viewportEl.scrollTop = commit.scrollTop;
    updateToolbar();
    scheduleRender(120);
  }

  function onTouchEnd(event) {
    if (pinchState && event.touches.length < 2) {
      finishPinch();
    }
  }

  function onGestureBlock(event) {
    if (active) event.preventDefault();
  }

  function onWheel(event) {
    if (!active || !(event.ctrlKey || event.metaKey)) return;
    event.preventDefault();
    const rect = viewportEl.getBoundingClientRect();
    const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
    setZoom(zoom * factor, { x: event.clientX - rect.left, y: event.clientY - rect.top }, 120);
  }

  function onResize() {
    if (!active || !pdfDoc) return;
    resizeTimer = clearTimer(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeTimer = null;
      if (!active || !pdfDoc) return;
      const nextFit = measureFitWidth();
      if (Math.abs(nextFit - fitWidth) < 4) return;
      fitWidth = nextFit;
      layoutAllSlots();
      scheduleRender(80);
    }, 120);
  }

  function onToolbarClick(event) {
    const btn = event.target instanceof Element ? event.target.closest('[data-pdf-action]') : null;
    if (!btn || !active) return;
    const action = btn.getAttribute('data-pdf-action');
    if (action === 'zoom-in') setZoom(zoom + ZOOM_STEP, null, 80);
    else if (action === 'zoom-out') setZoom(zoom - ZOOM_STEP, null, 80);
    else if (action === 'zoom-reset') setZoom(MIN_ZOOM, null, 60);
  }

  function ensureDom(container) {
    if (!container) return null;
    if (rootEl && rootEl.parentElement === container) return rootEl;

    const existing = container.querySelector('#viewerPdfRoot');
    if (existing) existing.remove();

    rootEl = document.createElement('div');
    rootEl.id = 'viewerPdfRoot';
    rootEl.className = 'pdf-viewer-root hidden';
    rootEl.innerHTML = `
      <div class="pdf-viewport" tabindex="0">
        <div class="pdf-pages-stage">
          <div class="pdf-pages-list"></div>
        </div>
      </div>
      <div class="pdf-toolbar" role="toolbar">
        <span class="pdf-page-counter" aria-live="polite">—</span>
        <span class="pdf-toolbar-sep" aria-hidden="true"></span>
        <button type="button" class="pdf-tool-btn" data-pdf-action="zoom-out">−</button>
        <button type="button" class="pdf-tool-btn pdf-zoom-label" data-pdf-action="zoom-reset">100%</button>
        <button type="button" class="pdf-tool-btn" data-pdf-action="zoom-in">+</button>
      </div>
    `;
    container.appendChild(rootEl);

    viewportEl = rootEl.querySelector('.pdf-viewport');
    stageEl = rootEl.querySelector('.pdf-pages-stage');
    listEl = rootEl.querySelector('.pdf-pages-list');
    counterEl = rootEl.querySelector('.pdf-page-counter');
    zoomLabelEl = rootEl.querySelector('.pdf-zoom-label');
    zoomOutBtn = rootEl.querySelector('[data-pdf-action="zoom-out"]');
    zoomInBtn = rootEl.querySelector('[data-pdf-action="zoom-in"]');
    zoomResetBtn = rootEl.querySelector('[data-pdf-action="zoom-reset"]');

    applyLanguage();

    viewportEl.addEventListener('scroll', onScroll, { passive: true });
    viewportEl.addEventListener('touchstart', onTouchStart, { passive: false });
    viewportEl.addEventListener('touchmove', onTouchMove, { passive: false });
    viewportEl.addEventListener('touchend', onTouchEnd, { passive: true });
    viewportEl.addEventListener('touchcancel', onTouchEnd, { passive: true });
    viewportEl.addEventListener('wheel', onWheel, { passive: false });
    rootEl.addEventListener('gesturestart', onGestureBlock, { passive: false });
    rootEl.addEventListener('gesturechange', onGestureBlock, { passive: false });
    rootEl.addEventListener('gestureend', onGestureBlock, { passive: false });
    rootEl.querySelector('.pdf-toolbar').addEventListener('click', onToolbarClick);

    if (!windowListenerAttached) {
      window.addEventListener('resize', onResize, { passive: true });
      windowListenerAttached = true;
    }

    return rootEl;
  }

  function close() {
    sessionToken += 1;
    active = false;
    pinchState = null;
    lastTap = null;
    renderPending = false;
    zoomCommitTimer = clearTimer(zoomCommitTimer);
    resizeTimer = clearTimer(resizeTimer);
    if (scrollRafId) {
      try {
        if (typeof window.cancelAnimationFrame === 'function') window.cancelAnimationFrame(scrollRafId);
        else clearTimeout(scrollRafId);
      } catch (_) {}
      scrollRafId = 0;
    }

    for (let i = 0; i < slots.length; i += 1) {
      releaseSlotCanvas(slots[i]);
    }
    slots = [];

    if (listEl) listEl.replaceChildren();
    if (stageEl) {
      stageEl.classList.remove('is-pinching');
      stageEl.style.transform = '';
    }
    if (viewportEl) {
      viewportEl.scrollTop = 0;
      viewportEl.scrollLeft = 0;
    }
    if (rootEl) rootEl.classList.add('hidden');

    const taskToDestroy = loadingTask;
    loadingTask = null;
    const docToDestroy = pdfDoc;
    pdfDoc = null;

    if (docToDestroy && typeof docToDestroy.destroy === 'function') {
      Promise.resolve(docToDestroy.destroy()).catch(() => {});
    }
    if (taskToDestroy && typeof taskToDestroy.destroy === 'function') {
      Promise.resolve(taskToDestroy.destroy()).catch(() => {});
    }

    zoom = MIN_ZOOM;
    currentPage = 1;
    updateToolbar();
  }

  async function open({
    container,
    data = null,
    url = null,
    httpHeaders = null,
    fileSize = 0,
    onProgress = null,
    pdfjsLoader = null,
  }) {
    close();
    const token = sessionToken;
    ensureDom(container);
    if (!rootEl || !viewportEl || !listEl) {
      throw new Error('PDF viewer container unavailable');
    }

    mobileMode = isMobileLike(window);
    zoom = MIN_ZOOM;
    currentPage = 1;

    const pdfjsLib = await (typeof pdfjsLoader === 'function' ? pdfjsLoader() : loadPdfJs());
    if (token !== sessionToken) return null;

    const standardFontDataUrl = new URL('assets/vendor/pdfjs/standard_fonts/', assetBaseUrl).href;
    const docParams = {
      isEvalSupported: false,
      useSystemFonts: true,
      standardFontDataUrl,
      maxImageSize: mobileMode ? 4 * 1024 * 1024 : 16 * 1024 * 1024,
    };

    if (data && ArrayBuffer.isView(data)) {
      docParams.data = data instanceof Uint8Array
        ? data
        : new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    } else if (url) {
      docParams.url = url;
      if (httpHeaders) docParams.httpHeaders = httpHeaders;
      docParams.rangeChunkSize = RANGE_CHUNK_SIZE;
      docParams.disableAutoFetch = true;
      docParams.disableStream = true;
      if (Number(fileSize) > 0) docParams.length = Number(fileSize);
    } else {
      throw new Error('No PDF source provided');
    }

    const task = pdfjsLib.getDocument(docParams);
    loadingTask = task;

    if (typeof onProgress === 'function') {
      task.onProgress = (progressData) => {
        if (token !== sessionToken) return;
        onProgress(progressData);
      };
    }

    const doc = await task.promise;
    if (token !== sessionToken) {
      try { await doc.destroy(); } catch (_) {}
      return null;
    }

    pdfDoc = doc;
    active = true;
    rootEl.classList.remove('hidden');

    const firstPage = await doc.getPage(1);
    if (token !== sessionToken) {
      try { firstPage.cleanup(); } catch (_) {}
      return null;
    }

    const defaultVp = firstPage.getViewport({ scale: 1 });
    const defaultW = Math.max(1, defaultVp.width || 595);
    const defaultH = Math.max(1, defaultVp.height || 842);

    fitWidth = measureFitWidth();
    const fragment = document.createDocumentFragment();
    slots = [];

    for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber += 1) {
      const slotEl = document.createElement('div');
      slotEl.className = 'pdf-page-slot';
      slotEl.dataset.page = String(pageNumber);

      const placeholder = document.createElement('span');
      placeholder.className = 'pdf-page-placeholder';
      placeholder.textContent = String(pageNumber);
      slotEl.appendChild(placeholder);

      const slot = {
        pageNumber,
        naturalWidth: defaultW,
        naturalHeight: defaultH,
        baseScale: 1,
        cssWidth: 1,
        cssHeight: 1,
        el: slotEl,
        canvas: null,
        renderedKey: '',
        renderTask: null,
        pageProxy: pageNumber === 1 ? firstPage : null,
      };
      applySlotDimensions(slot);
      slots.push(slot);
      fragment.appendChild(slotEl);
    }

    listEl.replaceChildren(fragment);
    viewportEl.scrollTop = 0;
    viewportEl.scrollLeft = 0;
    updateToolbar();

    await processRenderQueue();
    return { numPages: doc.numPages };
  }

  function getState() {
    return {
      active,
      mobileMode,
      zoom,
      currentPage,
      pageCount: slots.length,
      renderedPages: slots.filter((s) => !!(s.canvas && s.canvas.isConnected)).map((s) => s.pageNumber),
    };
  }

  window.PortalPdfViewer = Object.freeze({
    MIN_ZOOM,
    MAX_ZOOM,
    MOBILE_MAX_CANVAS_PIXELS,
    MOBILE_MAX_CANVAS_EDGE,
    DESKTOP_MAX_CANVAS_PIXELS,
    DESKTOP_MAX_CANVAS_EDGE,
    isMobileLike,
    computeCanvasSpec,
    computePinchCommit,
    open,
    close,
    setZoom,
    applyLanguage,
    getState,
  });
})();
