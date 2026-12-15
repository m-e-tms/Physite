/* =========================================================
   photoeffekt-common.js
   Gemeinsam genutzt von allen Seiten:
   1. Navigationsleiste am Fuß der Seite (wird hier zentral gebaut)
   2. Physikalische Konstanten und Hilfsfunktionen
   Neue Seite hinzufügen? -> Eintrag in PHOTO_SEITEN ergänzen.
   ========================================================= */

const PHOTO_SEITEN = [
  { file: "schritt-1-geschichte.html",        label: "1 · Geschichte" },
  { file: "schritt-2-hallwachs.html",         label: "2 · Hallwachs" },
  { file: "schritt-3-raetsel.html",           label: "3 · Rätsel" },
  { file: "schritt-4-einstein.html",          label: "4 · Einstein" },
  { file: "schritt-5-rechner.html",           label: "5 · λ ↔ f" },
  { file: "schritt-6-fotozelle.html",         label: "6 · Fotozelle" },
  { file: "schritt-7-gegenfeld.html",         label: "7 · Gegenfeld" },
  { file: "schritt-8-grenzwellenlaenge.html", label: "8 · Grenzwelle" },
  { file: "schritt-9-quiz.html",             label: "9 · Quiz" }
];

function baueNavigation() {
  const aktuell = parseInt(document.body.dataset.step || "0", 10) - 1; // Seite 1 = Index 0
  const nav = document.createElement("nav");
  nav.id = "main-nav";
  PHOTO_SEITEN.forEach((seite, i) => {
    const a = document.createElement("a");
    a.className = "element" + (i === 0 ? " no-border" : "") + (i === aktuell ? " active-step" : "");
    a.href = seite.file;
    a.textContent = seite.label;
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
}
baueNavigation();

/* ---------- Physik ---------- */
const C_LIGHT = 2.998e8;      // m/s
const HC_EV_NM = 1239.84;     // eV * nm (h*c umgerechnet)
const H_EV_S = 4.136e-15;     // eV * s

function freqFromLambda(nm) {            // Hz
  return C_LIGHT / (nm * 1e-9);
}
function photonEnergyEV(nm) {            // eV
  return HC_EV_NM / nm;
}
function fmtFreq(nm) {
  return (freqFromLambda(nm) / 1e14).toFixed(2) + " × 10¹⁴ Hz";
}
function fmtEnergy(ev) {
  return ev.toFixed(2) + " eV";
}
function wavelengthColor(nm) {
  if (nm < 400) return "#7c3aed";
  if (nm < 450) return "#4d5aff";
  if (nm < 490) return "#00c8ff";
  if (nm < 560) return "#22c55e";
  if (nm < 590) return "#fde047";
  if (nm < 635) return "#fb923c";
  if (nm <= 750) return "#ef4444";
  return "#888888";
}
function wavelengthBand(nm) {
  if (nm < 400) return { label: "UV", cls: "badge-uv" };
  if (nm <= 750) return { label: "sichtbar", cls: "" };
  return { label: "Infrarot", cls: "badge-ir" };
}

/* Fotozelle mit Alkalimetall-Kathode (Schritte 6 und 7) */
const WA_FOTOZELLE = 2.1; // eV
const LAMBDA0_FOTOZELLE = HC_EV_NM / WA_FOTOZELLE;

function fotozelleCurrent(lambda) {
  if (lambda > LAMBDA0_FOTOZELLE) return 0;
  return 0.02747 * lambda; // kalibriert: 546 nm -> 15 nA
}
