'use strict';
(function () {

// ═══════════════════════════════════════════
//  KONSTANTEN
// ═══════════════════════════════════════════
const G = 6.674e-11;
const M_ERDE = 5.972e24, R_ERDE = 6.371e6;

const PLANETS = {
  erde:    { name: 'Erde',    M: M_ERDE,   R: R_ERDE,   color: '#4a9eff', glow: 'rgba(74,158,255,.38)',  atm: 'rgba(74,158,255,.12)' },
  mars:    { name: 'Mars',    M: 6.419e23, R: 3.39e6,   color: '#e0623a', glow: 'rgba(224,98,58,.4)',    atm: 'rgba(224,98,58,.12)' },
  jupiter: { name: 'Jupiter', M: 1.898e27, R: 69.911e6, color: '#c8894a', glow: 'rgba(200,137,74,.38)',  atm: 'rgba(200,137,74,.10)' },
  mond:    { name: 'Mond',    M: 7.342e22, R: 1.737e6,  color: '#9aa0aa', glow: 'rgba(154,160,170,.3)',  atm: 'rgba(154,160,170,.07)' },
  custom:  { name: 'Eigener Planet', M: M_ERDE, R: R_ERDE, color: '#a855f7', glow: 'rgba(168,85,247,.38)', atm: 'rgba(168,85,247,.10)' },
};

// Abstand wird als Vielfaches des Planetenradius eingestellt (logarithmischer Regler)
const K_MIN = 1.02, K_MAX = 25;

const $ = id => document.getElementById(id);

// ═══════════════════════════════════════════
//  ZUSTAND
// ═══════════════════════════════════════════
let planetKey = 'erde';
let planet = { ...PLANETS.erde };
const sat = { x: 0, y: 0, vx: 0, vy: 0, m: 1000 };

let k = 1.07, vFactor = 1.0, theta = 90;       // Startbedingungen
let running = false, lastTs = null, raf = null;
let speed = 1, simT = 0;
let viewR = 1e7;                                // dargestellter Radius (m)
let init = null;                                // Bahnelemente zum Start
let trail = [];
let W = 800, H = 500, dpr = 1;

const canvas = $('simCanvas');
const ctx = canvas.getContext('2d');
const wrap = $('canvasWrap');

const stars = Array.from({ length: 220 }, () => ({
  x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + .2, a: Math.random() * .6 + .1
}));

// ═══════════════════════════════════════════
//  FORMATIERUNG
// ═══════════════════════════════════════════
function fmtSci(n, unit = '') {
  if (!n) return '—';
  const exp = Math.floor(Math.log10(Math.abs(n)));
  const m = (n / Math.pow(10, exp)).toFixed(3).replace('.', ',');
  const sup = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻' };
  const se = String(exp).split('').map(c => sup[c] || c).join('');
  return `${m} · 10${se}${unit ? ' ' + unit : ''}`;
}
const fmtKm = m => (m / 1e3).toLocaleString('de-DE', { maximumFractionDigits: 0 }) + ' km';
const fmtMs = v => v.toLocaleString('de-DE', { maximumFractionDigits: 0 }) + ' m/s';
const fmtN = f => (f > 1e7 ? fmtSci(f, 'N') : f.toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' N');
function fmtJ(e) {
  const a = Math.abs(e), f = x => x.toLocaleString('de-DE', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  if (a >= 1e12) return f(e / 1e12) + ' TJ';
  if (a >= 1e9)  return f(e / 1e9) + ' GJ';
  if (a >= 1e6)  return f(e / 1e6) + ' MJ';
  return e.toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' J';
}
function fmtTime(s) {
  if (s < 120) return s.toLocaleString('de-DE', { maximumFractionDigits: 0 }) + ' s';
  if (s < 7200) return (s / 60).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' min';
  if (s < 172800) return (s / 3600).toLocaleString('de-DE', { maximumFractionDigits: 2 }) + ' h';
  return (s / 86400).toLocaleString('de-DE', { maximumFractionDigits: 2 }) + ' d';
}
const fmtNum = x => Number(x.toPrecision(4)).toLocaleString('de-DE', { maximumFractionDigits: 6 });

// ═══════════════════════════════════════════
//  BAHNELEMENTE
// ═══════════════════════════════════════════
function elements(x, y, vx, vy) {
  const mu = G * planet.M;
  const r = Math.hypot(x, y), v2 = vx * vx + vy * vy;
  const eps = v2 / 2 - mu / r;                 // spezifische Energie
  const h = x * vy - y * vx;                   // spezifischer Drehimpuls
  const rv = x * vx + y * vy;
  const e = Math.sqrt(Math.max(0, 1 + 2 * eps * h * h / (mu * mu)));
  const p = h * h / mu;
  const ex = ((v2 - mu / r) * x - rv * vx) / mu;
  const ey = ((v2 - mu / r) * y - rv * vy) / mu;
  const out = { mu, r, eps, h, e, p, rv, bound: eps < 0, omega: Math.atan2(ey, ex), rp: p / (1 + e) };
  if (out.bound) {
    out.a = -mu / (2 * eps);
    out.T = 2 * Math.PI * Math.sqrt(out.a ** 3 / mu);
    out.rp = out.a * (1 - e);
    out.ra = out.a * (1 + e);
  }
  return out;
}

function classify(el) {
  if (el.bound) {
    if (el.rp < planet.R * 0.9999) return { key: 'crash', label: '⚠ Absturzkurs – das Perigäum liegt unter der Oberfläche' };
    if (el.e < 0.01) return { key: 'circle', label: '⊙ Kreisbahn' };
    return { key: 'ellipse', label: '○ Ellipsenbahn' };
  }
  if (el.rp < planet.R && el.rv < 0) return { key: 'crash', label: '⚠ Absturzkurs – die Bahn trifft den Planeten' };
  if (Math.abs(el.eps) < 1e-3 * el.mu / el.r) return { key: 'parabola', label: '↗ Parabelbahn – genau Fluchtgeschwindigkeit' };
  return { key: 'hyperbola', label: '✦ Hyperbelbahn – der Satellit entkommt' };
}

const apsName = () => planetKey === 'erde'
  ? { p: 'Perigäum', a: 'Apogäum' }
  : { p: 'Periapsis', a: 'Apoapsis' };

// ═══════════════════════════════════════════
//  PARAMETER / ANZEIGE DER REGLER
// ═══════════════════════════════════════════
const kFromSlider = () => K_MIN * Math.pow(K_MAX / K_MIN, parseFloat($('distSlider').value) / 1000);
const sliderFromK = kk => Math.round(1000 * Math.log(kk / K_MIN) / Math.log(K_MAX / K_MIN));

function refreshPlanetDisplay() {
  $('dispMasse').textContent = fmtSci(planet.M, 'kg');
  $('dispRadius').textContent = fmtKm(planet.R);
}

function refreshParamDisplay() {
  const r0 = k * planet.R;
  const vc = Math.sqrt(G * planet.M / r0);
  $('distVal').textContent = `${fmtKm(r0)}  (Höhe ${fmtKm(r0 - planet.R)})`;
  $('velVal').textContent = `${fmtMs(vFactor * vc)}  (${vFactor.toFixed(3).replace('.', ',')} · v_c)`;
  $('angleVal').textContent = theta + '°';
  $('vcVal').textContent = fmtMs(vc);
  $('vescVal').textContent = fmtMs(vc * Math.SQRT2);
  const el = $('ratioVal');
  el.textContent = vFactor.toFixed(3).replace('.', ',');
  el.className = 'sb-mono' + (vFactor < 0.99 ? ' warn' : vFactor <= 1.01 ? ' ok' : '');
}

function readSliders() {
  k = kFromSlider();
  vFactor = parseFloat($('velSlider').value);
  theta = parseFloat($('angleSlider').value);
}

function setParams(kk, f, th) {
  $('distSlider').value = sliderFromK(kk);
  $('velSlider').value = f;
  $('angleSlider').value = th;
  readSliders();
  // gerundete Werte nehmen, die der Regler wirklich hat
  if (Math.abs(k - kk) / kk < 0.05) k = kk;
  vFactor = f; theta = th;
  refreshParamDisplay();
  resetSim();
}

function onParamInput() {
  readSliders();
  refreshParamDisplay();
  resetSim();
}

// ═══════════════════════════════════════════
//  SIMULATION: START, RESET
// ═══════════════════════════════════════════
function initSat() {
  const r0 = k * planet.R;
  const vc = Math.sqrt(G * planet.M / r0);
  const v0 = vFactor * vc, a = theta * Math.PI / 180;
  sat.x = r0; sat.y = 0;
  sat.vx = v0 * Math.cos(a);
  sat.vy = v0 * Math.sin(a);
}

function resetSim() {
  if (raf) cancelAnimationFrame(raf);
  running = false; lastTs = null; simT = 0;
  $('startBtn').textContent = '▶ Start';
  setMsg('');
  initSat();
  trail = [];

  const r0 = Math.hypot(sat.x, sat.y);
  init = elements(sat.x, sat.y, sat.vx, sat.vy);
  init.cls = classify(init);
  init.vc0 = Math.sqrt(init.mu / r0);
  init.acc0 = init.mu / (r0 * r0);
  init.tref = 2 * Math.PI * Math.sqrt(r0 ** 3 / init.mu);

  // Ausschnitt: so wählen, dass die ganze Bahn sichtbar ist
  if (init.bound) viewR = Math.min(Math.max(1.12 * Math.max(init.ra, r0), 1.3 * r0), 14 * r0);
  else viewR = 3 * r0;
  viewR = Math.max(viewR, planet.R * 1.8);

  $('orbitLabel').textContent = init.cls.label;
  updateHUD();
  draw();
}

function toggleSim() {
  if (running) { running = false; if (raf) cancelAnimationFrame(raf); $('startBtn').textContent = '▶ Start'; return; }
  if (crashedFlag) resetSim();
  running = true; lastTs = null;
  $('startBtn').textContent = '⏸ Pause';
  raf = requestAnimationFrame(loop);
}

function setMsg(t) {
  const el = $('simMsg');
  el.style.display = t ? 'block' : 'none';
  el.textContent = t;
  crashedFlag = !!t;
}
let crashedFlag = false;

// ═══════════════════════════════════════════
//  PHYSIK – RK4 mit adaptiver Schrittweite
// ═══════════════════════════════════════════
function accel(x, y) {
  const r2 = x * x + y * y, r = Math.sqrt(r2);
  const a = -G * planet.M / r2;
  return [a * x / r, a * y / r];
}
function rk4(dt) {
  const { x, y, vx, vy } = sat;
  const [a1x, a1y] = accel(x, y);
  const x2 = x + vx * dt / 2, y2 = y + vy * dt / 2, vx2 = vx + a1x * dt / 2, vy2 = vy + a1y * dt / 2;
  const [a2x, a2y] = accel(x2, y2);
  const x3 = x + vx2 * dt / 2, y3 = y + vy2 * dt / 2, vx3 = vx + a2x * dt / 2, vy3 = vy + a2y * dt / 2;
  const [a3x, a3y] = accel(x3, y3);
  const x4 = x + vx3 * dt, y4 = y + vy3 * dt, vx4 = vx + a3x * dt, vy4 = vy + a3y * dt;
  const [a4x, a4y] = accel(x4, y4);
  sat.x  += dt * (vx + 2 * vx2 + 2 * vx3 + vx4) / 6;
  sat.y  += dt * (vy + 2 * vy2 + 2 * vy3 + vy4) / 6;
  sat.vx += dt * (a1x + 2 * a2x + 2 * a3x + a4x) / 6;
  sat.vy += dt * (a1y + 2 * a2y + 2 * a3y + a4y) / 6;
}

function stepPhysics(dtSim) {
  const mu = G * planet.M;
  let remaining = dtSim, n = 0;
  while (remaining > 1e-9 && n < 800) {
    const r = Math.hypot(sat.x, sat.y);
    const h = Math.min(remaining, 0.02 * Math.sqrt(r * r * r / mu));
    rk4(h); simT += h; remaining -= h; n++;
    const r2 = Math.hypot(sat.x, sat.y);
    if (r2 <= planet.R) {
      const s = planet.R / r2;
      sat.x *= s; sat.y *= s;
      running = false;
      $('startBtn').textContent = '▶ Start';
      setMsg('💥 Aufprall auf ' + planet.name + '!');
      return;
    }
  }
}

function loop(ts) {
  if (!running) return;
  if (!lastTs) lastTs = ts;
  const realDt = Math.min((ts - lastTs) / 1000, 0.05);
  lastTs = ts;

  // Zeitraffer: ein Kreisumlauf in Startentfernung dauert ca. 15 s (bei 1×)
  const dtSim = realDt * speed * init.tref / 15;
  stepPhysics(dtSim);

  if ($('showTrail').checked) {
    trail.push({ x: sat.x, y: sat.y });
    if (trail.length > 1500) trail.shift();
  }

  if (!init.bound && Math.hypot(sat.x, sat.y) > viewR * 1.6) {
    running = false;
    $('startBtn').textContent = '▶ Start';
    setMsg('🚀 Der Satellit hat das Bild verlassen.');
  }

  draw();
  updateHUD();
  if (running) raf = requestAnimationFrame(loop);
}

// ═══════════════════════════════════════════
//  ZEICHNEN
// ═══════════════════════════════════════════
function getScale() { return Math.min(W, H) * 0.46 / viewR; }
function toScreen(wx, wy) { const s = getScale(); return [W / 2 + wx * s, H / 2 - wy * s]; }

function resize() {
  dpr = window.devicePixelRatio || 1;
  W = wrap.clientWidth; H = wrap.clientHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  drawStars();
  if (init) drawPredicted();
  drawTrail();
  drawApsides();
  drawPlanet();
  drawVectors();
  drawSatellite();
}

function drawStars() {
  stars.forEach(s => {
    ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${s.a})`; ctx.fill();
  });
}

function drawPredicted() {
  if (!$('showOrbit').checked) return;
  const { e, p, omega } = init;
  ctx.save();
  ctx.beginPath();
  let started = false;
  for (let i = 0; i <= 720; i++) {
    const nu = i / 720 * 2 * Math.PI;
    const d = 1 + e * Math.cos(nu);
    if (d < 0.02) { started = false; continue; }
    const r = p / d;
    if (r > viewR * 6) { started = false; continue; }
    const [sx, sy] = toScreen(r * Math.cos(omega + nu), r * Math.sin(omega + nu));
    if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
  }
  ctx.setLineDash([5, 6]);
  ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

function drawTrail() {
  if (trail.length < 2) return;
  const chunks = 24, n = trail.length;
  ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  for (let c = 0; c < chunks; c++) {
    const i0 = Math.floor(c * (n - 1) / chunks), i1 = Math.floor((c + 1) * (n - 1) / chunks);
    if (i1 <= i0) continue;
    ctx.beginPath();
    for (let i = i0; i <= i1; i++) {
      const [sx, sy] = toScreen(trail[i].x, trail[i].y);
      if (i === i0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.strokeStyle = `rgba(0,212,255,${(c + 1) / chunks * 0.8})`;
    ctx.stroke();
  }
}

function drawApsides() {
  if (!$('showApsides').checked || !init) return;
  const names = apsName();
  ctx.font = '12px Arial, sans-serif'; ctx.textAlign = 'center';
  const mark = (r, ang, label, color) => {
    const [sx, sy] = toScreen(r * Math.cos(ang), r * Math.sin(ang));
    ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.fillText(`${label}: ${fmtKm(r)}`, sx, sy - 11);
  };
  if (init.e < 0.005) {
    ctx.fillStyle = 'rgba(255,255,255,.6)';
    ctx.fillText('Kreisbahn: Perigäum und Apogäum fallen zusammen'.replace('Perigäum und Apogäum', names.p + ' und ' + names.a), W / 2, 22);
    return;
  }
  mark(init.rp, init.omega, names.p, 'rgba(76,255,145,.95)');
  if (init.bound) mark(init.ra, init.omega + Math.PI, names.a, 'rgba(255,209,102,.95)');
}

function lighten(hex, amt) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${Math.min(255, r + amt)},${Math.min(255, g + amt)},${Math.min(255, b + amt)})`;
}
function darken(hex, amt) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${Math.max(0, r - amt)},${Math.max(0, g - amt)},${Math.max(0, b - amt)})`;
}

function drawPlanet() {
  const [sx, sy] = toScreen(0, 0);
  const pr = Math.max(planet.R * getScale(), 8);

  const atm = ctx.createRadialGradient(sx, sy, pr * .8, sx, sy, pr * 1.6);
  atm.addColorStop(0, planet.atm); atm.addColorStop(1, 'transparent');
  ctx.beginPath(); ctx.arc(sx, sy, pr * 1.6, 0, Math.PI * 2); ctx.fillStyle = atm; ctx.fill();

  const glow = ctx.createRadialGradient(sx, sy, pr * .4, sx, sy, pr * 1.3);
  glow.addColorStop(0, planet.glow); glow.addColorStop(1, 'transparent');
  ctx.beginPath(); ctx.arc(sx, sy, pr * 1.3, 0, Math.PI * 2); ctx.fillStyle = glow; ctx.fill();

  const body = ctx.createRadialGradient(sx - pr * .4, sy - pr * .4, pr * .05, sx, sy, pr);
  body.addColorStop(0, lighten(planet.color, 60));
  body.addColorStop(.5, planet.color);
  body.addColorStop(1, darken(planet.color, 50));
  ctx.beginPath(); ctx.arc(sx, sy, pr, 0, Math.PI * 2); ctx.fillStyle = body; ctx.fill();

  if (planetKey === 'jupiter') {
    ctx.save(); ctx.beginPath(); ctx.arc(sx, sy, pr, 0, Math.PI * 2); ctx.clip();
    for (let b = -3; b <= 3; b++) {
      ctx.fillStyle = 'rgba(0,0,0,.15)';
      ctx.fillRect(sx - pr, sy + b * pr * .28 - pr * .1, pr * 2, pr * .14);
    }
    ctx.restore();
  }
  if (planetKey === 'mond') {
    ctx.save(); ctx.globalAlpha = .3; ctx.strokeStyle = '#555'; ctx.lineWidth = 1;
    [[-.3, -.2, .18], [.2, .3, .12], [-.1, .35, .08]].forEach(([dx, dy, cr]) => {
      ctx.beginPath(); ctx.arc(sx + dx * pr, sy + dy * pr, cr * pr, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(sx, sy, pr, 0, Math.PI * 2);
  ctx.strokeStyle = planet.color + '88'; ctx.lineWidth = 1.5; ctx.stroke();

  ctx.fillStyle = 'rgba(220,230,255,.75)';
  ctx.font = '13px Arial, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(planet.name, sx, sy + (pr > 30 ? 0 : pr + 16));
}

function drawArrow(x1, y1, x2, y2, color, label) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
  if (len < 5) return;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
  const ang = Math.atan2(dy, dx), hs = 8;
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - hs * Math.cos(ang - .38), y2 - hs * Math.sin(ang - .38));
  ctx.lineTo(x2 - hs * Math.cos(ang + .38), y2 - hs * Math.sin(ang + .38));
  ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  ctx.font = 'bold 12px Arial, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(label, x2 + 6, y2 - 4);
}

function drawVectors() {
  const [sx, sy] = toScreen(sat.x, sat.y);
  const r = Math.hypot(sat.x, sat.y), v = Math.hypot(sat.vx, sat.vy);
  const dim = Math.min(W, H);
  // Pfeillängen sind maßstäblich zur Startsituation (Kraft ~ 1/r², v relativ zu v_c)
  if ($('showVec').checked) {
    const acc = init.mu / (r * r);
    const len = Math.min(dim * 0.14 * acc / init.acc0, dim * 0.32);
    drawArrow(sx, sy, sx - sat.x / r * len, sy + sat.y / r * len, '#ff7043', 'F_G');
  }
  if ($('showVel').checked && v > 0) {
    const len = Math.min(dim * 0.11 * v / init.vc0, dim * 0.32);
    drawArrow(sx, sy, sx + sat.vx / v * len, sy - sat.vy / v * len, '#4cff91', 'v');
  }
}

function drawSatellite() {
  const [sx, sy] = toScreen(sat.x, sat.y);
  const angle = -Math.atan2(sat.vy, sat.vx);
  const gg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 14);
  gg.addColorStop(0, 'rgba(0,212,255,.5)'); gg.addColorStop(1, 'transparent');
  ctx.beginPath(); ctx.arc(sx, sy, 14, 0, Math.PI * 2); ctx.fillStyle = gg; ctx.fill();

  ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle);
  ctx.fillStyle = '#0d7d9a'; ctx.fillRect(-5, -3.5, 10, 7);
  ctx.fillStyle = 'rgba(0,185,230,.8)';
  ctx.fillRect(-4, -15, 8, 9); ctx.fillRect(-4, 6, 8, 9);
  ctx.strokeStyle = 'rgba(0,212,255,.5)'; ctx.lineWidth = .7;
  ctx.strokeRect(-4, -15, 8, 9); ctx.strokeRect(-4, 6, 8, 9);
  ctx.restore();

  ctx.beginPath(); ctx.arc(sx, sy, 3, 0, Math.PI * 2); ctx.fillStyle = '#00d4ff'; ctx.fill();
}

// ═══════════════════════════════════════════
//  DATENANZEIGE
// ═══════════════════════════════════════════
function updateHUD() {
  const r = Math.hypot(sat.x, sat.y), v = Math.hypot(sat.vx, sat.vy);
  const mu = G * planet.M;
  const F = mu * sat.m / (r * r), a = F / sat.m;
  const Ek = .5 * sat.m * v * v, Ep = -mu * sat.m / r, Eg = Ek + Ep;
  $('hud-t').textContent = fmtTime(simT);
  $('hud-r').textContent = fmtKm(r);
  $('hud-h').textContent = fmtKm(r - planet.R);
  $('hud-v').textContent = fmtMs(v);
  $('hud-f').textContent = fmtN(F);
  $('hud-a').textContent = a.toLocaleString('de-DE', { maximumFractionDigits: 3 }) + ' m/s²';
  $('hud-ekin').textContent = fmtJ(Ek);
  $('hud-epot').textContent = fmtJ(Ep);
  $('hud-eges').textContent = fmtJ(Eg);
  const tot = Math.abs(Ek) + Math.abs(Ep) || 1;
  $('ekinBar').style.width = (Ek / tot * 100) + '%';
  $('epotBar').style.width = (Math.abs(Ep) / tot * 100) + '%';

  const el = elements(sat.x, sat.y, sat.vx, sat.vy);
  $('kep-rp').textContent = fmtKm(el.rp);
  if (el.bound) {
    $('kep-T').textContent = fmtTime(el.T);
    $('kep-ra').textContent = fmtKm(el.ra);
  } else {
    $('kep-T').textContent = $('kep-ra').textContent = '— (ungebunden)';
  }
}

// ═══════════════════════════════════════════
//  RECHENWEG (Klick auf den Satelliten)
// ═══════════════════════════════════════════
function showRechenweg() {
  if (running) toggleSim();
  const r = Math.hypot(sat.x, sat.y), v = Math.hypot(sat.vx, sat.vy);
  const mu = G * planet.M, F = mu * sat.m / (r * r), a = F / sat.m;
  const Ek = .5 * sat.m * v * v, Ep = -mu * sat.m / r, Eg = Ek + Ep;
  const xk = (sat.x / 1e3).toLocaleString('de-DE', { maximumFractionDigits: 0 });
  const yk = (sat.y / 1e3).toLocaleString('de-DE', { maximumFractionDigits: 0 });
  const step = (head, body) => `<div class="sb-step"><div class="sb-step-head">${head}</div><div class="sb-step-body">${body}</div></div>`;
  $('rwContent').innerHTML =
    step('Schritt 1 — Abstand',
      `r = √(x² + y²)\nr = √(<span class="hi">${xk}</span>² + <span class="hi">${yk}</span>²) km\nr = <span class="hi">${fmtKm(r)}</span>`) +
    step('Schritt 2 — Gravitationskraft',
      `F = G · M · m / r²\nF = 6,674·10⁻¹¹ · ${fmtSci(planet.M)} · ${sat.m} / (${(r).toExponential(3)} m)²\nF = <span class="hi">${fmtN(F)}</span>`) +
    step('Schritt 3 — Beschleunigung',
      `a = F / m = ${fmtN(F)} / ${sat.m} kg\na = <span class="hi">${a.toLocaleString('de-DE', { maximumFractionDigits: 4 })} m/s²</span>`) +
    step('Schritt 4 — Energien',
      `E_kin = ½ · m · v² = ½ · ${sat.m} · ${v.toFixed(0)}²\n      = <span class="hi">${fmtJ(Ek)}</span>\n\nE_pot = −G · M · m / r\n      = <span class="hi">${fmtJ(Ep)}</span>\n\nE_ges = E_kin + E_pot\n      = <span class="hi">${fmtJ(Eg)}</span>`);
  $('rwOverlay').hidden = false;
}
const closeRechenweg = () => { $('rwOverlay').hidden = true; };

function satHit(e) {
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left, my = e.clientY - rect.top;
  const [sx, sy] = toScreen(sat.x, sat.y);
  return { hit: Math.hypot(mx - sx, my - sy) < 22, mx, my };
}

// ═══════════════════════════════════════════
//  AUFGABEN
// ═══════════════════════════════════════════
const km = r => (r / 1e3).toLocaleString('de-DE', { maximumFractionDigits: 0 });
const rnd = (lo, hi) => Math.floor(Math.random() * (hi - lo + 1)) + lo;   // ganze Zahl, inklusive
const TASKS = [
  { diff: 'easy', title: 'Kreisbahngeschwindigkeit',
    gen() {
      const r = rnd(7, 16) * 1e6, M = M_ERDE, v = Math.sqrt(G * M / r);
      return { q: `Ein Satellit umkreist die Erde auf einer Kreisbahn.<br>Abstand zum Erdmittelpunkt: <strong>${km(r)} km</strong><br>Berechne die Bahngeschwindigkeit v<sub>c</sub>.`,
        unit: 'm/s', answer: v, tol: .015,
        steps: `Ansatz: F_G = F_ZP\nG·M·m/r² = m·v²/r   (m kürzt sich)\nv_c = √(G·M/r)\n    = √(6,674·10⁻¹¹ · 5,972·10²⁴ / ${r.toExponential(3)})\n    ≈ <hi>${v.toFixed(0)} m/s</hi>` };
    } },
  { diff: 'easy', title: 'Gravitationskraft',
    gen() {
      const r = rnd(7, 16) * 1e6, M = M_ERDE, m = 1000, F = G * M * m / (r * r);
      return { q: `Satellit (m = ${m} kg) im Abstand <strong>${km(r)} km</strong> vom Erdmittelpunkt.<br>Berechne die Gravitationskraft F<sub>G</sub>.`,
        unit: 'N', answer: F, tol: .015,
        steps: `F = G · M · m / r²\n  = 6,674·10⁻¹¹ · 5,972·10²⁴ · ${m} / (${km(r)}·10³)²\n  ≈ <hi>${F.toFixed(1)} N</hi>` };
    } },
  { diff: 'easy', title: 'Umlaufzeit (Kreisbahn)',
    gen() {
      const r = rnd(7, 14) * 1e6, M = M_ERDE, T = 2 * Math.PI * Math.sqrt(r ** 3 / (G * M));
      return { q: `Kreisbahn um die Erde, Radius <strong>${km(r)} km</strong>.<br>Berechne die Umlaufzeit T in Minuten.`,
        unit: 'min', answer: T / 60, tol: .02,
        steps: `T = 2π · √(r³ / (G·M))\n  = 2π · √(${r.toExponential(3)}³ / (6,674·10⁻¹¹ · 5,972·10²⁴))\n  ≈ ${T.toFixed(0)} s\n  = <hi>${(T / 60).toFixed(1)} min</hi>` };
    } },
  { diff: 'medium', title: 'Kinetische Energie',
    gen() {
      const r = rnd(7, 14) * 1e6, M = M_ERDE, m = 800, v = Math.sqrt(G * M / r), Ek = .5 * m * v * v;
      return { q: `${m}-kg-Satellit auf Kreisbahn, r = <strong>${km(r)} km</strong>.<br>Berechne die kinetische Energie E<sub>kin</sub> in GJ.`,
        unit: 'GJ', answer: Ek / 1e9, tol: .02,
        steps: `1) v_c = √(G·M/r) ≈ ${v.toFixed(0)} m/s\n2) E_kin = ½·m·v²\n         = ½·${m}·${v.toFixed(0)}²\n         ≈ <hi>${(Ek / 1e9).toFixed(4)} GJ</hi>` };
    } },
  { diff: 'medium', title: 'Gesamtenergie',
    gen() {
      const r = rnd(7, 14) * 1e6, M = M_ERDE, m = 600, Eg = -0.5 * G * M * m / r;
      return { q: `Satellit (m = ${m} kg) auf Kreisbahn, r = <strong>${km(r)} km</strong>.<br>Berechne die Gesamtenergie E<sub>ges</sub> in GJ.`,
        unit: 'GJ', answer: Eg / 1e9, tol: .02,
        steps: `Kreisbahn: E_ges = −½ · G·M·m / r\n          = −½ · 6,674·10⁻¹¹ · 5,972·10²⁴ · ${m} / ${r.toExponential(3)}\n          ≈ <hi>${(Eg / 1e9).toFixed(4)} GJ</hi>\nAchtung: negativer Wert (gebundener Zustand)!` };
    } },
  { diff: 'medium', title: 'Potentielle Energie',
    gen() {
      const r = rnd(7, 14) * 1e6, M = M_ERDE, m = 500, Ep = -G * M * m / r;
      return { q: `Berechne E<sub>pot</sub> eines ${m}-kg-Satelliten im Abstand <strong>${km(r)} km</strong> vom Erdmittelpunkt in GJ.`,
        unit: 'GJ', answer: Ep / 1e9, tol: .02,
        steps: `E_pot = −G · M · m / r\n      = −6,674·10⁻¹¹ · 5,972·10²⁴ · ${m} / ${r.toExponential(3)}\n      ≈ <hi>${(Ep / 1e9).toFixed(4)} GJ</hi>` };
    } },
];

let currentTask = null, taskSolved = false;
const taskScore = { correct: 0, total: 0 };

function nextTask() {
  taskSolved = false;
  const f = $('taskDiff').value;
  const pool = TASKS.filter(t => f === 'all' || t.diff === f);
  const td = pool[Math.floor(Math.random() * pool.length)];
  currentTask = td.gen();
  $('taskBadge').textContent = { easy: 'Leicht', medium: 'Mittel', hard: 'Schwer' }[td.diff];
  $('taskBadge').className = 'sb-badge ' + td.diff;
  $('taskTitle').textContent = td.title;
  $('taskQ').innerHTML = currentTask.q;
  $('taskUnit').textContent = currentTask.unit;
  $('taskInput').value = '';
  $('taskResult').style.display = 'none';
  $('taskSteps').style.display = 'none';
}

function checkTask() {
  if (!currentTask) return;
  const raw = $('taskInput').value.trim().replace(/\s/g, '').replace(',', '.');
  const inp = parseFloat(raw);
  if (isNaN(inp)) return;
  const rel = Math.abs(inp - currentTask.answer) / Math.abs(currentTask.answer);
  const res = $('taskResult');
  res.style.display = 'block';
  if (rel <= currentTask.tol) {
    res.className = 'sb-task-result correct';
    res.textContent = `✓ Richtig! Lösung: ${fmtNum(currentTask.answer)} ${currentTask.unit}`;
    if (!taskSolved) { taskScore.correct++; taskScore.total++; taskSolved = true; }
  } else {
    res.className = 'sb-task-result wrong';
    res.textContent = `✗ Nicht ganz. Deine Antwort: ${fmtNum(inp)} ${currentTask.unit} – Abweichung: ${(rel * 100).toLocaleString('de-DE', { maximumFractionDigits: 1 })} %`;
    if (!taskSolved) { taskScore.total++; taskSolved = true; }
  }
  $('taskScore').textContent = `${taskScore.correct} / ${taskScore.total} richtig`;
}

function showSolution() {
  if (!currentTask) return;
  const el = $('taskSteps');
  el.style.display = 'block';
  el.innerHTML = currentTask.steps.replace(/<hi>(.*?)<\/hi>/g, '<span class="hi">$1</span>');
}

// ═══════════════════════════════════════════
//  SCHNELLAUSWAHL
// ═══════════════════════════════════════════
const PRESETS = {
  kreis:   { k: 1.07, f: 1.0,  th: 90 },
  ellipse: { k: 1.07, f: 1.2,  th: 90 },
  geo:     { k: 42164e3 / R_ERDE, f: 1.0, th: 90, planet: 'erde' },
  flucht:  { k: 1.07, f: 1.45, th: 90 },
  absturz: { k: 2.0,  f: 0.6,  th: 90 },
};

function selectPlanet(key) {
  planetKey = key;
  planet = { ...PLANETS[key] };
  if (key === 'custom') planet.M = parseFloat($('customMass').value) * 1e24;
  $('planetSelect').value = key;
  $('customRow').style.display = key === 'custom' ? 'block' : 'none';
  refreshPlanetDisplay();
}

// ═══════════════════════════════════════════
//  EREIGNISSE
// ═══════════════════════════════════════════
$('planetSelect').addEventListener('change', () => { selectPlanet($('planetSelect').value); refreshParamDisplay(); resetSim(); });
$('customMass').addEventListener('input', () => {
  const v = parseFloat($('customMass').value);
  planet.M = v * 1e24;
  $('customMassVal').textContent = fmtSci(planet.M, 'kg');
  refreshPlanetDisplay(); refreshParamDisplay(); resetSim();
});
['distSlider', 'velSlider', 'angleSlider'].forEach(id => $(id).addEventListener('input', onParamInput));
$('speedSlider').addEventListener('input', () => {
  speed = parseFloat($('speedSlider').value);
  $('speedVal').textContent = speed.toLocaleString('de-DE') + '×';
});
$('satMass').addEventListener('input', () => {
  sat.m = parseInt($('satMass').value, 10);
  $('satMassVal').textContent = sat.m.toLocaleString('de-DE') + ' kg';
  updateHUD();
});
['showVec', 'showVel', 'showOrbit', 'showApsides'].forEach(id => $(id).addEventListener('change', draw));
$('showTrail').addEventListener('change', () => { trail = []; draw(); });

$('startBtn').addEventListener('click', toggleSim);
$('resetBtn').addEventListener('click', resetSim);

document.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
  const p = PRESETS[b.dataset.preset];
  if (p.planet && p.planet !== planetKey) selectPlanet(p.planet);
  setParams(p.k, p.f, p.th);
}));

canvas.addEventListener('click', e => { if (satHit(e).hit) showRechenweg(); });
canvas.addEventListener('mousemove', e => {
  const { hit, mx, my } = satHit(e), tt = $('tooltip');
  if (hit) {
    const v = Math.hypot(sat.vx, sat.vy), r = Math.hypot(sat.x, sat.y);
    tt.style.display = 'block';
    tt.style.left = (mx + 14) + 'px'; tt.style.top = (my - 10) + 'px';
    tt.innerHTML = `<span style="color:#00d4ff">🛰 Satellit</span><br>v = ${fmtMs(v)}<br>r = ${fmtKm(r)}<br><span style="color:#8089c4;font-size:10px">Klicken → Rechenweg</span>`;
    canvas.style.cursor = 'pointer';
  } else { tt.style.display = 'none'; canvas.style.cursor = 'default'; }
});
canvas.addEventListener('mouseleave', () => { $('tooltip').style.display = 'none'; });

$('rwClose').addEventListener('click', closeRechenweg);
$('rwOverlay').addEventListener('click', e => { if (e.target === $('rwOverlay')) closeRechenweg(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeRechenweg(); });

$('taskCheck').addEventListener('click', checkTask);
$('taskInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkTask(); });
$('taskNext').addEventListener('click', nextTask);
$('taskSolution').addEventListener('click', showSolution);
$('taskDiff').addEventListener('change', nextTask);

if (window.ResizeObserver) new ResizeObserver(resize).observe(wrap);
else window.addEventListener('resize', resize);

// ═══════════════════════════════════════════
//  START
// ═══════════════════════════════════════════
selectPlanet('erde');
$('customMassVal').textContent = fmtSci(parseFloat($('customMass').value) * 1e24, 'kg');
setParams(PRESETS.kreis.k, PRESETS.kreis.f, PRESETS.kreis.th);
resize();
nextTask();

})();
