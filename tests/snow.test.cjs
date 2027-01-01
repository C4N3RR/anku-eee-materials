const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const rootDir = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(rootDir, 'portal-snow.js'), 'utf8');
const START = Date.parse('2026-12-20T00:00:00+03:00');
const END = Date.parse('2027-01-10T00:00:00+03:00');

function contextAt(now, options = {}) {
  const html = options.loading
    ? '<!doctype html><html lang="tr"><head></head><body></body></html>'
    : '<!doctype html><html lang="tr"><body><button id="snowToggleBtn" hidden></button><dialog id="viewerModal"></dialog></body></html>';
  const dom = new JSDOM(html, {
    url: options.url || 'https://example.test/',
    pretendToBeVisual: true,
  });
  const { window } = dom;
  let clock = now;
  const timers = [];
  let nextTimer = 1;
  const rafs = new Map();
  let nextRaf = 1;
  const storage = new Map(Object.entries(options.storage || {}));
  const winListeners = new Map();
  const docListeners = new Map();
  const originalWinAdd = window.addEventListener.bind(window);
  const originalWinRemove = window.removeEventListener.bind(window);
  const originalDocAdd = window.document.addEventListener.bind(window.document);
  const originalDocRemove = window.document.removeEventListener.bind(window.document);

  window.innerWidth = options.width || 1024;
  window.innerHeight = options.height || 768;
  window.devicePixelRatio = options.dpr || 1;
  Object.defineProperty(window.document, 'visibilityState', { configurable: true, value: 'visible' });
  Object.defineProperty(window.document, 'hidden', { configurable: true, value: false });
  if (options.loading) {
    Object.defineProperty(window.document, 'readyState', { configurable: true, value: 'loading' });
  } else {
    Object.defineProperty(window.document, 'readyState', { configurable: true, value: 'complete' });
  }
  if (options.intro) {
    window.document.documentElement.classList.add('portal-intro-active');
  }
  if (options.dark) {
    window.document.documentElement.classList.add('dark');
  }

  const fakeStorage = {
    getItem(key) {
      if (options.throwGet) throw new Error('get');
      return storage.has(key) ? storage.get(key) : null;
    },
    setItem(key, value) {
      if (options.throwSet) throw new Error('set');
      storage.set(key, String(value));
    },
  };
  Object.defineProperty(window, 'localStorage', { configurable: true, value: fakeStorage });
  if (options.userAgent) Object.defineProperty(window.navigator, 'userAgent', { configurable: true, value: options.userAgent });
  const workerInstances = [];
  if (options.worker) {
    class FakeOffscreenCanvas {
      constructor(width, height) { this.width = width; this.height = height; }
      getContext() { return makeCtx({ id: 'offscreen' }); }
    }
    class FakeWorker {
      constructor(url) { this.url = url; this.messages = []; this.terminated = false; workerInstances.push(this); }
      postMessage(message) { this.messages.push(message); }
      terminate() { this.terminated = true; }
    }
    window.OffscreenCanvas = FakeOffscreenCanvas;
    window.Worker = FakeWorker;
    window.HTMLCanvasElement.prototype.transferControlToOffscreen = function transferControlToOffscreen() {
      return new FakeOffscreenCanvas(this.width, this.height);
    };
  }

  const media = {
    '(prefers-reduced-motion: reduce)': {
      matches: !!options.reduce,
      listeners: new Set(),
      addEventListener(type, fn) { this.listeners.add(fn); this.fn = fn; },
      removeEventListener(type, fn) { this.listeners.delete(fn); },
      addListener(fn) { this.listeners.add(fn); this.fn = fn; },
      removeListener(fn) { this.listeners.delete(fn); },
    },
    '(pointer: fine)': { matches: options.fine !== false },
    '(pointer: coarse)': { matches: !!options.coarse },
  };
  window.matchMedia = (query) => media[query] || { matches: false };
  window.requestAnimationFrame = (fn) => { const id = nextRaf++; rafs.set(id, fn); return id; };
  window.cancelAnimationFrame = (id) => rafs.delete(id);
  window.setTimeout = (fn, delay) => {
    const id = nextTimer++;
    timers.push({ id, fn, delay, cancelled: false });
    return id;
  };
  window.clearTimeout = (id) => {
    const item = timers.find((entry) => entry.id === id);
    if (item) item.cancelled = true;
  };

  const drawOps = { clearRect: [], drawImage: [], rotate: [], translate: [], setTransform: [], ctxCount: 0, spriteCtxCount: 0 };
  const makeCtx = (canvasEl) => {
    const isMain = canvasEl.id === 'portalSnowCanvas';
    drawOps.ctxCount += 1;
    if (!isMain) drawOps.spriteCtxCount += 1;
    return {
      setTransform(...args) { if (isMain) drawOps.setTransform.push(args); },
      clearRect(...args) { if (isMain) drawOps.clearRect.push(args); },
      createRadialGradient() { return { addColorStop() {} }; },
      fillRect() {},
      beginPath() {},
      arc() {},
      fill() {},
      stroke() {},
      moveTo() {},
      lineTo() {},
      closePath() {},
      save() {},
      restore() {},
      translate(x, y) { if (isMain) drawOps.translate.push([x, y]); },
      rotate(angle) { if (isMain) drawOps.rotate.push(angle); },
      drawImage(...args) { if (isMain) drawOps.drawImage.push(args); },
    };
  };
  window.HTMLCanvasElement.prototype.getContext = function getContext() {
    if (options.nullContext) return null;
    return makeCtx(this);
  };

  const trackAdd = (map, type, fn) => {
    if (!map.has(type)) map.set(type, new Set());
    map.get(type).add(fn);
  };
  const trackRemove = (map, type, fn) => {
    const set = map.get(type);
    if (set) {
      set.delete(fn);
      if (set.size === 0) map.delete(type);
    }
  };
  window.addEventListener = (type, fn, opts) => { trackAdd(winListeners, type, fn); return originalWinAdd(type, fn, opts); };
  window.removeEventListener = (type, fn, opts) => { trackRemove(winListeners, type, fn); return originalWinRemove(type, fn, opts); };
  window.document.addEventListener = (type, fn, opts) => { trackAdd(docListeners, type, fn); return originalDocAdd(type, fn, opts); };
  window.document.removeEventListener = (type, fn, opts) => { trackRemove(docListeners, type, fn); return originalDocRemove(type, fn, opts); };

  const context = vm.createContext({
    window,
    document: window.document,
    Date: { now: () => clock, parse: Date.parse },
    URLSearchParams,
    setTimeout: window.setTimeout,
    clearTimeout: window.clearTimeout,
    console,
    Math,
    CustomEvent: window.CustomEvent,
    MutationObserver: window.MutationObserver,
  });
  vm.runInContext(source, context);

  const runTimer = (predicate) => {
    const item = timers.find((entry) => !entry.cancelled && (!predicate || predicate(entry)));
    if (item) {
      item.cancelled = true;
      item.fn();
    }
    return item;
  };
  const step = (time = clock) => {
    const entry = rafs.entries().next().value;
    if (entry) {
      rafs.delete(entry[0]);
      entry[1](time);
    }
  };

  return {
    dom,
    window,
    timers,
    rafs,
    winListeners,
    docListeners,
    media,
    storage,
    drawOps,
    workerInstances,
    setTime(value) { clock = value; },
    runTimer,
    step,
    close() { dom.window.close(); },
  };
}

