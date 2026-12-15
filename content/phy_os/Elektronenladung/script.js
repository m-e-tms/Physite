const $ = s => document.querySelector(s);

// Navigation
document.querySelectorAll('[data-go]').forEach(e => e.addEventListener('click', () => {
  const t = document.getElementById(e.dataset.go);
  if (t) t.scrollIntoView({ behavior: 'smooth' });
}));

// ---------- Elektroskop ----------
let R = 0, Qn = 0, G = false;
const signs = q => (q > 0 ? '+' : '−').repeat(Math.round(Math.abs(q) * 3));

function updES() {
  const p = $('#es-p').value / 100;
  const ind = 0.8 * R * p;                 // Influenzladung (Zeigerseite +, Kugelseite −, für R>0)
  if (G) Qn = -ind;                        // geerdet: Zeigerseite neutral
  const ball = G ? -ind : Qn / 2 - ind;
  const ptr = G ? 0 : Qn / 2 + ind;
  const ang = Math.min(75, 55 * Math.abs(ptr));
  const rad = ang * Math.PI / 180;
  const ptrEl = $('#es-ptr');
  ptrEl.setAttribute('x2', 200 + 50 * Math.sin(rad));
  ptrEl.setAttribute('y2', 262 + 50 * Math.cos(rad));
  $('#es-tb').textContent = signs(ball);
  $('#es-tp').textContent = signs(ptr);
  const tx = 232 + (1 - p) * 140, ty = 58 - (1 - p) * 45;
  $('#es-rod').setAttribute('transform', `translate(${tx},${ty})`);
  $('#es-rodl').setAttribute('stroke', R > 0 ? '#cc3344' : R < 0 ? '#3366cc' : '#888');
  $('#es-rt').textContent = R > 0 ? '+ + +' : R < 0 ? '− − −' : '';
  $('#es-info').textContent = `Zeigerausschlag: ${ang.toFixed(0)}° · Erdung: ${G ? 'ja' : 'nein'}`;
}

document.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => {
  R = +b.dataset.r;
  document.querySelectorAll('[data-r]').forEach(x => x.classList.toggle('on', x === b));
  updES();
}));
$('#es-p').addEventListener('input', updES);
$('#es-touch').addEventListener('click', () => {
  if (R === 0) { $('#es-info').textContent = 'Wähle zuerst einen geladenen Stab.'; return; }
  if ($('#es-p').value < 95) { $('#es-info').textContent = 'Führe den Stab bis zur Berührung heran (Regler ganz rechts).'; return; }
  Qn = Math.max(-2, Math.min(2, Qn + 0.8 * R));
  updES();
});
$('#es-gnd').addEventListener('click', () => {
  G = !G;
  $('#es-gnd').classList.toggle('on', G);
  $('#es-gnd').textContent = G ? 'Erdung lösen' : 'Mit Finger erden';
  updES();
});
$('#es-reset').addEventListener('click', () => { Qn = 0; G = false; $('#es-gnd').classList.remove('on'); $('#es-gnd').textContent = 'Mit Finger erden'; updES(); });
updES();

// ---------- Coulomb ----------
function updC() {
  const q1 = +$('#q1').value, q2 = +$('#q2').value, r = +$('#cr').value;
  $('#v1').textContent = q1; $('#v2').textContent = q2; $('#vr').textContent = r;
  const F = 8.988e9 * Math.abs(q1 * q2) * 1e-18 / Math.pow(r / 100, 2) * 1e6; // in µN
  const d = 30 + r * 9, x1 = 200 - d / 2, x2 = 200 + d / 2;
  const col = q => q > 0 ? '#cc3344' : q < 0 ? '#3366cc' : '#777';
  [['c1', x1, q1], ['c2', x2, q2]].forEach(([id, x, q]) => {
    $('#' + id).setAttribute('cx', x); $('#' + id).setAttribute('cy', 75); $('#' + id).setAttribute('fill', col(q));
    const t = $('#t' + id[1]); t.setAttribute('x', x); t.textContent = q > 0 ? '+' : q < 0 ? '−' : '0';
  });
  const len = F > 0 ? Math.min(60, 12 + 14 * Math.log10(1 + F)) : 0;
  const rep = q1 * q2 > 0;                       // Abstoßung: Pfeile nach außen, Anziehung: nach innen
  const a1 = $('#a1'), a2 = $('#a2');
  a1.setAttribute('x1', x1 + (rep ? -22 : 22)); a1.setAttribute('x2', x1 + (rep ? -22 - len : 22 + len));
  a2.setAttribute('x1', x2 + (rep ? 22 : -22)); a2.setAttribute('x2', x2 + (rep ? 22 + len : -22 - len));
  [a1, a2].forEach(a => { a.setAttribute('y1', 75); a.setAttribute('y2', 75); a.style.display = len ? '' : 'none'; });
  const art = q1 * q2 === 0 ? 'keine Kraft (eine Ladung ist null)' : rep ? 'Abstoßung (gleichnamig)' : 'Anziehung (ungleichnamig)';
  $('#cinfo').textContent = `F = ${F < 10 ? F.toFixed(2) : F.toFixed(0)} µN · ${art}`;
}
['q1', 'q2', 'cr'].forEach(i => $('#' + i).addEventListener('input', updC));
updC();

// ---------- Quiz ----------
const Q = [
  ['Warum schlägt der Zeiger eines Elektroskops aus?', ['Gleichnamige Ladungen stoßen sich ab', 'Ungleichnamige Ladungen ziehen sich an', 'Der Zeiger wird magnetisch', 'Die Luft wird erwärmt'], 0],
  ['Was kann ein einfaches Elektroskop allein NICHT zeigen?', ['Ob ein Körper geladen ist', 'Wie stark er geladen ist', 'Das Vorzeichen der Ladung', 'Ob Ladung vorhanden ist'], 2],
  ['Ein Körper hat 3 Elektronen zu viel. Wie groß ist seine Ladung?', ['+4,8 · 10⁻¹⁹ C', '−4,8 · 10⁻¹⁹ C', '−1,6 · 10⁻¹⁹ C', '0 C'], 1],
  ['Eine Metallkugel wird mit einem positiven Stab (ohne Berührung) genähert, kurz geerdet, dann werden Erdung und Stab entfernt. Die Kugel ist …', ['negativ geladen', 'positiv geladen', 'neutral', 'zerstört'], 0],
  ['Der Abstand zweier Ladungen wird verdoppelt. Die Coulomb-Kraft wird …', ['halb so groß', 'doppelt so groß', 'ein Viertel so groß', 'viermal so groß'], 2]
];
$('#qbox').innerHTML = Q.map((q, i) => `<div class="q"><b>${i + 1}. ${q[0]}</b>${q[1].map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('')}<span id="f${i}"></span></div>`).join('');
$('#qcheck').addEventListener('click', () => {
  let s = 0;
  Q.forEach((q, i) => {
    const c = document.querySelector(`input[name=q${i}]:checked`), f = $('#f' + i);
    const ok = c && +c.value === q[2];
    if (ok) s++;
    f.className = ok ? 'ok' : 'bad';
    f.textContent = ok ? 'Richtig.' : 'Falsch. Richtig: ' + q[1][q[2]];
  });
  $('#qres').textContent = `${s} von ${Q.length} Punkten`;
});