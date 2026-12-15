const $ = i => document.getElementById(i);
const go = i => $(i).scrollIntoView();
const fm = (v, d = 1) => v.toFixed(d).replace('.', ',');
const ctx = id => { const c = $(id); return [c.getContext('2d'), c.width, c.height]; };
const clear = (x, W, H) => { x.fillStyle = '#0b0b14'; x.fillRect(0, 0, W, H); };
const txt = (x, s, X, Y, c = '#fff', a = 'center', f = '13px Arial') => { x.fillStyle = c; x.textAlign = a; x.font = f; x.fillText(s, X, Y); };
const line = (x, a, b, c, d, col, w = 1) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); };

// Wellenlänge (nm) -> RGB
const rgb = w => {
  let r = 0, g = 0, b = 0;
  if (w < 440) { r = (440 - w) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; }
  else if (w < 510) { g = 1; b = (510 - w) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; }
  else if (w < 645) { r = 1; g = (645 - w) / 65; } else r = 1;
  const f = w < 420 ? .3 + .7 * Math.max(0, w - 380) / 40 : w > 700 ? .3 + .7 * Math.max(0, 780 - w) / 80 : 1;
  return [r, g, b].map(c => Math.round(255 * Math.pow(c * f, .8)));
};
const col = w => `rgb(${rgb(w)})`;