test('fixed Türkiye boundaries, root attributes, pre-start transition, and no annual repeat', (t) => {
  const cases = [
    [START - 1, false],
    [START, true],
    [Date.parse('2026-12-31T12:00:00+03:00'), true],
    [Date.parse('2027-01-01T12:00:00+03:00'), true],
    [END - 1, true],
    [END, false],
    [Date.parse('2027-12-20T00:00:00+03:00'), false],
  ];
  for (const [ts, expected] of cases) {
    const app = contextAt(ts);
    t.after(() => app.close());
    assert.equal(app.window.PortalSnow.isWindowActive(), expected);
    assert.equal(app.window.document.documentElement.hasAttribute('data-portal-snow'), expected);
    assert.equal(
      app.window.document.documentElement.getAttribute('data-portal-snow-active'),
      expected ? 'true' : null
    );
  }

  // Live transition from pre-start into active window
  const preStart = contextAt(START - 5000);
  t.after(() => preStart.close());
  assert.equal(preStart.window.PortalSnow.isWindowActive(), false);
  assert.equal(preStart.window.document.getElementById('snowToggleBtn').hidden, true);
  preStart.setTime(START);
  const fired = preStart.runTimer((entry) => entry.delay === 5000);
  assert.ok(fired);
  assert.equal(preStart.window.PortalSnow.isWindowActive(), true);
  assert.equal(preStart.window.PortalSnow.isRunning(), true);
  assert.equal(preStart.window.document.getElementById('snowToggleBtn').hidden, false);
});

test('DOMContentLoaded loading boot path hydrates header button and starts canvas', (t) => {
  const app = contextAt(START, { loading: true });
  t.after(() => app.close());
  assert.equal(app.window.document.documentElement.hasAttribute('data-portal-snow'), true);
  assert.equal(app.window.PortalSnow.isRunning(), false);

  const btn = app.window.document.createElement('button');
  btn.id = 'snowToggleBtn';
  btn.hidden = true;
  app.window.document.body.appendChild(btn);

  Object.defineProperty(app.window.document, 'readyState', { configurable: true, value: 'interactive' });
  app.window.document.dispatchEvent(new app.window.Event('DOMContentLoaded'));

  assert.equal(btn.hidden, false);
  assert.equal(btn.getAttribute('aria-pressed'), 'true');
  assert.equal(btn.getAttribute('aria-label'), 'Yılbaşı kar yağışı');
  assert.equal(app.window.PortalSnow.isRunning(), true);
  assert.ok(app.window.document.getElementById('portalSnowCanvas'));
});

