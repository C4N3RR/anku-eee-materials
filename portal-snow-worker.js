'use strict';

let canvas = null;
let ctx = null;
let width = 1;
let height = 1;
let dpr = 1;
let theme = 'light';
let mobile = false;
let reduced = false;
let atlas = null;
let particles = [];
let particleBudget = 0;
let wind = 0;
let windTarget = 0;
let rafId = null;
let clearTimer = null;
let lastTime = 0;

function randomBetween(min, max) { return min + Math.random() * (max - min); }
function isDark() { return theme === 'dark'; }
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
  if (layer === 'far') return isDark() ? 0.34 + alphaNorm * 0.20 : 0.34 + alphaNorm * 0.18;
  if (layer === 'mid') return isDark() ? 0.56 + alphaNorm * 0.22 : 0.50 + alphaNorm * 0.20;
  return isDark() ? 0.72 + alphaNorm * 0.20 : 0.62 + alphaNorm * 0.18;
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
function calculateBudget() {
  const isMobile = width < 640 || mobile;
  const raw = Math.round((width * height) / (isMobile ? 12000 : 16500));
  return Math.max(isMobile ? 32 : 58, Math.min(isMobile ? 56 : 110, raw));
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
  if (particles.length < budget) for (let i = particles.length; i < budget; i += 1) particles.push(makeParticle(layerForIndex(i, budget)));
  else if (particles.length > budget) particles.length = budget;
  particleBudget = budget;
}
function buildAtlas() {
  const size = Math.round(64 * dpr);
  const bokeh = new OffscreenCanvas(size, size);
  const crystal = new OffscreenCanvas(size, size);
  const sparkle = new OffscreenCanvas(size, size);
  const bctx = bokeh.getContext('2d', { alpha: true });
  const cctx = crystal.getContext('2d', { alpha: true });
  const sctx = sparkle.getContext('2d', { alpha: true });
  [bctx, cctx, sctx].forEach((target) => { if (target && target.setTransform) target.setTransform(dpr, 0, 0, dpr, 0, 0); });
  if (bctx && bctx.createRadialGradient) {
    const gradient = bctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    if (isDark()) { gradient.addColorStop(0, '#ffffff'); gradient.addColorStop(0.48, '#eef5ff'); gradient.addColorStop(0.74, 'rgba(216,234,255,0.45)'); gradient.addColorStop(1, 'rgba(216,234,255,0)'); }
    else { gradient.addColorStop(0, '#e8f2fc'); gradient.addColorStop(0.52, '#8cb0d4'); gradient.addColorStop(0.78, 'rgba(104,142,182,0.48)'); gradient.addColorStop(1, 'rgba(104,142,182,0)'); }
    bctx.fillStyle = gradient; bctx.fillRect(0, 0, 64, 64);
  }
  if (cctx) {
    cctx.save(); cctx.translate(32, 32);
    if (cctx.createRadialGradient) {
      const coreGlow = cctx.createRadialGradient(0, 0, 0, 0, 0, 18);
      if (isDark()) { coreGlow.addColorStop(0, 'rgba(255,255,255,0.65)'); coreGlow.addColorStop(0.5, 'rgba(220,238,255,0.28)'); coreGlow.addColorStop(1, 'rgba(220,238,255,0)'); }
      else { coreGlow.addColorStop(0, 'rgba(255,255,255,0.92)'); coreGlow.addColorStop(0.55, 'rgba(116,154,192,0.28)'); coreGlow.addColorStop(1, 'rgba(92,128,166,0)'); }
      cctx.fillStyle = coreGlow; cctx.beginPath(); cctx.arc(0, 0, 18, 0, Math.PI * 2); cctx.fill();
    }
    cctx.strokeStyle = isDark() ? '#ffffff' : '#4f78a3'; cctx.lineWidth = isDark() ? 3.0 : 3.2; cctx.lineCap = 'round'; cctx.lineJoin = 'round'; cctx.beginPath();
    const chevronAngle = Math.PI / 3;
    for (let arm = 0; arm < 6; arm += 1) {
      const angle = arm * (Math.PI / 3); const tipX = Math.cos(angle) * 28; const tipY = Math.sin(angle) * 28; cctx.moveTo(0, 0); cctx.lineTo(tipX, tipY);
      const bx1 = Math.cos(angle) * 12.5; const by1 = Math.sin(angle) * 12.5; cctx.moveTo(bx1, by1); cctx.lineTo(bx1 + Math.cos(angle + chevronAngle) * 7.5, by1 + Math.sin(angle + chevronAngle) * 7.5); cctx.moveTo(bx1, by1); cctx.lineTo(bx1 + Math.cos(angle - chevronAngle) * 7.5, by1 + Math.sin(angle - chevronAngle) * 7.5);
      const bx2 = Math.cos(angle) * 20; const by2 = Math.sin(angle) * 20; cctx.moveTo(bx2, by2); cctx.lineTo(bx2 + Math.cos(angle + chevronAngle) * 6.5, by2 + Math.sin(angle + chevronAngle) * 6.5); cctx.moveTo(bx2, by2); cctx.lineTo(bx2 + Math.cos(angle - chevronAngle) * 6.5, by2 + Math.sin(angle - chevronAngle) * 6.5);
    }
    cctx.stroke(); cctx.restore();
  }
  if (sctx) {
    const halo = sctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    if (isDark()) { halo.addColorStop(0, 'rgba(255,246,218,0.92)'); halo.addColorStop(0.5, 'rgba(240,202,124,0.42)'); halo.addColorStop(1, 'rgba(232,194,116,0)'); }
    else { halo.addColorStop(0, 'rgba(196,136,42,0.72)'); halo.addColorStop(0.5, 'rgba(196,136,42,0.28)'); halo.addColorStop(1, 'rgba(184,130,52,0)'); }
    sctx.fillStyle = halo; sctx.fillRect(0, 0, 64, 64); sctx.fillStyle = isDark() ? '#fff8e1' : '#d99c38'; sctx.beginPath(); sctx.moveTo(32, 4); sctx.lineTo(37.5, 26.5); sctx.lineTo(60, 32); sctx.lineTo(37.5, 37.5); sctx.lineTo(32, 60); sctx.lineTo(26.5, 37.5); sctx.lineTo(4, 32); sctx.lineTo(26.5, 26.5); sctx.closePath(); sctx.fill();
  }
  atlas = { bokeh, crystal, sparkle };
}
function clearCanvas() { if (ctx && ctx.clearRect) ctx.clearRect(0, 0, width, height); }
function draw(now, dt) {
  if (!ctx || !atlas) return;
  const speedFactor = reduced ? 0.65 : 1; const swayFactor = reduced ? 0.6 : 1; const time = now / 1000;
  const breeze = (Math.sin(time * 0.37) * 5 + Math.sin(time * 0.13 + 1.7) * 3) * (reduced ? 0.5 : 1);
  wind += (windTarget - wind) * Math.min(1, dt * 2.5); const totalWind = breeze + wind;
  ctx.clearRect(0, 0, width, height);
  for (let i = 0; i < particles.length; i += 1) {
    const p = particles[i]; p.y += p.speed * speedFactor * dt; p.baseX += totalWind * p.windFactor * dt; p.rotation += p.rotationSpeed * swayFactor * dt;
    const wrapMargin = p.radius + p.swayAmp + 8; if (p.baseX > width + wrapMargin) p.baseX = -wrapMargin; else if (p.baseX < -wrapMargin) p.baseX = width + wrapMargin;
    if (p.y > height + p.radius + 8) { p.y = -p.radius - 4; p.baseX = randomBetween(-p.radius, width + p.radius); }
    p.x = p.baseX + Math.sin(time * p.swayFreq + p.phase) * p.swayAmp * swayFactor;
    let alpha = particleAlpha(p.layer, p.alphaNorm); if (p.sprite === 'sparkle' && !reduced) alpha += Math.sin(time * Math.PI * 0.7 + p.phase) * 0.16; alpha = Math.max(0, Math.min(1, alpha));
    const sprite = atlas[p.sprite]; if (!sprite || !ctx.drawImage) continue; ctx.globalAlpha = alpha;
    if (p.rotation && ctx.translate && ctx.rotate) { ctx.translate(p.x, p.y); ctx.rotate(p.rotation); ctx.drawImage(sprite, -p.radius, -p.radius, p.radius * 2, p.radius * 2); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    else ctx.drawImage(sprite, p.x - p.radius, p.y - p.radius, p.radius * 2, p.radius * 2);
  }
  ctx.globalAlpha = 1;
}
function workerNow() { return (self.performance && typeof self.performance.now === 'function') ? self.performance.now() : 0; }
function frame(now) { rafId = null; if (!canvas || !ctx) return; const dt = lastTime ? Math.min(Math.max((now - lastTime) / 1000, 0), 0.05) : 0; lastTime = now; draw(now, dt); rafId = self.requestAnimationFrame(frame); }
function start() { if (rafId === null) rafId = self.requestAnimationFrame(frame); }
function stop() { if (rafId !== null && self.cancelAnimationFrame) self.cancelAnimationFrame(rafId); rafId = null; }
function cancelClear() { if (clearTimer !== null) { clearTimeout(clearTimer); clearTimer = null; } }
self.onmessage = (event) => {
  const data = event && event.data || {};
  if (data.type === 'init') {
    canvas = data.canvas; width = Math.max(1, Number(data.width) || 1); height = Math.max(1, Number(data.height) || 1); dpr = Math.min(Number(data.dpr) || 1, 2); theme = data.theme === 'dark' ? 'dark' : 'light'; mobile = !!data.mobile; reduced = !!data.reducedMotion; windTarget = reduced ? 0 : windTarget;
    ctx = canvas && canvas.getContext && canvas.getContext('2d', { alpha: true }); if (!ctx) { self.postMessage({ type: 'fallback' }); return; }
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); if (ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0); buildAtlas(); syncParticlePool(0, 0); draw(workerNow(), 0); self.postMessage({ type: 'ready' }); start();
  } else if (data.type === 'resize') {
    if (!canvas || !ctx) return;
    const nextWidth = Math.max(1, Number(data.width) || 1); const nextHeight = Math.max(1, Number(data.height) || 1); const nextDpr = Math.min(Number(data.dpr) || 1, 2); mobile = !!data.mobile;
    if (nextWidth === width && nextHeight === height && nextDpr === dpr) return; const prevWidth = width; const prevHeight = height; const dprChanged = nextDpr !== dpr; width = nextWidth; height = nextHeight; dpr = nextDpr; canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); if (ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (dprChanged) buildAtlas(); syncParticlePool(prevWidth, prevHeight); if (rafId !== null) draw(lastTime || workerNow(), 0);
  } else if (data.type === 'theme') { theme = data.theme === 'dark' ? 'dark' : 'light'; if (ctx) buildAtlas(); }
  else if (data.type === 'wind') { windTarget = reduced ? 0 : Number(data.windTarget) || 0; }
  else if (data.type === 'reducedMotion') { reduced = !!data.reduced; if (reduced) windTarget = 0; }
  else if (data.type === 'pause') { stop(); cancelClear(); if (data.clearAfterMs === 0) clearCanvas(); else if (data.clearAfterMs > 0) clearTimer = setTimeout(() => { clearTimer = null; clearCanvas(); }, data.clearAfterMs); }
  else if (data.type === 'resume') { cancelClear(); lastTime = 0; start(); }
  else if (data.type === 'dispose') { stop(); cancelClear(); clearCanvas(); particles.length = 0; particleBudget = 0; canvas = null; ctx = null; atlas = null; }
};
