/* =========================================================
   halleffekt-common.js
   Gemeinsam für alle Hall-Effekt-Seiten:
   Navigationsleiste am Fuß der Seite, Konstanten, Hilfsfunktionen
   ========================================================= */

const HALL_SEITEN = [
  { file: "halleffekt-1-geschichte.html", label: "1 · Geschichte" },
  { file: "halleffekt-2-phaenomen.html",  label: "2 · Phänomen" },
  { file: "halleffekt-3-kraefte.html",    label: "3 · Kräfte" },
  { file: "halleffekt-4-formel.html",     label: "4 · Formel" },
  { file: "halleffekt-5-rechner.html",    label: "5 · Rechner" },
  { file: "halleffekt-6-messreihe.html",  label: "6 · Messreihe" },
  { file: "halleffekt-7-hallsonde.html",  label: "7 · Hallsonde" },
  { file: "halleffekt-8-durchfluss.html", label: "8 · Durchfluss" },
  { file: "halleffekt-9-quiz.html",       label: "9 · Quiz" }
];

function baueNavigation() {
  const aktuell = parseInt(document.body.dataset.step || "1", 10) - 1;
  const nav = document.createElement("nav");
  nav.id = "main-nav";
  HALL_SEITEN.forEach((seite, i) => {
    const a = document.createElement("a");
    a.className = "element" + (i === 0 ? " no-border" : "") + (i === aktuell ? " active-step" : "");
    a.href = seite.file;
    a.textContent = seite.label;
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
  // Höhe der Leiste merken, damit fixierte Bedienfelder knapp darüber sitzen
  const setzeNavHoehe = () => document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + "px");
  setzeNavHoehe();
  window.addEventListener("resize", setzeNavHoehe);
}
baueNavigation();

/* ---------- Konstanten & Formatierung ---------- */
const E_CHARGE = 1.602e-19; // C
const SVG_NS = "http://www.w3.org/2000/svg";

function komma(x, dec) { return x.toFixed(dec).replace(".", ","); }

function hochzahl(n) {
  const m = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  return String(n).split("").map(c => m[c] || c).join("");
}
function fmtSci(x, dec) {
  if (x === 0) return "0";
  const t = x.toExponential(dec).split("e");
  return t[0].replace(".", ",") + " · 10" + hochzahl(parseInt(t[1], 10));
}
function fmtSpannung(u) {
  const a = Math.abs(u);
  if (a === 0) return "0 V";
  let v, einheit;
  if (a < 1e-6)      { v = u * 1e9; einheit = "nV"; }
  else if (a < 1e-3) { v = u * 1e6; einheit = "µV"; }
  else if (a < 1)    { v = u * 1e3; einheit = "mV"; }
  else               { v = u;       einheit = "V"; }
  const dec = Math.abs(v) < 10 ? 2 : (Math.abs(v) < 100 ? 1 : 0);
  return komma(v, dec) + " " + einheit;
}
function fmtStrom(i) {
  return i < 1 ? komma(i * 1000, i * 1000 < 10 ? 1 : 0) + " mA" : komma(i, 1) + " A";
}

/* Hall-Konstanten R_H in 10^-11 m^3/C (Werte nach LEIFIphysik, Tab. "Ausgewählte HALL-Konstanten") */
const HALL_MATERIALIEN = [
  { name: "Aluminium",              rh: -3.5 },
  { name: "Bismut (Mittelwert)",    rh: -6.05e4 },
  { name: "Blei",                   rh: 0.9 },
  { name: "Cadmium",                rh: 5.0 },
  { name: "Gold",                   rh: -7.2 },
  { name: "Kupfer",                 rh: -5.3 },
  { name: "Palladium",              rh: -8.6 },
  { name: "Platin",                 rh: -2.0 },
  { name: "Silber",                 rh: -8.9 },
  { name: "Wolfram",                rh: 11.8 },
  { name: "Zink",                   rh: 6.4 },
  { name: "Zinn",                   rh: -0.3 },
  { name: "Halbleiter-Sonde (Beispielwert)", rh: 4.0e7 }
];

/* Einfaches Streudiagramm (SVG) mit optionaler Ursprungsgerade */
function zeichneStreu(svg, o) {
  const W = 640, H = 400, mL = 75, mR = 20, mT = 20, mB = 60;
  const pw = W - mL - mR, ph = H - mT - mB;
  const sx = x => mL + x / o.xMax * pw;
  const sy = y => mT + ph - y / o.yMax * ph;
  let s = "";
  for (let i = 0; i <= o.xTicks; i++) {
    const x = o.xMax * i / o.xTicks;
    s += `<line x1="${sx(x)}" y1="${mT}" x2="${sx(x)}" y2="${mT + ph}" stroke="#333"/>`;
    s += `<text x="${sx(x)}" y="${mT + ph + 20}" fill="#aaa" font-size="12" text-anchor="middle" font-family="Arial">${komma(x, o.xDec)}</text>`;
  }
  for (let i = 0; i <= o.yTicks; i++) {
    const y = o.yMax * i / o.yTicks;
    s += `<line x1="${mL}" y1="${sy(y)}" x2="${mL + pw}" y2="${sy(y)}" stroke="#333"/>`;
    s += `<text x="${mL - 8}" y="${sy(y) + 4}" fill="#aaa" font-size="12" text-anchor="end" font-family="Arial">${komma(y, o.yDec)}</text>`;
  }
  s += `<line x1="${mL}" y1="${mT}" x2="${mL}" y2="${mT + ph}" stroke="#888"/>`;
  s += `<line x1="${mL}" y1="${mT + ph}" x2="${mL + pw}" y2="${mT + ph}" stroke="#888"/>`;
  s += `<text x="${mL + pw / 2}" y="${H - 12}" fill="#ccc" font-size="14" text-anchor="middle" font-family="Arial">${o.xLabel}</text>`;
  s += `<text x="18" y="${mT + ph / 2}" fill="#ccc" font-size="14" text-anchor="middle" font-family="Arial" transform="rotate(-90 18 ${mT + ph / 2})">${o.yLabel}</text>`;
  if (o.slope !== undefined && o.slope > 0) {
    const xe = Math.min(o.xMax, o.yMax / o.slope);
    s += `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(xe)}" y2="${sy(o.slope * xe)}" stroke="#ff66ff" stroke-width="2"/>`;
  }
  if (o.extra) s += o.extra(sx, sy);
  (o.pts || []).forEach(p => {
    s += `<circle cx="${sx(p.x)}" cy="${sy(p.y !== undefined ? p.y : p.u)}" r="5" fill="#00c8ff" stroke="white" stroke-width="1"/>`;
  });
  svg.innerHTML = s;
}

/* Automatische Achsenskalierung: liefert ein "schönes" Maximum, Teilstrich-Anzahl und Nachkommastellen.
   maxWert = größter Datenwert, mindest = Skalenende, das auch ohne Daten angezeigt wird */
function schoeneSkala(maxWert, mindest) {
  const ziel = Math.max(maxWert * 1.08, mindest);        // etwas Luft über dem größten Punkt
  const exp = Math.floor(Math.log10(ziel));
  for (let k = exp - 3; k <= exp + 1; k++) {
    for (const m of [1, 2, 5]) {
      const schritt = m * Math.pow(10, k);
      const n = Math.ceil(ziel / schritt - 1e-9);
      if (n <= 8) {
        let dec = 0;
        while (dec < 5 && Math.abs(schritt * Math.pow(10, dec) - Math.round(schritt * Math.pow(10, dec))) > 1e-9) dec++;
        return { max: Number((schritt * n).toFixed(10)), ticks: n, dec: dec };
      }
    }
  }
  return { max: ziel, ticks: 5, dec: 1 };
}