test('query overrides take precedence without persistence writes and allow explicit user override', (t) => {
  for (const value of ['1', 'on', 'ON']) {
    const app = contextAt(Date.parse('2027-02-01T00:00:00+03:00'), { url: `https://example.test/?snow=${value}` });
    t.after(() => app.close());
    assert.equal(app.window.PortalSnow.isWindowActive(), true);
    assert.equal(app.window.PortalSnow.isEnabled(), true);
    assert.equal(app.storage.size, 0);
  }
  for (const value of ['0', 'off', 'OFF']) {
    const app = contextAt(START, {
      url: `https://example.test/?snow=${value}`,
      storage: { anku_portal_snow_v1: 'on' },
    });
    t.after(() => app.close());
    assert.equal(app.window.PortalSnow.isWindowActive(), true);
    assert.equal(app.window.PortalSnow.isEnabled(), false);
    assert.equal(app.storage.get('anku_portal_snow_v1'), 'on');
    app.window.PortalSnow.toggle();
    assert.equal(app.window.PortalSnow.isEnabled(), true);
    assert.equal(app.window.PortalSnow.isRunning(), true);
  }
  const invalid = contextAt(START, { url: 'https://example.test/?snow=maybe' });
  t.after(() => invalid.close());
  assert.equal(invalid.window.PortalSnow.isEnabled(), true);
});

test('storage, reduced motion default + opt-in, and null canvas context fallback', (t) => {
  const savedOff = contextAt(START, { storage: { anku_portal_snow_v1: 'off' } });
  t.after(() => savedOff.close());
  assert.equal(savedOff.window.PortalSnow.isEnabled(), false);

  const savedOn = contextAt(START, { storage: { anku_portal_snow_v1: 'on' } });
  t.after(() => savedOn.close());
  assert.equal(savedOn.window.PortalSnow.isEnabled(), true);

  const corrupted = contextAt(START, { storage: { anku_portal_snow_v1: 'bad' }, reduce: true });
  t.after(() => corrupted.close());
  assert.equal(corrupted.window.PortalSnow.isEnabled(), false);

  const throwGet = contextAt(START, { throwGet: true });
  t.after(() => throwGet.close());
  assert.equal(throwGet.window.PortalSnow.isEnabled(), true);

  const throwSet = contextAt(START, { throwSet: true });
  t.after(() => throwSet.close());
  assert.doesNotThrow(() => throwSet.window.PortalSnow.setEnabled(false));
  assert.equal(throwSet.window.PortalSnow.isEnabled(), false);

  const reduced = contextAt(START, { reduce: true });
  t.after(() => reduced.close());
  assert.equal(reduced.window.PortalSnow.isRunning(), false);
  reduced.window.PortalSnow.setEnabled(true);
  assert.equal(reduced.window.PortalSnow.isRunning(), true);
  assert.equal(reduced.storage.get('anku_portal_snow_v1'), 'on');
  assert.equal(reduced.winListeners.has('pointermove'), false);

  const noCtx = contextAt(START, { nullContext: true });
  t.after(() => noCtx.close());
  assert.equal(noCtx.window.PortalSnow.isRunning(), false);
  assert.equal(noCtx.window.document.getElementById('portalSnowCanvas'), null);
});

test('button labels update via MutationObserver on lang, toggle persists, and no duplicate events fire', async (t) => {
  const app = contextAt(START);
  t.after(() => app.close());
  const events = [];
  app.window.addEventListener('portal-snow-change', (event) => events.push(event.detail));

  const btn = app.window.document.getElementById('snowToggleBtn');
  assert.equal(btn.hidden, false);
  assert.equal(btn.title, 'Kar yağışını kapat');
  assert.equal(btn.getAttribute('aria-label'), 'Yılbaşı kar yağışı');
  assert.equal(btn.getAttribute('aria-pressed'), 'true');

  // Switch language via <html lang> attribute mutation (no manual applyLanguage call)
  app.window.document.documentElement.lang = 'en';
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(btn.title, 'Turn off snowfall');
  assert.equal(btn.getAttribute('aria-label'), 'New Year snowfall');

  // Toggle OFF -> exactly one event with reason 'enabled'
  btn.click();
  assert.equal(btn.getAttribute('aria-pressed'), 'false');
  assert.equal(btn.title, 'Turn on snowfall');
  assert.equal(app.window.PortalSnow.isEnabled(), false);
  assert.equal(app.storage.get('anku_portal_snow_v1'), 'off');
  assert.equal(events.length, 1);
  assert.equal(events[0].reason, 'enabled');
  assert.equal(events[0].enabled, false);
  assert.equal(events[0].running, false);

  // Fade-out timer clears the canvas after FADE_MS
  const clearsBefore = app.drawOps.clearRect.length;
  const fadeTimer = app.runTimer((entry) => entry.delay === 340);
  assert.ok(fadeTimer);
  assert.ok(app.drawOps.clearRect.length > clearsBefore);

  // Toggle ON -> exactly one event with reason 'enabled'
  btn.click();
  assert.equal(events.length, 2);
  assert.equal(events[1].reason, 'enabled');
  assert.equal(events[1].enabled, true);
  assert.equal(events[1].running, true);
});

