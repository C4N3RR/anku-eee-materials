(() => {
  'use strict';

  const START_AT = Date.parse('2026-12-20T00:00:00+03:00');
  const END_AT = Date.parse('2027-01-10T00:00:00+03:00');
  const STORAGE_KEY = 'anku_portal_snow_v1';
  const FADE_MS = 340;
  const REDUCED_FADE_MS = 180;
  const root = document.documentElement;
  const win = window;

  let queryOverride = null;
  try {
    const params = new URLSearchParams((win.location && win.location.search) || '');
    let value = null;
    for (const entry of params.entries()) {
      if (String(entry[0]).toLowerCase() === 'snow') {
        value = entry[1];
        break;
      }
    }
    if (value && /^(?:1|on)$/i.test(value)) queryOverride = 'on';
    if (value && /^(?:0|off)$/i.test(value)) queryOverride = 'off';
  } catch (_) {
    queryOverride = null;
  }

  let storagePreference = null;
  try {
    const saved = win.localStorage && win.localStorage.getItem(STORAGE_KEY);
    if (saved === 'on' || saved === 'off') storagePreference = saved;
  } catch (_) {
    storagePreference = null;
  }

  let sessionUserOverride = null;
  let windowActive = false;
  let enabled = false;
  let canvas = null;
  let ctx = null;
  let rafId = null;
  let running = false;
  let worker = null;
  let workerActive = false;
  let workerReady = false;
  let workerUrl = 'portal-snow-worker.js?v=20270101-scroll';
  try {
    const scriptSrc = document.currentScript && document.currentScript.src;
    if (scriptSrc) workerUrl = new URL('portal-snow-worker.js?v=20270101-scroll', scriptSrc).href;
  } catch (_) {}
  let windowTimer = null;
  let fadeTimer = null;
  let introTimer = null;
  let resizeTimer = null;
  let lastTime = 0;
  let dpr = 1;
  let width = 1;
  let height = 1;
  let canvasSized = false;
  let theme = root.classList.contains('dark') ? 'dark' : 'light';
  let introActive = root.classList.contains('portal-intro-active');
  let atlas = null;
  let particles = [];
  let particleBudget = 0;
  let wind = 0;
  let windTarget = 0;
  let pointerAttached = false;
  let domReady = false;
  let button = null;
  let mediaQuery = null;
  let finePointerQuery = null;
  let coarsePointerQuery = null;
  let reducedMotionActive = false;
  let finePointerActive = false;
  let coarsePointerActive = false;
  let mediaChangedHandler = null;
  let rootObserver = null;
  let modalObserver = null;
  let modalEl = null;
  let modalOpen = false;
  let isFullscreen = false;
  let isHidden = false;
  let printing = false;
  let permanentlyExpired = false;
  let lastSnapshot = '';
  let lastSentWind = 0;
  let lastWindSentAt = 0;

  const ua = (win.navigator && win.navigator.userAgent) || '';
  const isIOS = /iP(?:hone|ad|od)/i.test(ua) || (win.navigator && win.navigator.platform === 'MacIntel' && (win.navigator.maxTouchPoints || 0) > 1);
  const isDesktopSafari = /Safari/i.test(ua) && !/Chrome|Chromium|Edg|OPR|Android/i.test(ua);
  const canUseWorker = !isIOS && !isDesktopSafari && typeof win.Worker === 'function' && typeof win.OffscreenCanvas === 'function';

  function isDark() {
    return root.classList.contains('dark');
  }

  function nowInWindow(now) {
    return now >= START_AT && now < END_AT;
  }

  function mediaMatches(query) {
    if (query === '(prefers-reduced-motion: reduce)') return reducedMotionActive;
    if (query === '(pointer: fine)') return finePointerActive;
    if (query === '(pointer: coarse)') return coarsePointerActive;
    return false;
  }

  function reducedMotion() { return reducedMotionActive; }

  function setRootAttribute(name, value) {
    if (typeof root.toggleAttribute === 'function') root.toggleAttribute(name, !!value);
    else if (value) root.setAttribute(name, '');
    else root.removeAttribute(name);
  }

  function updateRoot() {
    setRootAttribute('data-portal-snow', windowActive);
    if (windowActive) root.setAttribute('data-portal-snow-active', enabled ? 'true' : 'false');
    else root.removeAttribute('data-portal-snow-active');
  }

  function snapshot() {
    return [windowActive, enabled, running, theme].join('|');
  }

  function dispatchChange(reason) {
    const detail = { windowActive, enabled, running, theme, reason };
    lastSnapshot = snapshot();
    try {
      if (typeof win.CustomEvent === 'function') win.dispatchEvent(new win.CustomEvent('portal-snow-change', { detail }));
      else if (typeof document.createEvent === 'function') {
        const event = document.createEvent('CustomEvent');
        event.initCustomEvent('portal-snow-change', false, false, detail);
        win.dispatchEvent(event);
      }
    } catch (_) { /* event delivery is optional in restricted embeds */ }
  }

  function emitIfChanged(reason, force) {
    const next = snapshot();
    if (force || next !== lastSnapshot) dispatchChange(reason);
  }

  function requestFrame(callback) {
    try {
      if (typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(callback);
      if (typeof requestAnimationFrame === 'function') return requestAnimationFrame(callback);
    } catch (_) {}
    return setTimeout(() => callback(Date.now()), 16);
  }

  function cancelScheduledFrame(id) {
    try {
      if (typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(id);
      else if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(id);
      else clearTimeout(id);
    } catch (_) {}
  }

  function cancelFrame() {
    if (rafId !== null) {
      cancelScheduledFrame(rafId);
      rafId = null;
    }
  }

  function clearIntroTimer() {
    if (introTimer !== null) {
      clearTimeout(introTimer);
      introTimer = null;
    }
  }

  function clearFadeTimer() {
    if (fadeTimer !== null) {
      clearTimeout(fadeTimer);
      fadeTimer = null;
    }
  }

  function removePointerListener() {
    if (pointerAttached) {
      try { win.removeEventListener('pointermove', onPointerMove); } catch (_) {}
      pointerAttached = false;
    }
    windTarget = 0;
    if (workerActive && worker && lastSentWind !== 0) {
      try { worker.postMessage({ type: 'wind', windTarget: 0 }); } catch (_) {}
      lastSentWind = 0;
      lastWindSentAt = Date.now();
    }
  }

  function attachPointerListener() {
    if (pointerAttached || reducedMotionActive || !finePointerActive) return;
    try {
      win.addEventListener('pointermove', onPointerMove, { passive: true });
      pointerAttached = true;
    } catch (_) {
      try { win.addEventListener('pointermove', onPointerMove); pointerAttached = true; } catch (_) {}
    }
  }

  function clearCanvas() {
    if (!canvas) return;
    try {
      if (ctx && typeof ctx.clearRect === 'function') ctx.clearRect(0, 0, width, height);
    } catch (_) {}
  }

  function removeCanvas() {
    cancelFrame();
    clearFadeTimer();
    clearIntroTimer();
    removePointerListener();
    if (worker) {
      try { worker.postMessage({ type: 'dispose' }); } catch (_) {}
      try { worker.terminate(); } catch (_) {}
      worker = null;
    }
    workerActive = false;
    workerReady = false;
    clearCanvas();
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    canvas = null;
    ctx = null;
    atlas = null;
    particles.length = 0;
    particleBudget = 0;
    canvasSized = false;
    running = false;
  }

  function setCanvasFade(visible) {
    if (!canvas || !canvas.classList) return;
    if (visible) {
      clearFadeTimer();
      canvas.classList.remove('is-fading-out');
      canvas.classList.add('is-visible');
    } else {
      canvas.classList.remove('is-visible');
      canvas.classList.add('is-fading-out');
    }
  }

  function stopEngine(fade, reason, silent) {
    clearIntroTimer();
    cancelFrame();
    removePointerListener();
    running = false;
    if (canvas) setCanvasFade(false);
    if (workerActive && worker) {
      try { worker.postMessage({ type: 'pause', clearAfterMs: fade ? (reducedMotionActive ? REDUCED_FADE_MS : FADE_MS) : 0 }); } catch (_) {}
    } else if (canvas) {
      clearFadeTimer();
      if (fade) {
        const delay = reducedMotionActive ? REDUCED_FADE_MS : FADE_MS;
        fadeTimer = setTimeout(() => {
          fadeTimer = null;
          if (!windowActive || !enabled || shouldPause()) clearCanvas();
        }, delay);
      } else clearCanvas();
    }
    if (!silent) emitIfChanged(reason || 'pause');
  }

  function shouldPause() {
    return !windowActive || !enabled || printing || isHidden || isFullscreen || introActive || modalOpen;
  }

  function spriteCanvas(size) {
    const sprite = document.createElement('canvas');
    sprite.width = Math.round(size * dpr);
    sprite.height = Math.round(size * dpr);
    return sprite;
  }

  function buildAtlas() {
    if (!document.createElement) return null;
    const dark = isDark();
    theme = dark ? 'dark' : 'light';
    const bokeh = spriteCanvas(64);
    const crystal = spriteCanvas(64);
    const sparkle = spriteCanvas(64);
    const bctx = bokeh.getContext && bokeh.getContext('2d');
    const cctx = crystal.getContext && crystal.getContext('2d');
    const sctx = sparkle.getContext && sparkle.getContext('2d');
    const scaleContext = (target) => {
      if (target && typeof target.setTransform === 'function') target.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    scaleContext(bctx);
    scaleContext(cctx);
    scaleContext(sctx);

    if (bctx && typeof bctx.createRadialGradient === 'function') {
      const gradient = bctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      if (dark) {
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.48, '#eef5ff');
        gradient.addColorStop(0.74, 'rgba(216,234,255,0.45)');
        gradient.addColorStop(1, 'rgba(216,234,255,0)');
      } else {
        gradient.addColorStop(0, '#e8f2fc');
        gradient.addColorStop(0.52, '#8cb0d4');
        gradient.addColorStop(0.78, 'rgba(104,142,182,0.48)');
        gradient.addColorStop(1, 'rgba(104,142,182,0)');
      }
      bctx.fillStyle = gradient;
      if (typeof bctx.fillRect === 'function') bctx.fillRect(0, 0, 64, 64);
    }

    if (cctx) {
      cctx.save && cctx.save();
      cctx.translate && cctx.translate(32, 32);

      // Soft center frost glow / highlight (separate path from crystal arms)
      if (typeof cctx.createRadialGradient === 'function') {
        const coreGlow = cctx.createRadialGradient(0, 0, 0, 0, 0, 18);
        if (dark) {
          coreGlow.addColorStop(0, 'rgba(255,255,255,0.65)');
          coreGlow.addColorStop(0.5, 'rgba(220,238,255,0.28)');
          coreGlow.addColorStop(1, 'rgba(220,238,255,0)');
        } else {
          coreGlow.addColorStop(0, 'rgba(255,255,255,0.92)');
          coreGlow.addColorStop(0.55, 'rgba(116,154,192,0.28)');
          coreGlow.addColorStop(1, 'rgba(92,128,166,0)');
        }
        cctx.fillStyle = coreGlow;
        if (typeof cctx.beginPath === 'function') {
          cctx.beginPath();
          cctx.arc && cctx.arc(0, 0, 18, 0, Math.PI * 2);
          cctx.fill && cctx.fill();
        }
      }

      // Crisp 6-pointed dendritic arms with double outward 60-degree chevrons
      cctx.strokeStyle = dark ? '#ffffff' : '#4f78a3';
      cctx.lineWidth = dark ? 3.0 : 3.2;
      cctx.lineCap = 'round';
      cctx.lineJoin = 'round';
      if (typeof cctx.beginPath === 'function') {
        cctx.beginPath();
        const chevronAngle = Math.PI / 3;
        for (let arm = 0; arm < 6; arm += 1) {
          const angle = arm * (Math.PI / 3);
          const tipX = Math.cos(angle) * 28;
          const tipY = Math.sin(angle) * 28;
          cctx.moveTo && cctx.moveTo(0, 0);
          cctx.lineTo && cctx.lineTo(tipX, tipY);

          const bx1 = Math.cos(angle) * 12.5;
          const by1 = Math.sin(angle) * 12.5;
          cctx.moveTo && cctx.moveTo(bx1, by1);
          cctx.lineTo && cctx.lineTo(bx1 + Math.cos(angle + chevronAngle) * 7.5, by1 + Math.sin(angle + chevronAngle) * 7.5);
          cctx.moveTo && cctx.moveTo(bx1, by1);
          cctx.lineTo && cctx.lineTo(bx1 + Math.cos(angle - chevronAngle) * 7.5, by1 + Math.sin(angle - chevronAngle) * 7.5);

          const bx2 = Math.cos(angle) * 20;
          const by2 = Math.sin(angle) * 20;
          cctx.moveTo && cctx.moveTo(bx2, by2);
          cctx.lineTo && cctx.lineTo(bx2 + Math.cos(angle + chevronAngle) * 6.5, by2 + Math.sin(angle + chevronAngle) * 6.5);
          cctx.moveTo && cctx.moveTo(bx2, by2);
          cctx.lineTo && cctx.lineTo(bx2 + Math.cos(angle - chevronAngle) * 6.5, by2 + Math.sin(angle - chevronAngle) * 6.5);
        }
        cctx.stroke && cctx.stroke();
      }
      cctx.restore && cctx.restore();
    }

    if (sctx) {
      const halo = sctx.createRadialGradient && sctx.createRadialGradient(32, 32, 0, 32, 32, 30);
      if (halo) {
        if (dark) {
          halo.addColorStop(0, 'rgba(255,246,218,0.92)');
          halo.addColorStop(0.5, 'rgba(240,202,124,0.42)');
          halo.addColorStop(1, 'rgba(232,194,116,0)');
        } else {
          halo.addColorStop(0, 'rgba(196,136,42,0.72)');
          halo.addColorStop(0.5, 'rgba(196,136,42,0.28)');
          halo.addColorStop(1, 'rgba(184,130,52,0)');
        }
        sctx.fillStyle = halo;
        sctx.fillRect && sctx.fillRect(0, 0, 64, 64);
      }
      sctx.fillStyle = dark ? '#fff8e1' : '#d99c38';
      sctx.beginPath && sctx.beginPath();
      sctx.moveTo && sctx.moveTo(32, 4);
      sctx.lineTo && sctx.lineTo(37.5, 26.5);
      sctx.lineTo && sctx.lineTo(60, 32);
      sctx.lineTo && sctx.lineTo(37.5, 37.5);
      sctx.lineTo && sctx.lineTo(32, 60);
      sctx.lineTo && sctx.lineTo(26.5, 37.5);
      sctx.lineTo && sctx.lineTo(4, 32);
      sctx.lineTo && sctx.lineTo(26.5, 26.5);
      sctx.closePath && sctx.closePath();
      sctx.fill && sctx.fill();
    }

    atlas = { bokeh, crystal, sparkle };
    if (canvas && canvas.dataset) canvas.dataset.theme = theme;
    return atlas;
  }

  function randomBetween(min, max) { return min + Math.random() * (max - min); }

  function chooseSprite(layer) {
    const roll = Math.random();
    if (layer === 'far') return 'bokeh';
    if (layer === 'mid') return roll < 0.42 ? 'bokeh' : (roll < 0.88 ? 'crystal' : 'sparkle');
    return roll < 0.30 ? 'bokeh' : (roll < 0.85 ? 'crystal' : 'sparkle');
  }

  function layerForIndex(index, budget) {
    const farCount = Math.round(budget * 0.42);
    const midCount = Math.round(budget * 0.38);
    if (index < farCount) return 'far';
    if (index < farCount + midCount) return 'mid';
    return 'near';
  }

  function particleAlpha(layer, alphaNorm) {
    const dark = theme === 'dark';
    if (layer === 'far') return dark ? (0.34 + alphaNorm * 0.20) : (0.34 + alphaNorm * 0.18);
    if (layer === 'mid') return dark ? (0.56 + alphaNorm * 0.22) : (0.50 + alphaNorm * 0.20);
    return dark ? (0.72 + alphaNorm * 0.20) : (0.62 + alphaNorm * 0.18);
  }

  function makeParticle(layer) {
    const isFar = layer === 'far';
    const isMid = layer === 'mid';
    const sprite = chooseSprite(layer);
    let radius;
    if (isFar) radius = randomBetween(2.2, 3.6);
    else if (isMid) radius = sprite === 'crystal' ? randomBetween(6.2, 9.2) : sprite === 'sparkle' ? randomBetween(4.8, 7.2) : randomBetween(3.8, 5.8);
    else radius = sprite === 'crystal' ? randomBetween(9.5, 13.5) : sprite === 'sparkle' ? randomBetween(7.0, 10.5) : randomBetween(6.2, 9.0);
    const maxRot = isMid ? 0.24 : 0.36;
    const x = randomBetween(-radius, width + radius);
    return { x, baseX: x, y: randomBetween(0, height), radius,
      speed: isFar ? randomBetween(18, 28) : isMid ? randomBetween(32, 50) : randomBetween(52, 74),
      alphaNorm: Math.random(), swayAmp: isFar ? randomBetween(10, 18) : isMid ? randomBetween(18, 32) : randomBetween(26, 44),
      swayFreq: randomBetween(0.45, 0.9), phase: randomBetween(0, Math.PI * 2), rotation: isFar ? 0 : randomBetween(0, Math.PI * 2),
      rotationSpeed: isFar ? 0 : randomBetween(-maxRot, maxRot), windFactor: isFar ? 0.3 : isMid ? 0.58 : 0.92, sprite, layer };
  }

  function syncParticlePool(prevWidth, prevHeight) {
    const budget = calculateBudget();
    if (particles.length > 0 && prevWidth > 0 && prevHeight > 0) {
      const scaleX = width / prevWidth;
      const scaleY = height / prevHeight;
      for (let i = 0; i < particles.length; i += 1) {
        particles[i].baseX *= scaleX;
        particles[i].x *= scaleX;
        particles[i].y *= scaleY;
      }
    }
    if (particles.length < budget) {
      for (let i = particles.length; i < budget; i += 1) particles.push(makeParticle(layerForIndex(i, budget)));
    } else if (particles.length > budget) particles.length = budget;
    particleBudget = budget;
  }

  function viewportSize() {
    let nextWidth = 0;
    let nextHeight = 0;
    try {
      const rect = canvas && canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : null;
      if (rect && rect.width > 0 && rect.height > 0) {
        nextWidth = Math.round(rect.width);
        nextHeight = Math.round(rect.height);
      }
    } catch (_) {}
    width = Math.max(1, nextWidth || Number(win.innerWidth) || (document.documentElement && document.documentElement.clientWidth) || 1);
    height = Math.max(1, nextHeight || Number(win.innerHeight) || (document.documentElement && document.documentElement.clientHeight) || 1);
  }

  function calculateBudget() {
    const mobile = width < 640 || coarsePointerActive;
    const raw = Math.round((width * height) / (mobile ? 12000 : 16500));
    const min = mobile ? 32 : 58;
    const max = mobile ? 56 : 110;
    return Math.max(min, Math.min(max, raw));
  }

  function resizeCanvas() {
    if (!canvas) return;
    const hadSize = canvasSized;
    const prevWidth = hadSize ? width : 0;
    const prevHeight = hadSize ? height : 0;
    const oldWidth = width;
    const oldHeight = height;
    const oldDpr = dpr;
    viewportSize();
    const nextWidth = width;
    const nextHeight = height;
    const nextDpr = Math.min(Number(win.devicePixelRatio) || 1, 2);
    if (hadSize && coarsePointerActive && nextWidth === oldWidth && nextDpr === oldDpr && nextHeight <= oldHeight && (oldHeight - nextHeight) <= 180) {
      width = oldWidth;
      height = oldHeight;
      return;
    }
    if (hadSize && nextWidth === oldWidth && nextHeight === oldHeight && nextDpr === oldDpr) return;
    width = nextWidth;
    height = nextHeight;
    dpr = nextDpr;
    canvasSized = true;
    const changedDpr = dpr !== oldDpr;
    if (workerActive && worker) {
      try { worker.postMessage({ type: 'resize', width, height, dpr, mobile: width < 640 || coarsePointerActive }); } catch (_) {}
      return;
    }
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (ctx && typeof ctx.setTransform === 'function') ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (changedDpr || !atlas) buildAtlas();
    syncParticlePool(prevWidth, prevHeight);
    const nowStamp = lastTime || ((win.performance && typeof win.performance.now === 'function') ? win.performance.now() : 0);
    if (running && ctx && prevWidth > 0 && prevHeight > 0) drawParticles(nowStamp, 0);
  }

  function fallbackFromWorker() {
    if (!workerActive) return;
    if (worker) { try { worker.terminate(); } catch (_) {} }
    worker = null;
    workerActive = false;
    workerReady = false;
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    canvas = null;
    ctx = null;
    atlas = null;
    particles.length = 0;
    particleBudget = 0;
    canvasSized = false;
    const mounted = ensureCanvas(true);
    if (mounted.ready && running) {
      if (mounted.created && canvas) { void canvas.offsetWidth; }
      setCanvasFade(true);
      attachPointerListener();
      lastTime = 0;
      rafId = requestFrame(frame);
    }
  }

  function startWorker() {
    if (!canUseWorker || !canvas || typeof canvas.transferControlToOffscreen !== 'function') return false;
    let nextWorker;
    let transferred = false;
    try { nextWorker = new win.Worker(workerUrl); } catch (_) { return false; }
    worker = nextWorker;
    workerActive = true;
    workerReady = false;
    try {
      worker.onmessage = (event) => {
        const type = event && event.data && event.data.type;
        if (type === 'fallback') fallbackFromWorker();
        else if (type === 'ready') workerReady = true;
      };
      worker.onerror = () => fallbackFromWorker();
      const offscreen = canvas.transferControlToOffscreen();
      transferred = true;
      theme = isDark() ? 'dark' : 'light';
      if (canvas.dataset) canvas.dataset.theme = theme;
      worker.postMessage({ type: 'init', canvas: offscreen, width, height, dpr, theme, mobile: width < 640 || coarsePointerActive, reducedMotion: reducedMotionActive }, [offscreen]);
      return true;
    } catch (_) {
      try { worker.terminate(); } catch (_) {}
      worker = null;
      workerActive = false;
      if (transferred && canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
      if (transferred) { canvas = null; ctx = null; }
      return false;
    }
  }

  function ensureCanvas(forceMain) {
    if (canvas) return { ready: true, created: false };
    if (!document.body || !document.createElement) return { ready: false, created: false };
    canvas = document.createElement('canvas');
    canvas.id = 'portalSnowCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    if (canvas.dataset) canvas.dataset.theme = theme;
    document.body.appendChild(canvas);
    viewportSize();
    dpr = Math.min(Number(win.devicePixelRatio) || 1, 2);
    if (!forceMain && startWorker()) {
      canvasSized = true;
      return { ready: true, created: true };
    }
    if (!canvas) return ensureCanvas(true);
    ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) { removeCanvas(); return { ready: false, created: false }; }
    resizeCanvas();
    return { ready: true, created: true };
  }

  function onPointerMove(event) {
    if (!pointerAttached) return;
    const x = Number(event && event.clientX);
    const center = width / 2;
    windTarget = Number.isFinite(x) ? Math.max(-16, Math.min(16, ((x - center) / Math.max(1, center)) * 16)) : 0;
    if (workerActive && worker) {
      const stamp = Date.now();
      if (Math.abs(windTarget - lastSentWind) >= 0.25 && stamp - lastWindSentAt >= 32) {
        try { worker.postMessage({ type: 'wind', windTarget }); } catch (_) {}
        lastSentWind = windTarget;
        lastWindSentAt = stamp;
      }
    }
  }

  function drawParticles(now, dt) {
    const softened = reducedMotionActive;
    const speedFactor = softened ? 0.65 : 1;
    const swayFactor = softened ? 0.6 : 1;
    const time = now / 1000;
    const breeze = (Math.sin(time * 0.37) * 5 + Math.sin(time * 0.13 + 1.7) * 3) * (softened ? 0.5 : 1);
    wind += (windTarget - wind) * Math.min(1, dt * 2.5);
    const totalWind = breeze + wind;
    if (ctx.clearRect) ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.y += p.speed * speedFactor * dt;
      p.baseX += totalWind * p.windFactor * dt;
      p.rotation += p.rotationSpeed * swayFactor * dt;
      const wrapMargin = p.radius + p.swayAmp + 8;
      if (p.baseX > width + wrapMargin) p.baseX = -wrapMargin;
      else if (p.baseX < -wrapMargin) p.baseX = width + wrapMargin;
      if (p.y > height + p.radius + 8) {
        p.y = -p.radius - 4;
        p.baseX = randomBetween(-p.radius, width + p.radius);
      }
      p.x = p.baseX + Math.sin(time * p.swayFreq + p.phase) * p.swayAmp * swayFactor;
      let alpha = particleAlpha(p.layer, p.alphaNorm);
      if (p.sprite === 'sparkle' && !softened) alpha += Math.sin(time * Math.PI * 0.7 + p.phase) * 0.16;
      alpha = Math.max(0, Math.min(1, alpha));
      const sprite = atlas[p.sprite];
      if (!sprite || !ctx.drawImage) continue;
      ctx.globalAlpha = alpha;
      if (p.rotation && ctx.translate && ctx.rotate) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.drawImage(sprite, -p.radius, -p.radius, p.radius * 2, p.radius * 2);
        if (ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } else ctx.drawImage(sprite, p.x - p.radius, p.y - p.radius, p.radius * 2, p.radius * 2);
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    rafId = null;
    const paused = shouldPause();
    if (paused || workerActive || !canvas || !ctx || !atlas) {
      if (paused) stopEngine(true, 'pause');
      return;
    }
    const dt = lastTime ? Math.min(Math.max((now - lastTime) / 1000, 0), 0.05) : 0;
    lastTime = now;
    drawParticles(now, dt);
    if (running) rafId = requestFrame(frame);
    else stopEngine(true, 'pause');
  }

  function startEngine(reason, silent) {
    if (!windowActive || !enabled || shouldPause()) {
      stopEngine(true, reason || 'pause', silent);
      return false;
    }
    const mounted = ensureCanvas();
    if (!mounted.ready) return false;
    if (running) return true;
    running = true;
    if (mounted.created && canvas) { void canvas.offsetWidth; }
    setCanvasFade(true);
    attachPointerListener();
    lastTime = 0;
    if (workerActive && worker) {
      if (!mounted.created) {
        try { worker.postMessage({ type: 'resume' }); } catch (_) {}
      }
    } else {
      rafId = requestFrame(frame);
    }
    if (!silent) emitIfChanged(reason || 'start');
    return true;
  }

  function hideButton() {
    if (button) button.hidden = !windowActive;
  }

  function applyLanguage() {
    if (!button) button = document.getElementById('snowToggleBtn');
    if (!button) return;
    const english = (root.lang || 'tr').toLowerCase() === 'en';
    const on = enabled;
    button.title = english ? (on ? 'Turn off snowfall' : 'Turn on snowfall') : (on ? 'Kar yağışını kapat' : 'Kar yağışını aç');
    button.setAttribute('aria-label', english ? 'New Year snowfall' : 'Yılbaşı kar yağışı');
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
    button.hidden = !windowActive;
  }

  function animateButton() {
    if (!button || reducedMotion() || typeof button.animate !== 'function') return;
    try {
      button.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(0.9)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }],
        { duration: 340, easing: 'cubic-bezier(.2,1.4,.4,1)' }
      );
    } catch (_) {}
  }

  function persist(value) {
    try {
      if (win.localStorage) win.localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off');
    } catch (_) {}
  }

  function setEnabled(value) {
    const next = !!value;
    sessionUserOverride = next ? 'on' : 'off';
    storagePreference = sessionUserOverride;
    persist(next);
    enabled = next;
    updateRoot();
    applyLanguage();
    if (windowActive && enabled) startEngine('enabled', true);
    else stopEngine(true, 'enabled', true);
    emitIfChanged('enabled');
    return enabled;
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  function readPreference() {
    if (sessionUserOverride) return sessionUserOverride === 'on';
    if (queryOverride === 'on') return true;
    if (queryOverride === 'off') return false;
    if (storagePreference === 'on') return true;
    if (storagePreference === 'off') return false;
    return !reducedMotion();
  }

  function disconnectPermanentListeners() {
    if (permanentlyExpired) return;
    permanentlyExpired = true;
    if (resizeTimer !== null) {
      clearTimeout(resizeTimer);
      resizeTimer = null;
    }
    if (rootObserver) {
      try { rootObserver.disconnect(); } catch (_) {}
      rootObserver = null;
    }
    if (modalObserver) {
      try { modalObserver.disconnect(); } catch (_) {}
      modalObserver = null;
    }
    if (modalEl) {
      try {
        modalEl.removeEventListener('close', onModalState);
        modalEl.removeEventListener('cancel', onModalState);
      } catch (_) {}
      modalEl = null;
    }
    try {
      win.removeEventListener('pageshow', onPageShow);
      win.removeEventListener('focus', onFocus);
      win.removeEventListener('resize', onResize);
      win.removeEventListener('beforeprint', onBeforePrint);
      win.removeEventListener('afterprint', onAfterPrint);
      document.removeEventListener('fullscreenchange', onModalState);
      document.removeEventListener('visibilitychange', onVisibility);
    } catch (_) {}
    [mediaQuery, finePointerQuery, coarsePointerQuery].forEach((query) => {
      if (!query || !mediaChangedHandler) return;
      try {
        if (typeof query.removeEventListener === 'function') query.removeEventListener('change', mediaChangedHandler);
        else if (typeof query.removeListener === 'function') query.removeListener(mediaChangedHandler);
      } catch (_) {}
    });
    mediaChangedHandler = null;
  }

  function expireWindow() {
    const hadState = windowActive || canvas !== null;
    windowActive = false;
    if (windowTimer !== null) {
      clearTimeout(windowTimer);
      windowTimer = null;
    }
    if (resizeTimer !== null) {
      clearTimeout(resizeTimer);
      resizeTimer = null;
    }
    removeCanvas();
    updateRoot();
    hideButton();
    if (Date.now() >= END_AT && queryOverride !== 'on') disconnectPermanentListeners();
    if (hadState) emitIfChanged('window-expired', true);
  }

  function scheduleWindow() {
    if (windowTimer !== null) clearTimeout(windowTimer);
    windowTimer = null;
    if (queryOverride === 'on') return;
    const now = Date.now();
    if (now >= END_AT) return;
    const next = now < START_AT ? START_AT : END_AT;
    windowTimer = setTimeout(() => {
      windowTimer = null;
      sync('window');
    }, Math.min(next - now, 6 * 60 * 60 * 1000));
  }

  function sync(reason) {
    const effectiveReason = reason || 'sync';
    const active = queryOverride === 'on' ? true : nowInWindow(Date.now());
    if (!active && Date.now() >= END_AT && queryOverride !== 'on') {
      expireWindow();
      return;
    }
    windowActive = active;
    enabled = readPreference();
    updateRoot();
    applyLanguage();
    hideButton();
    scheduleWindow();
    if (windowActive && enabled) startEngine(effectiveReason, true);
    else stopEngine(true, effectiveReason, true);
    emitIfChanged(effectiveReason);
  }

  function onVisibility() {
    isHidden = document.visibilityState === 'hidden' || !!document.hidden;
    if (!isHidden) sync('visibility');
    else stopEngine(false, 'pause');
  }

  function onPageShow() {
    sync('pageshow');
  }

  function onFocus() {
    sync('focus');
  }

  function onResize() {
    if (resizeTimer !== null) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeTimer = null;
      if (canvas && !modalOpen) resizeCanvas();
    }, 80);
  }

  function onBeforePrint() {
    printing = true;
    stopEngine(false, 'pause');
  }

  function onAfterPrint() {
    printing = false;
    sync('afterprint');
  }

  function onModalState() {
    modalOpen = !!(modalEl && modalEl.hasAttribute && modalEl.hasAttribute('open'));
    isFullscreen = !!(document && document.fullscreenElement);
    if (shouldPause()) stopEngine(true, 'pause');
    else {
      if (canvas) resizeCanvas();
      startEngine('resume');
    }
  }

  function onClassMutation() {
    const nextTheme = isDark() ? 'dark' : 'light';
    if (nextTheme !== theme) {
      theme = nextTheme;
      if (canvas) {
        if (workerActive && worker) { try { worker.postMessage({ type: 'theme', theme }); } catch (_) {} }
        else buildAtlas();
        if (canvas.dataset) canvas.dataset.theme = theme;
      }
      emitIfChanged('theme');
    }

    const nowIntroActive = root.classList.contains('portal-intro-active');
    if (nowIntroActive !== introActive) {
      introActive = nowIntroActive;
      if (nowIntroActive) {
        stopEngine(true, 'pause');
      } else if (windowActive && enabled) {
        clearIntroTimer();
        introTimer = setTimeout(() => {
          introTimer = null;
          if (!root.classList.contains('portal-intro-active')) startEngine('intro-complete');
        }, 150);
      }
    }
  }

  function initializeDom() {
    if (domReady) return;
    domReady = true;
    button = document.getElementById('snowToggleBtn');
    if (button) {
      button.addEventListener('click', () => {
        toggle();
        animateButton();
      });
      applyLanguage();
    }
    if (permanentlyExpired) return;
    theme = isDark() ? 'dark' : 'light';
    introActive = root.classList.contains('portal-intro-active');
    modalEl = document.getElementById('viewerModal');
    modalOpen = !!(modalEl && modalEl.hasAttribute && modalEl.hasAttribute('open'));
    isFullscreen = !!(document && document.fullscreenElement);
    isHidden = document.visibilityState === 'hidden' || !!document.hidden;
    const Observer = win.MutationObserver || (typeof MutationObserver !== 'undefined' ? MutationObserver : null);
    if (Observer) {
      rootObserver = new Observer((records) => {
        let classChanged = false;
        let langChanged = false;
        records.forEach((record) => {
          if (record.attributeName === 'class') classChanged = true;
          if (record.attributeName === 'lang') langChanged = true;
        });
        if (langChanged) applyLanguage();
        if (classChanged) onClassMutation();
      });
      rootObserver.observe(root, { attributes: true, attributeFilter: ['lang', 'class'] });

      if (modalEl) {
        modalObserver = new Observer(onModalState);
        modalObserver.observe(modalEl, { attributes: true, attributeFilter: ['open'] });
        modalEl.addEventListener('close', onModalState);
        modalEl.addEventListener('cancel', onModalState);
      }
    }
    sync('ready');
  }

  try {
    mediaQuery = win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)');
    finePointerQuery = win.matchMedia && win.matchMedia('(pointer: fine)');
    coarsePointerQuery = win.matchMedia && win.matchMedia('(pointer: coarse)');
    reducedMotionActive = !!(mediaQuery && mediaQuery.matches);
    finePointerActive = !!(finePointerQuery && finePointerQuery.matches);
    coarsePointerActive = !!(coarsePointerQuery && coarsePointerQuery.matches);
    mediaChangedHandler = () => {
      reducedMotionActive = !!(mediaQuery && mediaQuery.matches);
      finePointerActive = !!(finePointerQuery && finePointerQuery.matches);
      coarsePointerActive = !!(coarsePointerQuery && coarsePointerQuery.matches);
      if (workerActive && worker) {
        try { worker.postMessage({ type: 'reducedMotion', reduced: reducedMotionActive }); } catch (_) {}
      }
      if (reducedMotionActive || !finePointerActive) removePointerListener();
      else if (running) attachPointerListener();
      if (!sessionUserOverride && !queryOverride && !storagePreference && mediaQuery) sync('motion-preference');
    };
    [mediaQuery, finePointerQuery, coarsePointerQuery].forEach((query) => {
      if (!query) return;
      if (typeof query.addEventListener === 'function') query.addEventListener('change', mediaChangedHandler);
      else if (typeof query.addListener === 'function') query.addListener(mediaChangedHandler);
    });
  } catch (_) {}

  windowActive = queryOverride === 'on' ? true : nowInWindow(Date.now());
  enabled = readPreference();
  updateRoot();
  lastSnapshot = snapshot();

  if (!windowActive && Date.now() >= END_AT && queryOverride !== 'on') {
    disconnectPermanentListeners();
  } else {
    win.addEventListener('pageshow', onPageShow);
    win.addEventListener('focus', onFocus);
    win.addEventListener('resize', onResize);
    win.addEventListener('beforeprint', onBeforePrint);
    win.addEventListener('afterprint', onAfterPrint);
    document.addEventListener('fullscreenchange', onModalState);
    document.addEventListener('visibilitychange', onVisibility);
    scheduleWindow();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeDom, { once: true });
  else initializeDom();

  window.PortalSnow = Object.freeze({
    isWindowActive: () => windowActive,
    isEnabled: () => enabled,
    isRunning: () => running,
    toggle,
    setEnabled,
    sync,
    applyLanguage,
  });
})();
