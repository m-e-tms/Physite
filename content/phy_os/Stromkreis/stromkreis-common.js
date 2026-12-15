/* =========================================================
   stromkreis-common.js
   Navigation, Formatierung, Schaltungsrechnung (mit temperaturabhängiger
   Glühlampe), Simulator-Baukasten Sim(), Übungs-Generator Uebungen()
   ========================================================= */
const SK_SEITEN = [
  { file: "stromkreis-1-grundlagen.html",     label: "1 · Stromkreis" },
  { file: "stromkreis-2-stromrichtung.html",  label: "2 · Stromrichtung" },
  { file: "stromkreis-3-spannung-strom.html", label: "3 · U und I" },
  { file: "stromkreis-4-widerstand.html",     label: "4 · Widerstand" },
  { file: "stromkreis-5-reihe.html",          label: "5 · Reihe" },
  { file: "stromkreis-6-parallel.html",       label: "6 · Parallel" },
  { file: "stromkreis-7-gemischt.html",       label: "7 · Gemischt" },
  { file: "stromkreis-8-baukasten.html",      label: "8 · Baukasten" },
  { file: "stromkreis-9-quiz.html",           label: "9 · Quiz" }
];
(function () {
  const aktuell = parseInt(document.body.dataset.step || "1", 10) - 1;
  const nav = document.createElement("nav");
  nav.id = "main-nav";
  SK_SEITEN.forEach((sd, i) => {
    const a = document.createElement("a");
    a.className = "element" + (i === 0 ? " no-border" : "") + (i === aktuell ? " active-step" : "");
    a.href = sd.file; a.textContent = sd.label;
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
  const h = () => document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + "px");
  h(); window.addEventListener("resize", h);
})();

/* ---------- Hilfsfunktionen ---------- */
const $ = id => document.getElementById(id);
const komma = (x, d) => x.toFixed(d).replace(".", ",");
const fi = i => i < 1 ? komma(i * 1000, i * 1000 < 10 ? 1 : 0) + " mA" : komma(i, 2) + " A";
const fp = p => p < 1 ? komma(p * 1000, p * 1000 < 10 ? 1 : 0) + " mW" : komma(p, 2) + " W";
const fr = r => isFinite(r) ? komma(r, r < 10 ? 2 : (r < 100 ? 1 : 0)) + " Ω" : "∞";
const hochzahl = n => String(n).split("").map(c => ({ "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" }[c] || c)).join("");
const fmtSci = (x, d) => { const t = x.toExponential(d).split("e"); return t[0].replace(".", ",") + " · 10" + hochzahl(parseInt(t[1], 10)); };
const pick = a => a[Math.floor(Math.random() * a.length)];
const R = r => ({ t: "R", r });
const L = (pn = 3, un = 6) => ({ t: "L", un, pn });
const SIMS = {}, UE = {};

/* ---------- Glühlampen-Modell ----------
   Kaltwiderstand R0 = R_Nenn / 10 (Wolfram). Der Widerstand wächst mit der
   Glühfadentemperatur, also mit der umgesetzten Leistung:
   R(U) = R0 · (1 + 9 · (U/U_N)^0,4)  → bei Nennspannung R = 10 · R0  */
const T_ALPHA = 0.0045;   // Temperaturkoeffizient Wolfram in 1/K
const lampR0 = x => x.un * x.un / x.pn / 10;
const lampR = (x, u) => x.broken ? Infinity : lampR0(x) * (1 + 9 * Math.pow(Math.max(u, 0) / x.un, 0.4));
const lampT = (x, u) => 293 + (lampR(x, u) / lampR0(x) - 1) / T_ALPHA;
const iOf = (x, u) => x.t === "R" ? u / x.r : (x.broken || u <= 0 ? 0 : u / lampR(x, u));
const blockI = (b, u) => b.reduce((s, x) => s + iOf(x, u), 0);
function blockU(b, I, hi) {
  if (I <= 0) return 0;
  let lo = 0, h = hi;
  for (let n = 0; n < 50; n++) { const m = (lo + h) / 2; if (blockI(b, m) < I) lo = m; else h = m; }
  return (lo + h) / 2;
}
/* Reihe von Parallelblöcken lösen: Bisektion über den Gesamtstrom */
function loese(bl, U, zu) {
  for (let rep = 0; rep < 6; rep++) {
    let I = 0;
    if (zu) {
      const hiI = Math.min(...bl.map(b => blockI(b, U)));
      let lo = 0, hi = hiI;
      if (hiI > 0) for (let n = 0; n < 50; n++) {
        const m = (lo + hi) / 2;
        if (bl.reduce((a, b) => a + blockU(b, m, U), 0) < U) lo = m; else hi = m;
      }
      I = (lo + hi) / 2;
    }
    bl.forEach(b => { b.ub = blockU(b, I, U); b.forEach(x => { x.u = b.ub; x.i = iOf(x, b.ub); x.p = x.u * x.i; }); });
    let neu = false;
    bl.forEach(b => b.forEach(x => { if (x.t === "L" && !x.broken && x.u > 1.5 * x.un) { x.broken = true; neu = true; } }));
    if (!neu) return { I, rg: I > 0 ? U / I : Infinity };
  }
  return { I: 0, rg: Infinity };
}

/* ---------- Glühlampe zeichnen (leuchtet je nach Leistung) ---------- */
function lampSvg(cx, cy, b, gebr, fid) {
  const t = Math.min(1, Math.pow(Math.max(b, 0), 0.6)), mix = (a, c) => Math.round(a + (c - a) * t);
  const col = `rgb(255,${mix(70, 244)},${mix(20, 170)})`;
  let s = "";
  if (t > 0.03) s += `<circle cx="${cx}" cy="${cy}" r="${(22 + 36 * t).toFixed(1)}" fill="${col}" opacity="${Math.min(.9, t * 1.1).toFixed(2)}" filter="url(#${fid})"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="18" fill="${col}" fill-opacity="${(0.08 + 0.85 * t).toFixed(2)}" stroke="#d8d8d8" stroke-width="2.5"/>`;
  const fc = gebr ? "#777" : (t > .02 ? col : "#888");
  s += gebr
    ? `<path d="M${cx - 8} ${cy + 9}V${cy - 1}L${cx - 4} ${cy + 3}M${cx + 4} ${cy - 3}L${cx + 8} ${cy + 2}V${cy + 9}" stroke="${fc}" stroke-width="2.5" fill="none"/>`
    : `<path d="M${cx - 8} ${cy + 9}V${cy - 1}L${cx - 4} ${cy + 3}L${cx + 4} ${cy - 3}L${cx + 8} ${cy + 2}V${cy + 9}" stroke="${t > .5 ? "#fff" : fc}" stroke-width="2.5" fill="none"/>`;
  return s + `<rect x="${cx - 8}" y="${cy + 18}" width="16" height="6" rx="2" fill="#888"/>`;
}

/* ---------- Simulator ----------
   o: { bl, U, edit, polung, presets:[{name,bl,U}], onUpdate(s,c) } */
function Sim(id, o) {
  const s = SIMS[id] = { U: o.U || 6, zu: true, pf: true, el: true, rev: false, bl: JSON.parse(JSON.stringify(o.bl)) };
  const H = `SIMS['${id}']`, root = $(id), fid = id + "-blur";
  root.innerHTML = `
  ${o.presets ? `<div class="tabs">${o.presets.map((p, i) => `<button class="tab-button" onclick="${H}.preset(${i})">${p.name}</button>`).join("")}</div>` : ""}
  <div class="sim-svg-container"><svg id="${id}-svg" class="sk-svg"></svg></div>
  <div class="legend"><span><i class="lg-pf"></i>Pfeile: technische Stromrichtung (+ → −)</span><span><i class="lg-el"></i>blaue Punkte: Elektronen (− → +)</span></div>
  <div class="slider-row"><label>Quellenspannung U: <span class="value-readout" id="${id}-uv"></span></label>
    <input type="range" id="${id}-us" min="1" max="100" step="1" value="${s.U}" oninput="${H}.U=+this.value;${H}.update()"></div>
  <div style="text-align:center">
    <button class="btn mini" id="${id}-bsw" onclick="${H}.zu=!${H}.zu;${H}.update()"></button>
    <button class="btn mini" id="${id}-bpf" onclick="${H}.pf=!${H}.pf;${H}.update()"></button>
    <button class="btn mini" id="${id}-bel" onclick="${H}.el=!${H}.el;${H}.update()"></button>
    ${o.polung ? `<button class="btn mini" onclick="${H}.rev=!${H}.rev;${H}.update()">🔄 Batterie umpolen</button>` : ""}
    <button class="btn mini" onclick="${H}.ersetze()">🔧 Lampen ersetzen</button>
    ${o.edit ? `<button class="btn mini" onclick="${H}.addS()">＋ Glied in Reihe</button>` : ""}
  </div>
  <div id="${id}-ctl"></div>
  <div id="${id}-msg" class="info-box" style="display:none"></div>
  <table class="data-table"><thead><tr><th>Bauteil</th><th>R</th><th>U</th><th>I</th><th>P</th><th>Zustand</th></tr></thead><tbody id="${id}-tb"></tbody></table>
  <div class="results"><div class="group"><h4>Gesamtschaltung</h4><span id="${id}-t1"></span><span id="${id}-t2"></span><span id="${id}-t3"></span></div></div>`;

  const names = () => { const c = { R: 0, L: 0 }; s.bl.forEach(b => b.forEach(x => x.n = x.t + (++c[x.t]))); };
  const total = () => s.bl.reduce((a, b) => a + b.length, 0);

  s.draw = c => {
    const bl = s.bl, sp = 110, bw = 160, Lx = 150, n = bl.length, mk = Math.max(...bl.map(b => b.length));
    const cy = 60 + (mk - 1) * sp / 2, yb = cy + (mk - 1) * sp / 2 + 95, W = Lx + n * bw + 50, H2 = yb + 35, I = c.I, ym = (cy + yb) / 2;
    let w = "", p = "", cs = "";
    const seg = (x1, y1, x2, y2, i) => {
      if (x1 === x2 && y1 === y2) return;
      w += `<line class="wire" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      if (i < 1e-9) return;
      if (s.rev) [x1, y1, x2, y2] = [x2, y2, x1, y1];
      const len = Math.hypot(x2 - x1, y2 - y1), d = len / (25 + 100 * Math.sqrt(i));
      const na = Math.max(1, Math.round(len / 60)), ne = Math.max(1, Math.round(len / 22));
      if (s.pf) for (let q = 0; q < na; q++) p += `<polygon points="-8,-6 8,0 -8,6" fill="#ffcc00" stroke="#7a5a00"><animateMotion dur="${d.toFixed(2)}s" begin="${(-q * d / na).toFixed(2)}s" repeatCount="indefinite" rotate="auto" path="M${x1} ${y1}L${x2} ${y2}"/></polygon>`;
      if (s.el) for (let q = 0; q < ne; q++) p += `<circle r="4" fill="#60a5fa" stroke="#fff" stroke-width="1"><animateMotion dur="${d.toFixed(2)}s" begin="${(-q * d / ne).toFixed(2)}s" repeatCount="indefinite" path="M${x2} ${y2}L${x1} ${y1}"/></circle>`;
    };
    /* Quelle + Schalter */
    seg(W - 30, yb, 45, yb, I); seg(45, yb, 45, ym + 8, I); seg(45, ym - 8, 45, cy, I);
    seg(45, cy, 75, cy, I); seg(115, cy, Lx, cy, I);
    const yl = s.rev ? ym + 8 : ym - 8, ys = s.rev ? ym - 8 : ym + 8;
    cs += `<line x1="26" y1="${yl}" x2="64" y2="${yl}" stroke="#f87171" stroke-width="5"/><line x1="34" y1="${ys}" x2="56" y2="${ys}" stroke="#60a5fa" stroke-width="5"/>`;
    cs += `<text x="76" y="${yl + 5}" fill="#f87171" font-size="20" font-family="Arial">+</text><text x="76" y="${ys + 6}" fill="#60a5fa" font-size="20" font-family="Arial">−</text>`;
    cs += `<text class="lbl" x="45" y="${ym + 44}">${s.U} V</text>`;
    if (s.zu) seg(75, cy, 115, cy, I); else cs += `<line class="wire" x1="75" y1="${cy}" x2="108" y2="${cy - 26}" style="stroke:#ddd"/>`;
    cs += `<circle cx="75" cy="${cy}" r="5" fill="#ddd"/><circle cx="115" cy="${cy}" r="5" fill="#ddd"/><text class="lbl" x="95" y="${cy - 36}">${s.zu ? "Schalter zu" : "Schalter offen"}</text>`;
    /* Blöcke */
    bl.forEach((b, bi) => {
      const x0 = Lx + bi * bw, x1 = x0 + bw, cx = x0 + bw / 2, kk = b.length;
      const ys2 = b.map((x, j) => cy + (j - (kk - 1) / 2) * sp);
      [-1, 1].forEach(sd => {
        const ids = b.map((x, j) => j).filter(j => Math.sign(ys2[j] - cy) === sd).sort((a, c2) => Math.abs(ys2[a] - cy) - Math.abs(ys2[c2] - cy));
        let prev = cy;
        ids.forEach((j, q) => { const cur = ids.slice(q).reduce((a, jj) => a + b[jj].i, 0); seg(x0, prev, x0, ys2[j], cur); seg(x1, ys2[j], x1, prev, cur); prev = ys2[j]; });
      });
      b.forEach((x, j) => {
        const by = ys2[j];
        seg(x0, by, cx - 40, by, x.i); seg(cx + 40, by, x1, by, x.i);
        if (x.t === "R") cs += `<rect x="${cx - 40}" y="${by - 15}" width="80" height="30" rx="3" fill="#2b2b3a" stroke="#ddd" stroke-width="2.5"/>`;
        else cs += lampSvg(cx, by, x.p / x.pn, x.broken, fid);
        const rt = x.t === "L" ? lampR(x, x.u) : x.r;
        cs += `<text class="lbl" x="${cx}" y="${by - (x.t === "L" ? 44 : 22)}">${x.n}${x.t === "L" ? " (" + x.un + " V / " + komma(x.pn, 1) + " W)" : ""}</text>`;
        cs += `<text class="lbl2" x="${cx}" y="${by + (x.t === "L" ? 42 : 32)}">${fr(rt)} · ${fi(x.i)}</text>`;
      });
      if (kk > 1) cs += `<circle cx="${x0}" cy="${cy}" r="5" fill="#ddd"/><circle cx="${x1}" cy="${cy}" r="5" fill="#ddd"/>`;
    });
    const xe = Lx + n * bw;
    seg(xe, cy, W - 30, cy, I); seg(W - 30, cy, W - 30, yb, I);
    const sv = $(id + "-svg");
    sv.setAttribute("viewBox", `0 0 ${W} ${H2}`);
    sv.innerHTML = `<defs><filter id="${fid}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9"/></filter></defs>` + w + cs + p;
  };

  s.ctl = () => {
    if (!o.edit) return;
    names();
    let h = "";
    s.bl.forEach((b, bi) => {
      h += `<div class="blk"><strong>Reihenglied ${bi + 1}</strong>${b.length > 1 ? " (parallel)" : ""}`;
      b.forEach((x, j) => {
        h += `<div class="row"><span style="min-width:30px">${x.n}</span><select onchange="${H}.typ(${bi},${j},this.value)"><option value="R"${x.t === "R" ? " selected" : ""}>Widerstand</option><option value="L"${x.t === "L" ? " selected" : ""}>Glühlampe</option></select>`;
        if (x.t === "R") h += `<input type="range" min="10" max="500" step="10" value="${x.r}" oninput="${H}.bl[${bi}][${j}].r=+this.value;this.nextElementSibling.textContent=this.value+' Ω';${H}.update()"><span>${x.r} Ω</span>`;
        else h += `<select onchange="${H}.bl[${bi}][${j}].un=+this.value;${H}.update()"><option value="6"${x.un === 6 ? " selected" : ""}>6 V</option><option value="12"${x.un === 12 ? " selected" : ""}>12 V</option></select><input type="range" min="0.5" max="10" step="0.5" value="${x.pn}" oninput="${H}.bl[${bi}][${j}].pn=+this.value;this.nextElementSibling.textContent=this.value.replace('.',',')+' W';${H}.update()"><span>${komma(x.pn, 1)} W</span>`;
        h += `<button class="btn mini" onclick="${H}.del(${bi},${j})">🗑</button></div>`;
      });
      h += `<button class="btn mini" onclick="${H}.addP(${bi})">＋ parallel dazu</button></div>`;
    });
    $(id + "-ctl").innerHTML = h;
  };

  s.update = () => {
    names();
    const c = s.c = loese(s.bl, s.U, s.zu);
    s.draw(c);
    $(id + "-uv").textContent = s.U + " V";
    $(id + "-bsw").textContent = s.zu ? "Schalter öffnen" : "Schalter schließen";
    $(id + "-bpf").textContent = s.pf ? "Pfeile ausblenden" : "Pfeile einblenden";
    $(id + "-bel").textContent = s.el ? "Elektronen ausblenden" : "Elektronen einblenden";
    let t = "", gebr = false;
    s.bl.forEach(b => b.forEach(x => {
      gebr = gebr || x.broken;
      const info = x.t === "L" ? (x.broken ? "💥 durchgebrannt" : komma(100 * x.p / x.pn, 0) + " % hell, ≈ " + Math.round(lampT(x, x.u) / 10) * 10 + " K") : "–";
      t += `<tr><td>${x.n}</td><td>${fr(x.t === "L" ? lampR(x, x.u) : x.r)}</td><td>${komma(x.u, 2)} V</td><td>${fi(x.i)}</td><td>${fp(x.p)}</td><td>${info}</td></tr>`;
    }));
    $(id + "-tb").innerHTML = t;
    $(id + "-t1").textContent = "R_ges = " + fr(c.rg);
    $(id + "-t2").textContent = "I_ges = " + fi(c.I);
    $(id + "-t3").textContent = "P_ges = " + fp(s.U * c.I);
    const m = $(id + "-msg");
    if (gebr) { m.className = "info-box danger"; m.style.display = "block"; m.textContent = "💥 Eine Glühlampe ist durchgebrannt: Sie hatte mehr als das 1,5-fache ihrer Nennspannung. Mit „Lampen ersetzen“ setzt du neue ein."; }
    else if (!s.zu) { m.className = "info-box warning"; m.style.display = "block"; m.textContent = "Der Schalter ist offen – der Stromkreis ist nicht geschlossen, es fließt kein Strom."; }
    else m.style.display = "none";
    if (o.onUpdate) o.onUpdate(s, c);
  };

  s.load = (bl, U) => { s.bl = JSON.parse(JSON.stringify(bl)); if (U) { s.U = U; $(id + "-us").value = U; } s.zu = true; s.ctl(); s.update(); };
  s.preset = i => s.load(o.presets[i].bl, o.presets[i].U);
  s.ersetze = () => { s.bl.forEach(b => b.forEach(x => delete x.broken)); s.update(); };
  s.addS = () => { if (s.bl.length < 5) { s.bl.push([R(100)]); s.ctl(); s.update(); } };
  s.addP = b => { if (s.bl[b].length < 4) { s.bl[b].push(R(100)); s.ctl(); s.update(); } };
  s.del = (b, j) => { if (total() < 2) return; s.bl[b].splice(j, 1); if (!s.bl[b].length) s.bl.splice(b, 1); s.ctl(); s.update(); };
  s.typ = (b, j, t) => { s.bl[b][j] = t === "R" ? R(100) : L(); s.ctl(); s.update(); };
  s.count = total;
  s.ctl(); s.update();
  return s;
}

/* ---------- Übungen mit Zufallszahlen ----------
   gen() liefert [{q, ans, ex, u?, bl?, U?}]  (ans = Zahl, 2 % Toleranz) */
function Uebungen(id, gen, simId) {
  const root = $(id); let tasks = [];
  const neu = () => {
    tasks = gen();
    root.innerHTML = tasks.map((t, i) => `<div class="ex blk"><p style="font-size:19px;margin:6px 0">${i + 1}) ${t.q}</p>
      <input class="number-input" id="${id}-a${i}" type="text" inputmode="decimal"> ${t.u || ""}
      <button class="btn mini" onclick="UE['${id}'].chk(${i})">Prüfen</button>
      ${simId && t.bl ? `<button class="btn mini" onclick="UE['${id}'].sim(${i})">In Simulation laden</button>` : ""}
      <div class="info-box" id="${id}-f${i}" style="display:none"></div></div>`).join("") +
      `<div style="text-align:center"><button class="btn mini" onclick="UE['${id}'].neu()">🎲 Neue Zahlen</button></div>`;
  };
  UE[id] = {
    neu,
    chk(i) {
      const v = parseFloat($(`${id}-a${i}`).value.replace(",", ".")), f = $(`${id}-f${i}`), t = tasks[i];
      f.style.display = "block";
      if (isNaN(v)) { f.className = "info-box warning"; f.textContent = "Gib eine Zahl ein."; return; }
      const ok = Math.abs(v - t.ans) <= Math.max(0.02 * Math.abs(t.ans), 0.06);
      f.className = "info-box " + (ok ? "success" : "danger");
      f.textContent = (ok ? "✅ Richtig! " : "❌ Nicht ganz. ") + t.ex + " → " + komma(t.ans, 1) + (t.u ? " " + t.u : "");
    },
    sim(i) { SIMS[simId].load(tasks[i].bl, tasks[i].U); $(simId + "-svg").scrollIntoView({ behavior: "smooth", block: "center" }); }
  };
  neu();
}