test('theme changes rebuild atlas without clearing canvas or scheduling introTimer', async (t) => {
  const app = contextAt(START);
  t.after(() => app.close());
  const events = [];
  app.window.addEventListener('portal-snow-change', (event) => events.push(event.detail));

  const spritesBefore = app.drawOps.spriteCtxCount;
  const transformsBefore = app.drawOps.setTransform.length;
  app.window.document.documentElement.classList.add('dark');
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(app.window.document.getElementById('portalSnowCanvas').dataset.theme, 'dark');
  assert.equal(app.drawOps.spriteCtxCount, spritesBefore + 3);
  assert.equal(app.drawOps.setTransform.length, transformsBefore); // No canvas resize flash
  assert.equal(app.timers.some((entry) => !entry.cancelled && entry.delay === 150), false);
  assert.equal(events.length, 1);
  assert.equal(events[0].reason, 'theme');
  assert.equal(events[0].theme, 'dark');
});

test('render frames draw sprites, rotate in both directions, clamp large dt, and resize caps DPR at 2', (t) => {
  const app = contextAt(START, { dpr: 3, width: 1280, height: 800 });
  t.after(() => app.close());
  const canvas = app.window.document.getElementById('portalSnowCanvas');
  assert.equal(canvas.width, 1280 * 2); // DPR capped at 2
  assert.equal(canvas.height, 800 * 2);

  app.step(START);
  const firstDraws = app.drawOps.drawImage.slice();
  assert.ok(app.drawOps.clearRect.length >= 1);
  assert.ok(firstDraws.length >= 42);

  // Huge 100s jump must clamp dt <= 0.05s (max vertical step <= 62 * 0.05 = 3.1px for non-wrapped flakes)
  const drawsBeforeJump = app.drawOps.drawImage.length;
  const rotBeforeJump = app.drawOps.rotate.length;
  const transBeforeJump = app.drawOps.translate.length;
  app.step(START + 100000);
  const secondDraws = app.drawOps.drawImage.slice(drawsBeforeJump);
  assert.equal(secondDraws.length, firstDraws.length);

  // Check unrotated far flakes moved vertically by <= 3.5px (clamped dt=0.05, not 100s!)
  const firstUnrotated = firstDraws.filter((args) => args[2] > 0);
  const secondUnrotated = secondDraws.filter((args) => args[2] > 0);
  assert.ok(firstUnrotated.length > 0 && secondUnrotated.length > 0);
  const maxSmallStep = Math.min(...firstUnrotated.map((a, i) => Math.abs((secondUnrotated[i]?.[2] ?? a[2]) - a[2])));
  assert.ok(maxSmallStep <= 3.5, `Expected clamped dt step <= 3.5px, got ${maxSmallStep}`);

  // Verify rotation spread AND both positive & negative rotation directions across mid/near flakes
  const firstRot = app.drawOps.rotate.slice(0, rotBeforeJump);
  const secondRot = app.drawOps.rotate.slice(rotBeforeJump);
  assert.ok(firstRot.length > 5 && secondRot.length === firstRot.length);
  const uniqueAngles = new Set(firstRot.map((a) => Math.round(a * 100)));
  assert.ok(uniqueAngles.size > 5, 'Rotating flakes should have varied orientations');
  const rotDeltas = secondRot.map((a, i) => a - firstRot[i]);
  assert.ok(rotDeltas.some((d) => d > 0) && rotDeltas.some((d) => d < 0), 'Flakes should rotate both clockwise and counter-clockwise');
  assert.ok(app.drawOps.translate.length > transBeforeJump);

  // Debounced resize updates backing store smoothly
  app.window.innerWidth = 1600;
  app.window.innerHeight = 900;
  app.window.dispatchEvent(new app.window.Event('resize'));
  const resizeTimer = app.runTimer((entry) => entry.delay === 80);
  assert.ok(resizeTimer);
  assert.equal(canvas.width, 1600 * 2);
  assert.equal(canvas.height, 900 * 2);
});