/* ---------- 1. Franck-Hertz ---------- */
function fh() {
  const [x, W, H] = ctx('fhc'), dE = +$('fhs').value, Um = dE * 6.6, U = +$('fhu').value / 100 * Um;
  const I = u => { const f = (u / dE) % 1; return (.12 + .88 * Math.pow(f, 1.5)) * (1 - Math.exp(-u / (.5 * dE))) * (1 + .12 * u / dE); };
  let mx = 0; for (let u = 0; u < Um; u += .05) mx = Math.max(mx, I(u));
  const X = u => 50 + u / Um * (W - 70), Y = i => H - 40 - i / mx * (H - 90);
  clear(x, W, H);
  line(x, 50, H - 40, W - 20, H - 40, '#aaa'); line(x, 50, 20, 50, H - 40, '#aaa');
  for (let k = 1; k <= 6; k++) {
    line(x, X(k * dE), 20, X(k * dE), H - 40, '#335');
    txt(x, fm(k * dE) + ' V', X(k * dE), H - 22, '#9ac', 'center', '12px Arial');
  }
  txt(x, 'U_B', W - 25, H - 22, '#fff'); txt(x, 'I_A', 30, 30, '#fff');
  x.beginPath(); for (let u = 0; u <= Um; u += .05) { const px = X(u), py = Y(I(u)); u ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.strokeStyle = '#fc6'; x.lineWidth = 3; x.stroke();
  line(x, X(U), 20, X(U), H - 40, '#6f6', 2);
  x.fillStyle = '#6f6'; x.beginPath(); x.arc(X(U), Y(I(U)), 6, 0, 7); x.fill();
  const n = Math.floor(U / dE);
  $('fho').textContent = `U_B = ${fm(U)} V → e·U_B = ${fm(U)} eV → bis zu ${n} unelastische Stöße möglich. Maxima im Abstand ${fm(dE)} V`;
}

/* ---------- 2. Wasserstoff ---------- */
function hy() {
  const [x, W, H] = ctx('hyc'), a = +$('hn1').value, b = +$('hn2').value, E = n => -13.6 / n / n, Y = e => 30 + (-e / 13.6) * (H - 60);
  clear(x, W, H);
  for (let n = 1; n <= 6; n++) {
    const hl = n === a || n === b;
    line(x, 40, Y(E(n)), 300, Y(E(n)), hl ? '#fc6' : '#789', hl ? 3 : 2);
    txt(x, `n=${n}  ${fm(E(n), 2)} eV`, n > 4 ? 45 + (n - 5) * 120 : 45, Y(E(n)) - 4, hl ? '#fc6' : '#9ac', 'left', '12px Arial');
  }
  line(x, 40, Y(0), 300, Y(0), '#789', 2); txt(x, 'n=∞  0 eV (Ionisation)', 45, Y(0) - 4, '#9ac', 'left', '12px Arial');
  const cx = 500, cy = H / 2;
  for (let n = 1; n <= 6; n++) {
    x.beginPath(); x.arc(cx, cy, 4.8 * n * n, 0, 7); const hl = n === a || n === b;
    x.strokeStyle = hl ? '#fc6' : '#456'; x.lineWidth = hl ? 2.5 : 1; x.stroke();
  }
  x.fillStyle = '#f66'; x.beginPath(); x.arc(cx, cy, 3, 0, 7); x.fill();
  txt(x, 'Bahnradien (r ∝ n²)', cx, 14, '#9ac', 'center', '12px Arial');
  let o;
  if (a === b) o = 'Wähle zwei verschiedene Niveaus.';
  else {
    const d = E(b) - E(a), lam = 1239.84 / Math.abs(d), em = d < 0, ya = Y(E(a)), yb = Y(E(b)), c = em ? col(lam) : '#6cf';
    const ccol = lam >= 380 && lam <= 780 ? col(lam) : (em ? '#f8f' : '#6cf');
    line(x, 220, ya, 220, yb, ccol, 3);
    const dir = yb > ya ? 1 : -1; x.fillStyle = ccol; x.beginPath(); x.moveTo(220, yb); x.lineTo(214, yb - 12 * dir); x.lineTo(226, yb - 12 * dir); x.fill();
    const reg = lam < 380 ? 'UV' : lam > 780 ? 'Infrarot' : 'sichtbar';
    o = `${em ? 'Emission' : 'Absorption'}: n=${a}→${b}, |ΔE| = ${fm(Math.abs(d), 2)} eV, λ = ${fm(lam, 0)} nm (${reg}) | r(${a}) = ${fm(a * a * 52.9, 0)} pm, r(${b}) = ${fm(b * b * 52.9, 0)} pm`;
  }
  $('hyo').textContent = o;
}

/* ---------- 3. Spektren ---------- */
const D = { H: [656.3, 486.1, 434.0, 410.2], He: [447.1, 471.3, 492.2, 501.6, 587.6, 667.8], Na: [568.8, 589.0, 589.6, 615.4], Hg: [404.7, 435.8, 546.1, 577.0, 579.1] };
function sp() {
  const [x, W, H] = ctx('spc'), L = D[$('spe').value], m = $('spm').value, px = w => (w - 380) / 400 * W, bh = H - 35;
  clear(x, W, H);
  if (m !== 'em') for (let i = 0; i < W; i++) { x.fillStyle = col(380 + i / W * 400); x.fillRect(i, 0, 1.5, bh); }
  else { x.fillStyle = '#000'; x.fillRect(0, 0, W, bh); }
  L.forEach(w => { x.fillStyle = m === 'em' ? col(w) : m === 'abs' ? 'rgba(0,0,0,.93)' : 'rgba(0,0,0,0)'; x.fillRect(px(w) - 1.5, 0, 3, bh); });
  for (let w = 400; w <= 750; w += 50) { line(x, px(w), bh, px(w), bh + 6, '#aaa'); txt(x, w + ' nm', px(w), H - 8, '#aaa', 'center', '12px Arial'); }
  $('spo').textContent = m === 'kon' ? 'Kontinuierliches Spektrum: alle Wellenlängen vorhanden' : `Linien bei ${L.map(w => fm(w)).join('; ')} nm`;
}

/* ---------- 4. Interferometer ---------- */
function mi() {
  const c = $('mic'), x = c.getContext('2d'), N = c.width, d = +$('mid').value * 1000, l = +$('mil').value, im = x.createImageData(N, N), [R, G, B] = rgb(l);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const r = Math.hypot(i - N / 2, j - N / 2) / (N / 2), I = r > 1 ? 0 : Math.pow(Math.cos(Math.PI * 2 * d * Math.cos(r * .02) / l), 2), k = (j * N + i) * 4;
    im.data[k] = R * I; im.data[k + 1] = G * I; im.data[k + 2] = B * I; im.data[k + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  const m = 2 * d / l, fr = m % 1, mid = fr < .1 || fr > .9 ? 'hell' : Math.abs(fr - .5) < .1 ? 'dunkel' : 'mittel';
  $('mio').textContent = `d = ${fm(d / 1000, 2)} µm → Δs = 2d = ${fm(2 * d / 1000, 2)} µm = ${fm(m, 2)}·λ | Mitte: ${mid}`;
}

/* ---------- 5. Röntgen ---------- */
const EL = { Cu: [29, 8.05, 8.91, 8.98], Mo: [42, 17.48, 19.61, 20.0], Ag: [47, 22.16, 24.94, 25.51] };
function rx() {
  const [x, W, H] = ctx('rxc'), U = +$('rxu').value, k = $('rxe').value, [Z, a, b, K] = EL[k], lm = 1.2398 / U;
  const X = l => 50 + (l - .02) / .18 * (W - 70), Y = h => H - 40 - h * (H - 70);
  clear(x, W, H);
  line(x, 50, H - 40, W - 20, H - 40, '#aaa'); line(x, 50, 20, 50, H - 40, '#aaa');
  for (let l = .04; l <= .2; l += .04) { line(x, X(l), H - 40, X(l), H - 34, '#aaa'); txt(x, fm(l, 2), X(l), H - 20, '#aaa', 'center', '12px Arial'); }
  txt(x, 'λ in nm', W - 30, H - 6, '#fff'); txt(x, 'I', 35, 30, '#fff');
  x.beginPath(); x.moveTo(X(lm), Y(0));
  for (let l = lm; l <= .2; l += .001) x.lineTo(X(l), Y(4 * lm * lm * (l / lm - 1) / (l * l) * Math.pow(U / 50, 2) * .5));
  x.lineTo(X(.2), Y(0)); x.closePath(); x.fillStyle = 'rgba(102,170,255,.45)'; x.fill(); x.strokeStyle = '#6af'; x.lineWidth = 2; x.stroke();
  line(x, X(lm), Y(0), X(lm), Y(.12), '#f66', 2); txt(x, 'λ_min', X(lm), Y(.12) - 6, '#f66', 'center', '12px Arial');
  let o = `λ_min = ${fm(lm * 1000)} pm (U = ${U} kV)`;
  if (U > K) {
    const h = Math.min(1, .25 + (U / K - 1) * 2) * .9;
    [[a, 1, 'Kα'], [b, .25, 'Kβ']].forEach(([E, s, n]) => {
      const l = 1.2398 / E; line(x, X(l), Y(0), X(l), Y(h * s), '#fc6', 3); txt(x, `${n} ${fm(l, 3)} nm`, X(l), Y(h * s) - 6, '#fc6', 'center', '12px Arial');
    });
    o += ` | Kα = ${fm(a, 2)} keV; Moseley: 10,2 eV·(Z−1)² = ${fm(.0102 * (Z - 1) ** 2, 2)} keV`;
  } else o += ` | e·U < E_K (${fm(K, 1)} keV): keine charakteristischen Linien`;
  $('rxo').textContent = o;
}

/* ---------- Moseley-Diagramm ---------- */
const MP = [[20, 3.69], [22, 4.51], [26, 6.40], [29, 8.05], [30, 8.64], [42, 17.48], [47, 22.16]];
function mo() {
  const [x, W, H] = ctx('mosc'), z = +$('mz').value, X = Z => 60 + (Z - 15) / 35 * (W - 90), Y = s => H - 40 - s / 5 * (H - 70);
  clear(x, W, H);
  line(x, 60, H - 40, W - 20, H - 40, '#aaa'); line(x, 60, 20, 60, H - 40, '#aaa');
  for (let Z = 20; Z <= 50; Z += 10) txt(x, Z, X(Z), H - 22, '#aaa'); for (let s = 1; s <= 5; s++) txt(x, s, 50, Y(s) + 4, '#aaa', 'right');
  txt(x, 'Z', W - 15, H - 22, '#fff'); txt(x, '√(E_Kα / keV)', 100, 24, '#fff');
  line(x, X(15), Y(Math.sqrt(.0102) * 14), X(50), Y(Math.sqrt(.0102) * 49), '#fc6', 2);
  MP.forEach(([Z, E]) => { x.fillStyle = '#6cf'; x.beginPath(); x.arc(X(Z), Y(Math.sqrt(E)), 5, 0, 7); x.fill(); });
  txt(x, 'Gerade √E = 0,101·(Z−1) · Punkte: Messwerte (Ca, Ti, Fe, Cu, Zn, Mo, Ag)', W / 2, H - 4, '#9ac', 'center', '12px Arial');
  line(x, X(z), 20, X(z), H - 40, '#6f6', 2);
  const E = 10.2 * (z - 1) ** 2, f = 2.47e15 * (z - 1) ** 2;
  $('moo').textContent = `Z = ${z}: E_Kα ≈ ${fm(E / 1000, 2)} keV, f ≈ ${(f / 1e18).toFixed(2).replace('.', ',')}·10¹⁸ Hz, λ ≈ ${fm(1239.84 / E, 3)} nm`;
}

/* ---------- Init ---------- */
for (let n = 1; n <= 6; n++) ['hn1', 'hn2'].forEach((id, j) => $(id).add(new Option(n, n, false, n === (j ? 2 : 3))));
[['fhs', fh], ['fhu', fh], ['hn1', hy], ['hn2', hy], ['spe', sp], ['spm', sp], ['mid', mi], ['mil', mi], ['rxe', rx], ['rxu', rx], ['mz', mo]]
  .forEach(([id, f]) => $(id).addEventListener('input', f));
[fh, hy, sp, mi, rx, mo].forEach(f => f());