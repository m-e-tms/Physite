/* =========================================================
   impuls-common.js
   Gemeinsam für alle Impuls-Seiten:
   Navigationsleiste am Fuß der Seite, Hilfsfunktionen, Stoß-Simulation
   ========================================================= */

const IMPULS_SEITEN = [
  { file: "index.html",                label: "1 · Grundlagen" },
  { file: "impuls-2-unelastisch.html", label: "2 · Unelastischer Stoß" },
  { file: "impuls-3-elastisch.html",   label: "3 · Elastischer Stoß" },
  { file: "impuls-4-quiz.html",        label: "4 · Quiz" }
];

function baueNavigation() {
  const aktuell = parseInt(document.body.dataset.step || "1", 10) - 1;
  const nav = document.createElement("nav");
  nav.id = "main-nav";
  IMPULS_SEITEN.forEach((seite, i) => {
    const a = document.createElement("a");
    a.className = "element" + (i === 0 ? " no-border" : "") + (i === aktuell ? " active-step" : "");
    a.href = seite.file;
    a.textContent = seite.label;
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
  const setzeNavHoehe = () => document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + "px");
  setzeNavHoehe();
  window.addEventListener("resize", setzeNavHoehe);
}
baueNavigation();

/* ---------- Hilfsfunktionen ---------- */
const SVG_NS = "http://www.w3.org/2000/svg";

/* Zahl mit Komma und echtem Minuszeichen; vermeidet "−0,0" */
function zahl(x, dec) {
  const wert = Math.abs(x) < Math.pow(10, -dec) / 2 ? 0 : x;
  return wert.toFixed(dec).replace(".", ",").replace("-", "−");
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/* =========================================================
   Stoß-Simulation (eindimensional, zwei Wagen)
   art = "unelastisch" | "elastisch"
   Erwartet auf der Seite ein <div id="sim"></div>
   ========================================================= */
function baueSimulation(art) {
  const unel = art === "unelastisch";

  const PRESETS = unel ? [
    { name: "Ziel ruht",                 m1: 2, v1: 3, m2: 2, v2: 0 },
    { name: "Schwer trifft leicht",      m1: 6, v1: 3, m2: 1, v2: 0 },
    { name: "Frontal, gleich schwer",    m1: 2, v1: 2, m2: 2, v2: -2 },
    { name: "Frontal, ungleich schwer",  m1: 4, v1: 2, m2: 1, v2: -2 }
  ] : [
    { name: "Gleiche Massen, Ziel ruht", m1: 2, v1: 3, m2: 2, v2: 0 },
    { name: "Schwer trifft leicht",      m1: 6, v1: 3, m2: 1, v2: 0 },
    { name: "Leicht trifft schwer",      m1: 1, v1: 3, m2: 6, v2: 0 },
    { name: "Frontal",                   m1: 3, v1: 2, m2: 1, v2: -2 }
  ];

  const TC = 0.8;                 // Zeit bis zum Stoß (Simulationssekunden)
  const ZEITLUPE = 0.6;           // Simulationssekunden pro echter Sekunde
  const px = m => 34 + 6 * m;     // Wagenbreite in Pixeln
  const X = m => 60 + m * 52;     // Meter -> Pixel (Bahn: 0 bis 10 m)

  document.getElementById("sim").innerHTML = `
    <div class="sim-presets" id="sim-presets"></div>
    <div class="sim-svg-container">
      <svg id="sim-svg" class="stoss-svg" viewBox="0 0 640 230" xmlns="${SVG_NS}">
        <rect x="40" y="178" width="560" height="6" rx="3" fill="#666"/>
        <g id="sim-w1"></g>
        <g id="sim-w2"></g>
      </svg>
    </div>
    <div class="slider-row">
      <label for="s-m1">Masse m₁: <span class="value-readout" id="s-m1-val"></span></label>
      <input type="range" id="s-m1" min="1" max="8" step="0.5" value="2">
    </div>
    <div class="slider-row">
      <label for="s-v1">Geschwindigkeit v₁: <span class="value-readout" id="s-v1-val"></span></label>
      <input type="range" id="s-v1" min="-4" max="4" step="0.5" value="3">
    </div>
    <div class="slider-row">
      <label for="s-m2">Masse m₂: <span class="value-readout" id="s-m2-val"></span></label>
      <input type="range" id="s-m2" min="1" max="8" step="0.5" value="2">
    </div>
    <div class="slider-row">
      <label for="s-v2">Geschwindigkeit v₂: <span class="value-readout" id="s-v2-val"></span></label>
      <input type="range" id="s-v2" min="-4" max="4" step="0.5" value="0">
    </div>
    <div style="text-align:center;">
      <button class="btn" id="sim-start">▶ Stoß starten</button>
      <button class="btn" id="sim-reset">Zurücksetzen</button>
    </div>
    <div class="info-box" id="sim-info"></div>
    <div class="results" id="sim-results"></div>
  `;

  /* Wagen im SVG aufbauen */
  const wagen = [1, 2].map(n => {
    const g = document.getElementById("sim-w" + n);
    const mk = (tag, attrs) => {
      const e = document.createElementNS(SVG_NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      g.appendChild(e);
      return e;
    };
    const farbe = n === 1 ? "#60a5fa" : "#f87171";
    return {
      g: g,
      body: mk("rect",   { y: 122, height: 44, rx: 6, fill: farbe, stroke: "#ffffff", "stroke-width": 2 }),
      r1:   mk("circle", { cy: 171, r: 7, fill: "#222233", stroke: "#cccccc", "stroke-width": 2 }),
      r2:   mk("circle", { cy: 171, r: 7, fill: "#222233", stroke: "#cccccc", "stroke-width": 2 }),
      tm:   mk("text",   { y: 84,  fill: farbe,     "font-size": 16, "font-weight": "bold", "font-family": "Arial" }),
      tv:   mk("text",   { y: 104, fill: "#ffffff", "font-size": 16, "font-family": "Arial" })
    };
  });

  let st = null, letzte = 0, anim = null;
  const $ = id => document.getElementById(id);
  const wert = id => parseFloat($(id).value);

  /* ---------- Voreinstellungen ---------- */
  const pr = $("sim-presets");
  PRESETS.forEach(p => {
    const b = el("button", "btn", p.name);
    b.addEventListener("click", () => {
      $("s-m1").value = p.m1; $("s-v1").value = p.v1;
      $("s-m2").value = p.m2; $("s-v2").value = p.v2;
      simReset();
    });
    pr.appendChild(b);
  });

  ["s-m1", "s-v1", "s-m2", "s-v2"].forEach(id => $(id).addEventListener("input", simReset));
  $("sim-start").addEventListener("click", simStart);
  $("sim-reset").addEventListener("click", simReset);

  function stopAnim() {
    if (anim) cancelAnimationFrame(anim);
    anim = null;
  }

  function simReset() {
    stopAnim();
    const m1 = wert("s-m1"), v1 = wert("s-v1"), m2 = wert("s-m2"), v2 = wert("s-v2");
    const w1 = px(m1) / 52, w2 = px(m2) / 52;
    const moeglich = v1 > v2;
    let x1, x2;
    if (moeglich) {                       // Kontakt nach TC Sekunden bei x = 5 m
      x1 = 5 - w1 / 2 - v1 * TC;
      x2 = 5 + w2 / 2 - v2 * TC;
    } else {
      x1 = 2.5; x2 = 7.5;
    }
    st = { m1, m2, v1, v2, w1, w2, x1, x2, u1: v1, u2: v2, gestossen: false, laeuft: false, nach: 0, moeglich };

    $("s-m1-val").textContent = zahl(m1, 1) + " kg";
    $("s-m2-val").textContent = zahl(m2, 1) + " kg";
    $("s-v1-val").textContent = zahl(v1, 1) + " m/s";
    $("s-v2-val").textContent = zahl(v2, 1) + " m/s";
    $("sim-start").disabled = !moeglich;

    zeigeInfo();
    zeigeErgebnis();
    render();
  }

  function simStart() {
    simReset();
    if (!st.moeglich) return;
    st.laeuft = true;
    letzte = 0;
    anim = requestAnimationFrame(frame);
  }

  function frame(ts) {
    if (!st.laeuft) return;
    if (!letzte) letzte = ts;
    const dt = Math.min(0.05, (ts - letzte) / 1000) * ZEITLUPE;
    letzte = ts;

    st.x1 += st.u1 * dt;
    st.x2 += st.u2 * dt;

    if (!st.gestossen && st.x1 + st.w1 / 2 >= st.x2 - st.w2 / 2) {
      stoss();
    } else if (st.gestossen) {
      st.nach += dt;
      const draussen = st.x1 - st.w1 / 2 < -0.3 || st.x2 - st.w2 / 2 < -0.3 ||
                       st.x1 + st.w1 / 2 > 10.3 || st.x2 + st.w2 / 2 > 10.3;
      if (st.nach > 1.4 || draussen) st.laeuft = false;
    }
    render();
    if (st.laeuft) anim = requestAnimationFrame(frame);
  }

  function stoss() {
    const { m1, m2, v1, v2 } = st;
    const ueber = (st.x1 + st.w1 / 2) - (st.x2 - st.w2 / 2);   // Überlappung zurücksetzen
    st.x1 -= ueber / 2;
    st.x2 += ueber / 2;
    if (unel) {
      const v = (m1 * v1 + m2 * v2) / (m1 + m2);
      st.u1 = v; st.u2 = v;
    } else {
      st.u1 = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2);
      st.u2 = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2);
    }
    st.gestossen = true;
    zeigeInfo();
    zeigeErgebnis();
  }

  function render() {
    [[wagen[0], st.m1, st.x1, st.u1], [wagen[1], st.m2, st.x2, st.u2]].forEach(([w, m, x, u], i) => {
      const breite = px(m);
      w.g.setAttribute("transform", `translate(${X(x) - breite / 2},0)`);
      w.body.setAttribute("width", breite);
      w.r1.setAttribute("cx", breite * 0.22);
      w.r2.setAttribute("cx", breite * 0.78);
      const anker = i === 0 ? "end" : "start";          // Beschriftung nach außen, damit sie sich nie überlappt
      const tx = i === 0 ? breite : 0;
      [w.tm, w.tv].forEach(t => { t.setAttribute("x", tx); t.setAttribute("text-anchor", anker); });
      w.tm.textContent = "m" + (i === 0 ? "₁" : "₂") + " = " + zahl(m, 1) + " kg";
      const pfeil = u > 0.004 ? " →" : (u < -0.004 ? " ←" : "");
      w.tv.textContent = "v = " + zahl(u, 1) + " m/s" + pfeil;
    });
  }

  function energie() {
    return {
      vor: 0.5 * st.m1 * st.v1 * st.v1 + 0.5 * st.m2 * st.v2 * st.v2,
      nach: 0.5 * st.m1 * st.u1 * st.u1 + 0.5 * st.m2 * st.u2 * st.u2
    };
  }

  function zeigeInfo() {
    const info = $("sim-info");
    if (!st.moeglich) {
      info.className = "info-box warning";
      info.textContent = "⚠️ Kein Stoß möglich: Wagen 1 fährt von links und muss schneller sein als Wagen 2 (v₁ > v₂).";
    } else if (!st.gestossen) {
      info.className = "info-box";
      info.textContent = "Positive Geschwindigkeit bedeutet Bewegung nach rechts, negative nach links. Wähle Werte und starte den Stoß.";
    } else if (unel) {
      const e = energie();
      info.className = "info-box success";
      info.textContent = "✅ Der Gesamtimpuls ist nach dem Stoß so groß wie vorher. Die kinetische Energie hat um " +
        zahl(e.vor - e.nach, 2) + " J abgenommen: Sie steckt in Verformung, Wärme und Schall.";
    } else {
      info.className = "info-box success";
      info.textContent = "✅ Gesamtimpuls und kinetische Energie sind nach dem Stoß genauso groß wie vorher.";
    }
  }

  function zeigeErgebnis() {
    const { m1, m2, v1, v2 } = st;
    const p1 = m1 * v1, p2 = m2 * v2;
    const e = energie();

    let html = `<div class="group"><h4>Vorher</h4>
      <span>p₁ = m₁ · v₁ = ${zahl(p1, 2)} kg·m/s</span>
      <span>p₂ = m₂ · v₂ = ${zahl(p2, 2)} kg·m/s</span>
      <span class="total">p_ges = ${zahl(p1 + p2, 2)} kg·m/s</span>
      <span>E_kin = ${zahl(e.vor, 2)} J</span></div>`;

    if (!st.gestossen) {
      html += `<div class="group"><h4>Nachher</h4><span>Starte den Stoß, um die Werte nach dem Stoß zu sehen.</span></div>`;
    } else {
      const pn = m1 * st.u1 + m2 * st.u2;
      html += `<div class="group"><h4>Nachher</h4>`;
      if (unel) {
        const verlust = e.vor - e.nach;
        html += `<span>v′ = ${zahl(st.u1, 2)} m/s (beide gemeinsam)</span>`;
        html += `<span class="total positive">p_ges′ = ${zahl(pn, 2)} kg·m/s</span>`;
        html += `<span>E_kin′ = ${zahl(e.nach, 2)} J</span>`;
        html += `<span class="negative">ΔE = −${zahl(verlust, 2)} J (${zahl(e.vor > 0 ? verlust / e.vor * 100 : 0, 0)} % verloren)</span>`;
      } else {
        html += `<span>v₁′ = ${zahl(st.u1, 2)} m/s</span>`;
        html += `<span>v₂′ = ${zahl(st.u2, 2)} m/s</span>`;
        html += `<span class="total positive">p_ges′ = ${zahl(pn, 2)} kg·m/s</span>`;
        html += `<span class="positive">E_kin′ = ${zahl(e.nach, 2)} J</span>`;
      }
      html += `</div>`;
    }
    $("sim-results").innerHTML = html;
  }

  simReset();
}