test('live expiry clears timers, RAF, listeners, canvas, button, and emits window-expired', (t) => {
  const app = contextAt(END - 1000);
  t.after(() => app.close());
  const events = [];
  app.window.addEventListener('portal-snow-change', (event) => events.push(event.detail));

  assert.equal(app.window.PortalSnow.isRunning(), true);
  assert.ok(app.winListeners.has('pointermove'));
  assert.equal(app.docListeners.get('fullscreenchange')?.size, 1);
  assert.equal(app.winListeners.has('fullscreenchange'), false);

  app.setTime(END);
  const timer = app.runTimer((entry) => entry.delay === 1000);
  assert.ok(timer);
  assert.equal(app.window.PortalSnow.isWindowActive(), false);
  assert.equal(app.window.PortalSnow.isRunning(), false);
  assert.equal(app.winListeners.has('pointermove'), false);
  assert.equal(app.winListeners.has('resize'), false);
  assert.equal(app.docListeners.has('fullscreenchange'), false);
  assert.equal(app.window.document.getElementById('portalSnowCanvas'), null);
  assert.equal(app.window.document.getElementById('snowToggleBtn').hidden, true);
  assert.equal(app.timers.some((entry) => !entry.cancelled), false);
  assert.equal(events.length, 1);
  assert.equal(events[0].reason, 'window-expired');
});

test('visible return from a sleeping tab resynchronizes and expires the window', (t) => {
  const app = contextAt(END - 500);
  t.after(() => app.close());
  app.setTime(END + 1);
  Object.defineProperty(app.window.document, 'visibilityState', { configurable: true, value: 'hidden' });
  Object.defineProperty(app.window.document, 'hidden', { configurable: true, value: true });
  app.window.document.dispatchEvent(new app.window.Event('visibilitychange'));
  assert.equal(app.window.PortalSnow.isRunning(), false);

  Object.defineProperty(app.window.document, 'visibilityState', { configurable: true, value: 'visible' });
  Object.defineProperty(app.window.document, 'hidden', { configurable: true, value: false });
  app.window.document.dispatchEvent(new app.window.Event('visibilitychange'));
  assert.equal(app.window.PortalSnow.isWindowActive(), false);
  assert.equal(app.window.document.getElementById('portalSnowCanvas'), null);
});

test('viewer modal, fullscreen, intro handoff (150ms), printing, and toggles pause/resume cleanly', async (t) => {
  const app = contextAt(START);
  t.after(() => app.close());
  const events = [];
  app.window.addEventListener('portal-snow-change', (event) => events.push(event.detail));

  // Viewer modal open/close
  const modal = app.window.document.getElementById('viewerModal');
  modal.setAttribute('open', '');
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(app.window.PortalSnow.isRunning(), false);
  assert.equal(events[events.length - 1].reason, 'pause');

  modal.removeAttribute('open');
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(app.window.PortalSnow.isRunning(), true);
  assert.equal(events[events.length - 1].reason, 'resume');

  // Fullscreen enter/exit
  Object.defineProperty(app.window.document, 'fullscreenElement', { configurable: true, value: modal });
  app.window.document.dispatchEvent(new app.window.Event('fullscreenchange'));
  assert.equal(app.window.PortalSnow.isRunning(), false);
  Object.defineProperty(app.window.document, 'fullscreenElement', { configurable: true, value: null });
  app.window.document.dispatchEvent(new app.window.Event('fullscreenchange'));
  assert.equal(app.window.PortalSnow.isRunning(), true);

  // Intro overlay active -> removed -> stays paused until 150ms introTimer fires
  app.window.document.documentElement.classList.add('portal-intro-active');
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(app.window.PortalSnow.isRunning(), false);

  app.window.document.documentElement.classList.remove('portal-intro-active');
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(app.window.PortalSnow.isRunning(), false, 'Should wait 150ms calm pause after intro ends');
  const introTimer = app.runTimer((entry) => entry.delay === 150);
  assert.ok(introTimer, 'Expected 150ms introTimer to be scheduled');
  assert.equal(app.window.PortalSnow.isRunning(), true);
  assert.equal(events[events.length - 1].reason, 'intro-complete');

  // Print pause / resume
  app.window.dispatchEvent(new app.window.Event('beforeprint'));
  assert.equal(app.window.PortalSnow.isRunning(), false);
  app.window.dispatchEvent(new app.window.Event('afterprint'));
  assert.equal(app.window.PortalSnow.isRunning(), true);
});

test('media preference changes resync when unset and detach pointermove when reduced motion turns on', (t) => {
  const app = contextAt(START, { reduce: false });
  t.after(() => app.close());
  const preference = app.media['(prefers-reduced-motion: reduce)'];
  preference.matches = true;
  preference.fn(new app.window.Event('change'));
  assert.equal(app.window.PortalSnow.isEnabled(), false);
  assert.equal(app.window.PortalSnow.isRunning(), false);
  assert.equal(app.winListeners.has('pointermove'), false);

  preference.matches = false;
  preference.fn(new app.window.Event('change'));
  assert.equal(app.window.PortalSnow.isEnabled(), true);
  assert.equal(app.window.PortalSnow.isRunning(), true);

  // Explicitly enable, then turn OS reduced motion ON -> stays enabled, pointermove detaches
  app.window.PortalSnow.setEnabled(true);
  assert.equal(app.winListeners.has('pointermove'), true);
  preference.matches = true;
  preference.fn(new app.window.Event('change'));
  assert.equal(app.window.PortalSnow.isEnabled(), true);
  assert.equal(app.winListeners.has('pointermove'), false);

  const beforeStart = contextAt(START - 8 * 60 * 60 * 1000);
  t.after(() => beforeStart.close());
  const activeTimer = beforeStart.timers.find((entry) => !entry.cancelled);
  assert.ok(activeTimer && activeTimer.delay <= 6 * 60 * 60 * 1000);
});

test('end-to-end index.html + portal-snow.js + portal-admin.js Settings integration & focus preservation', async (t) => {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const dom = new JSDOM(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ''), {
    url: 'https://c4n3rr.github.io/anku-eee-materials/',
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  });
  t.after(() => dom.window.close());
  const w = dom.window;
  const ctx = dom.getInternalVMContext();
  let clock = Date.parse('2026-12-31T23:59:59+03:00');
  const timers = [];
  let nextTimer = 1;

  w.Blob = Blob;
  w.tailwind = {};
  w.scrollTo = () => {};
  w.lucide = { createIcons() {} };
  w.AbortSignal = AbortSignal;
  w.structuredClone = structuredClone;
  w.matchMedia = (q) => ({ matches: q === '(pointer: fine)', addEventListener() {}, removeEventListener() {} });
  w.HTMLDialogElement.prototype.showModal = function showModal() { this.open = true; };
  w.HTMLDialogElement.prototype.close = function close() { this.open = false; };
  w.fetch = async () => ({ ok: false, status: 500, json: async () => ({}), text: async () => '{}' });
  w.HTMLCanvasElement.prototype.getContext = () => ({
    setTransform() {}, clearRect() {}, createRadialGradient() { return { addColorStop() {} }; }, fillRect() {},
    beginPath() {}, arc() {}, fill() {}, stroke() {}, moveTo() {}, lineTo() {}, closePath() {},
    save() {}, restore() {}, translate() {}, rotate() {}, drawImage() {},
  });
  w.requestAnimationFrame = () => 1;
  w.cancelAnimationFrame = () => {};

  const realDate = w.Date;
  class FakeDate extends realDate {
    constructor(...args) { super(...(args.length ? args : [clock])); }
    static now() { return clock; }
    static parse(value) { return realDate.parse(value); }
  }
  w.Date = FakeDate;
  const realSetTimeout = w.setTimeout.bind(w);
  w.setTimeout = (fn, delay) => {
    if (delay >= 1000) {
      const id = nextTimer++;
      timers.push({ id, fn, delay, cancelled: false });
      return id;
    }
    return realSetTimeout(fn, delay);
  };
  w.clearTimeout = (id) => {
    const item = timers.find((entry) => entry.id === id);
    if (item) item.cancelled = true;
  };

  for (const file of [
    'portal-language.js',
    'portal-security.js',
    'theme-init.js',
    'portal-config.js',
    'portal-snow.js',
    'calculus-study-data.js',
    'app.js',
    'portal-admin.js',
  ]) {
    vm.runInContext(fs.readFileSync(path.join(rootDir, file), 'utf8'), ctx);
  }
  await new Promise((resolve) => setTimeout(resolve, 30));

  const $ = (id) => w.document.getElementById(id);
  assert.equal($('snowToggleBtn').hidden, false);
  assert.equal($('snowToggleBtn').getAttribute('aria-pressed'), 'true');

  // Open Settings: row exists in Turkish with state label 'Açık'
  $('portalSettingsButton').click();
  assert.equal($('portalSettingsDialog').open, true);
  assert.equal($('portalSnowToggle').textContent, 'Açık');
  assert.equal($('portalSnowToggle').getAttribute('aria-pressed'), 'true');

  // Toggle snow inside Settings -> updates in place without closing dialog, syncs header button
  $('portalSnowToggle').focus();
  $('portalSnowToggle').click();
  assert.equal($('portalSettingsDialog').open, true);
  assert.equal($('portalSnowToggle').textContent, 'Kapalı');
  assert.equal($('portalSnowToggle').getAttribute('aria-pressed'), 'false');
  assert.equal($('snowToggleBtn').getAttribute('aria-pressed'), 'false');

  // Switch language to English while Settings is open -> keeps focus on #portalLangToggle & localizes row
  $('portalLangToggle').focus();
  $('portalLangToggle').click();
  assert.equal($('portalSnowToggle').textContent, 'Off');
  assert.equal(w.document.activeElement.id, 'portalLangToggle');

  // Expire snow window live while Settings is open -> row disappears, focus stays safely inside dialog
  $('portalSnowToggle').focus();
  clock = END + 1000;
  w.PortalSnow.sync('window');
  assert.equal($('portalSnowToggle'), null);
  assert.equal($('snowToggleBtn').hidden, true);
  assert.ok($('portalSettingsDialog').contains(w.document.activeElement));

  // Theme toggle outside snow season must NOT wipe focus from #portalTheme
  $('portalTheme').focus();
  $('portalTheme').click();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(w.document.activeElement.id, 'portalTheme');
});


test('frame uses cached media and modal state without matchMedia or viewerModal lookups', (t) => {
  const app = contextAt(START);
  t.after(() => app.close());
  let mediaCalls = 0;
  const originalMatchMedia = app.window.matchMedia;
  app.window.matchMedia = (...args) => { mediaCalls += 1; return originalMatchMedia(...args); };
  const originalGetElementById = app.window.document.getElementById.bind(app.window.document);
  let modalLookups = 0;
  app.window.document.getElementById = (id) => {
    if (id === 'viewerModal') modalLookups += 1;
    return originalGetElementById(id);
  };
  app.step(START);
  assert.equal(mediaCalls, 0);
  assert.equal(modalLookups, 0);
});

test('resize is idempotent, ignores mobile address-bar shrink, and redraws on a genuine resize', (t) => {
  const app = contextAt(START, { width: 390, height: 844, coarse: true });
  t.after(() => app.close());
  const canvas = app.window.document.getElementById('portalSnowCanvas');
  const initialWidth = canvas.width;
  const initialHeight = canvas.height;
  const initialClears = app.drawOps.clearRect.length;
  app.window.dispatchEvent(new app.window.Event('resize'));
  app.runTimer((entry) => entry.delay === 80);
  assert.equal(canvas.width, initialWidth);
  assert.equal(canvas.height, initialHeight);
  assert.equal(app.drawOps.clearRect.length, initialClears);

  app.window.innerHeight = 700;
  app.window.dispatchEvent(new app.window.Event('resize'));
  app.runTimer((entry) => entry.delay === 80);
  assert.equal(canvas.width, initialWidth);
  assert.equal(canvas.height, initialHeight);
  assert.equal(app.drawOps.clearRect.length, initialClears);

  app.window.innerWidth = 420;
  app.window.innerHeight = 700;
  app.window.dispatchEvent(new app.window.Event('resize'));
  app.runTimer((entry) => entry.delay === 80);
  assert.equal(canvas.width, 420);
  assert.equal(canvas.height, 700);
  assert.ok(app.drawOps.clearRect.length > initialClears);
  assert.ok(app.drawOps.drawImage.length > 0);
});

test('worker mode sends lifecycle messages, bypasses Safari, and falls back after worker error', async (t) => {
  const app = contextAt(START, { worker: true });
  t.after(() => app.close());
  assert.equal(app.workerInstances.length, 1);
  const worker = app.workerInstances[0];
  assert.equal(worker.messages[0].type, 'init');
  assert.equal(worker.messages.some((message) => message.type === 'resume'), false);
  assert.equal(app.window.PortalSnow.isRunning(), true);

  worker.messages.length = 0;
  // Idempotent resize in worker mode must not send a resize message
  app.window.dispatchEvent(new app.window.Event('resize'));
  app.runTimer((entry) => entry.delay === 80);
  assert.equal(worker.messages.some((message) => message.type === 'resize'), false);

  app.window.document.documentElement.classList.add('dark');
  await new Promise((resolve) => setImmediate(resolve));
  assert.ok(worker.messages.some((message) => message.type === 'theme'));
  app.window.innerWidth = 1200;
  app.window.dispatchEvent(new app.window.Event('resize'));
  app.runTimer((entry) => entry.delay === 80);
  assert.ok(worker.messages.some((message) => message.type === 'resize'));
  const pointerEvent = new app.window.Event('pointermove');
  Object.defineProperty(pointerEvent, 'clientX', { value: 1200 });
  app.window.dispatchEvent(pointerEvent);
  assert.ok(worker.messages.some((message) => message.type === 'wind'));

  const modal = app.window.document.getElementById('viewerModal');
  modal.setAttribute('open', '');
  await new Promise((resolve) => setImmediate(resolve));
  assert.ok(worker.messages.some((message) => message.type === 'pause'));
  modal.removeAttribute('open');
  await new Promise((resolve) => setImmediate(resolve));
  assert.ok(worker.messages.some((message) => message.type === 'resume'));

  const oldCanvas = app.window.document.getElementById('portalSnowCanvas');
  worker.onerror(new Error('worker failed'));
  const replacement = app.window.document.getElementById('portalSnowCanvas');
  assert.notEqual(replacement, oldCanvas);
  assert.equal(replacement.classList.contains('is-visible'), true);
  assert.equal(worker.terminated, true);
  assert.equal(app.window.PortalSnow.isRunning(), true);

  // Coarse-pointer mobile worker ignores transient address-bar shrink (<= 180px)
  const androidMobile = contextAt(START, { worker: true, width: 390, height: 844, coarse: true });
  t.after(() => androidMobile.close());
  const mobileWorker = androidMobile.workerInstances[0];
  mobileWorker.messages.length = 0;
  androidMobile.window.innerHeight = 720;
  androidMobile.window.dispatchEvent(new androidMobile.window.Event('resize'));
  androidMobile.runTimer((entry) => entry.delay === 80);
  assert.equal(mobileWorker.messages.some((message) => message.type === 'resize'), false);

  app.setTime(END);
  app.window.PortalSnow.sync('window');
  assert.equal(app.window.PortalSnow.isRunning(), false);

  const disposeApp = contextAt(START, { worker: true });
  t.after(() => disposeApp.close());
  const disposeWorker = disposeApp.workerInstances[0];
  disposeApp.setTime(END);
  disposeApp.window.PortalSnow.sync('window');
  assert.ok(disposeWorker.messages.some((message) => message.type === 'dispose'));
  assert.equal(disposeWorker.terminated, true);

  const safari = contextAt(START, { worker: true, userAgent: 'Mozilla/5.0 Safari/605.1.15' });
  t.after(() => safari.close());
  assert.equal(safari.workerInstances.length, 0);
  const ios = contextAt(START, { worker: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1' });
  t.after(() => ios.close());
  assert.equal(ios.workerInstances.length, 0);
});

test('portal-snow-worker.js runs init, frames, theme, resize, pause, resume, and dispose cleanly', () => {
  const workerSource = fs.readFileSync(path.join(rootDir, 'portal-snow-worker.js'), 'utf8');
  const posted = [];
  const rafs = new Map();
  let nextRaf = 1;
  let drawCalls = 0;
  let clearCalls = 0;

  function makeFakeCtx() {
    return {
      setTransform() {},
      clearRect() { clearCalls += 1; },
      createRadialGradient() { return { addColorStop() {} }; },
      fillRect() {},
      beginPath() {},
      arc() {},
      fill() {},
      stroke() {},
      moveTo() {},
      lineTo() {},
      closePath() {},
      save() {},
      restore() {},
      translate() {},
      rotate() {},
      drawImage() { drawCalls += 1; },
    };
  }

  class FakeOffscreenCanvas {
    constructor(w, h) { this.width = w; this.height = h; }
    getContext() { return makeFakeCtx(); }
  }

  const selfObj = {
    postMessage(msg) { posted.push(msg); },
    requestAnimationFrame(fn) { const id = nextRaf++; rafs.set(id, fn); return id; },
    cancelAnimationFrame(id) { rafs.delete(id); },
    onmessage: null,
  };

  const ctx = vm.createContext({
    self: selfObj,
    OffscreenCanvas: FakeOffscreenCanvas,
    Math,
    Date,
    Number,
    setTimeout,
    clearTimeout,
  });
  vm.runInContext(workerSource, ctx);

  const mainCanvas = new FakeOffscreenCanvas(1280, 720);
  selfObj.onmessage({ data: { type: 'init', canvas: mainCanvas, width: 1280, height: 720, dpr: 2, theme: 'dark', mobile: false, reducedMotion: false } });
  assert.equal(posted[0].type, 'ready');
  assert.equal(mainCanvas.width, 2560);
  assert.equal(mainCanvas.height, 1440);
  assert.ok(drawCalls >= 58);

  const [rafId, rafFn] = rafs.entries().next().value;
  rafs.delete(rafId);
  rafFn(1000);
  const [rafId2, rafFn2] = rafs.entries().next().value;
  rafs.delete(rafId2);
  rafFn2(1016);
  assert.equal(rafs.size, 1);

  selfObj.onmessage({ data: { type: 'theme', theme: 'light' } });
  selfObj.onmessage({ data: { type: 'wind', windTarget: 8 } });
  selfObj.onmessage({ data: { type: 'resize', width: 1440, height: 900, dpr: 2, mobile: false } });
  assert.equal(mainCanvas.width, 2880);
  assert.equal(mainCanvas.height, 1800);

  selfObj.onmessage({ data: { type: 'pause', clearAfterMs: 0 } });
  assert.equal(rafs.size, 0);
  const clearsAfterPause = clearCalls;
  assert.ok(clearsAfterPause > 0);

  selfObj.onmessage({ data: { type: 'resume' } });
  assert.equal(rafs.size, 1);

  selfObj.onmessage({ data: { type: 'dispose' } });
  assert.equal(rafs.size, 0);
});
