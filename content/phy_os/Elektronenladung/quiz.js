/* quiz.js – Quiz zu „Nachweis elektrischer Ladungen“
   Rendert in <div id="quiz-app">. Fragen stehen in QUESTIONS und lassen sich
   leicht ändern: answer ist der Index der richtigen Option (0 = erste). */
(() => {
  'use strict';

  const QUESTIONS = [
    {
      q: 'Ein Körper hat einen Elektronenüberschuss. Wie ist er geladen?',
      options: ['negativ', 'positiv', 'neutral', 'Das hängt vom Material ab.'],
      answer: 0,
      explain: 'Elektronen tragen negative Ladung. Überschuss heißt negativ geladen, Mangel heißt positiv geladen. Neutral ist ein Körper nur bei gleich vielen positiven und negativen Ladungen.'
    },
    {
      q: 'Ein Glasstab wird an Seide gerieben und ist danach positiv geladen. Was ist passiert?',
      options: [
        'Elektronen sind vom Glas zur Seide übergegangen.',
        'Protonen sind von der Seide zum Glas übergegangen.',
        'Das Glas hat neue positive Ladung erzeugt.',
        'Elektronen sind von der Seide zum Glas übergegangen.'
      ],
      answer: 0,
      explain: 'Bei Reibung gehen nur Elektronen über, Protonen bleiben in den Atomkernen. Ladung wird nie erzeugt, sondern nur getrennt (Ladungserhaltung). Das Glas verliert Elektronen und wird positiv.'
    },
    {
      q: 'Was zeigt der Zeigerausschlag eines Elektroskops?',
      options: [
        'Ob und wie stark ein Körper geladen ist, aber nicht das Vorzeichen.',
        'Das Vorzeichen der Ladung, aber nicht die Stärke.',
        'Genau die Anzahl der Elementarladungen.',
        'Nur, ob der Körper ein Leiter ist.'
      ],
      answer: 0,
      explain: 'Gleichnamige Ladungen stoßen sich ab, deshalb schlägt der Zeiger aus. Die Richtung des Ausschlags ist bei beiden Vorzeichen gleich. Das Vorzeichen bestimmt man mit Zusatzversuchen.'
    },
    {
      q: 'Ein Elektroskop ist positiv geladen. Du näherst einen ebenfalls positiv geladenen Stab, ohne es zu berühren. Was passiert mit dem Ausschlag?',
      options: ['Er wird größer.', 'Er wird kleiner.', 'Er bleibt gleich.', 'Der Zeiger fällt sofort auf null.'],
      answer: 0,
      explain: 'Der positive Stab zieht Elektronen zur Kugel hin. Dadurch fehlen am Zeiger noch mehr Elektronen, er ist stärker positiv und schlägt weiter aus. Ein ungleichnamiger (negativer) Stab würde den Ausschlag verkleinern.'
    },
    {
      q: 'Du näherst einen positiven Stab einem ungeladenen Elektroskop, erdest es, löst die Erdung und entfernst dann den Stab. Wie ist das Elektroskop geladen?',
      options: [
        'negativ',
        'positiv',
        'neutral, weil der Stab nie berührt wurde',
        'Das lässt sich nicht vorhersagen.'
      ],
      answer: 0,
      explain: 'Das ist Influenz: Während der Stab nahe ist und die Erdung besteht, fließen Elektronen aus der Erde nach. Nach dem Lösen der Erdung bleibt der Elektronenüberschuss, auch wenn der Stab weg ist. Die Ladung ist dem Stab entgegengesetzt.'
    },
    {
      q: 'Der Abstand zwischen zwei geladenen Kugeln wird verdoppelt. Was passiert mit der Kraft zwischen ihnen?',
      options: ['Sie sinkt auf ein Viertel.', 'Sie sinkt auf die Hälfte.', 'Sie verdoppelt sich.', 'Sie bleibt gleich.'],
      answer: 0,
      explain: 'Im Coulomb\'schen Gesetz steht der Abstand quadratisch im Nenner: F ~ 1/r². Doppelter Abstand bedeutet 1/2² = 1/4 der Kraft.'
    },
    {
      q: 'Ein Körper trägt die Ladung 3,2 · 10⁻¹⁹ C. Wie vielen Elementarladungen entspricht das ungefähr?',
      options: ['2', '1', '20', '3,2'],
      answer: 0,
      explain: 'Aus Q = N · e folgt N = Q / e = 3,2 · 10⁻¹⁹ C / 1,6 · 10⁻¹⁹ C = 2. Freie Ladungen sind immer ganzzahlige Vielfache der Elementarladung.'
    },
    {
      q: 'Warum zieht ein geriebener Kunststoffstab ungeladene Papierschnitzel an?',
      options: [
        'Im Papier verschieben sich gebundene Ladungen (Polarisation), die nähere ungleichnamige Seite wird stärker angezogen.',
        'Das Papier ist eigentlich negativ geladen.',
        'Der Stab überträgt sofort Ladung auf das Papier.',
        'Papier ist ein Leiter, seine Elektronen fließen zum Stab.'
      ],
      answer: 0,
      explain: 'Papier ist ein Isolator. Seine Ladungen bleiben gebunden, werden aber etwas verschoben, und es entstehen kleine Dipole. Die nahe Seite hat die ungleichnamige Ladung und wird stärker angezogen, als die ferne Seite abgestoßen wird.'
    }
  ];

  const root = document.getElementById('quiz-app');
  if (!root) return;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  const shuffle = (arr) => {
    const r = arr.slice();
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };

  let items, idx, score, results, wrongSources;

  function start(source) {
    items = shuffle(source).map((src) => ({
      src,
      opts: shuffle(src.options.map((text, i) => ({ text, correct: i === src.answer })))
    }));
    idx = 0;
    score = 0;
    results = [];
    wrongSources = [];
    render();
  }

  function render() {
    root.replaceChildren();
    if (idx >= items.length) return renderResult();

    const item = items[idx];
    const isLast = idx === items.length - 1;
    const wrap = el('div', 'quiz-q');

    const prog = el('div', 'quiz-progress');
    prog.setAttribute('role', 'img');
    prog.setAttribute('aria-label', `Frage ${idx + 1} von ${items.length}`);
    const steps = items.map((_, i) => {
      const s = el('span', 'quiz-step');
      if (results[i] === true) s.classList.add('is-right');
      else if (results[i] === false) s.classList.add('is-wrong');
      else if (i === idx) s.classList.add('is-current');
      prog.append(s);
      return s;
    });

    const count = el('p', 'quiz-count', `Frage ${idx + 1} von ${items.length}`);
    const question = el('p', 'quiz-question', item.src.q);
    question.tabIndex = -1;

    const list = el('div', 'quiz-options');
    list.setAttribute('role', 'group');
    list.setAttribute('aria-label', 'Antwortmöglichkeiten');

    const feedback = el('div', 'quiz-feedback');
    feedback.hidden = true;
    feedback.setAttribute('role', 'status');

    const actions = el('div', 'quiz-actions');
    const next = el('button', 'quiz-btn', isLast ? 'Ergebnis anzeigen' : 'Nächste Frage');
    next.type = 'button';
    next.hidden = true;
    next.addEventListener('click', () => { idx++; render(); });
    actions.append(next);

    let answered = false;
    const buttons = item.opts.map((opt) => {
      const b = el('button', 'quiz-opt');
      b.type = 'button';
      const mark = el('span', 'quiz-mark');
      mark.setAttribute('aria-hidden', 'true');
      b.append(mark, el('span', 'quiz-opt-text', opt.text));
      b.addEventListener('click', () => choose(b, opt));
      list.append(b);
      return { b, opt, mark };
    });

    function choose(btn, opt) {
      if (answered) return;
      answered = true;

      const right = opt.correct;
      results[idx] = right;
      if (right) score++; else wrongSources.push(item.src);

      list.classList.add('is-locked');
      buttons.forEach(({ b, opt: o, mark }) => {
        b.setAttribute('aria-disabled', 'true');
        if (o.correct) {
          b.classList.add('is-correct');
          mark.textContent = '✓';
          b.append(el('span', 'sr-only', ' (richtig)'));
        } else if (b === btn) {
          b.classList.add('is-wrong');
          mark.textContent = '✗';
          b.append(el('span', 'sr-only', ' (deine Antwort, falsch)'));
        } else {
          b.classList.add('is-dim');
        }
      });

      steps[idx].classList.remove('is-current');
      steps[idx].classList.add(right ? 'is-right' : 'is-wrong');

      feedback.classList.add(right ? 'is-right' : 'is-wrong');
      feedback.append(el('strong', null, right ? 'Richtig. ' : 'Nicht ganz. '), document.createTextNode(item.src.explain));
      feedback.hidden = false;
      next.hidden = false;
      next.focus();
    }

    wrap.append(prog, count, question, list, feedback, actions);
    root.append(wrap);
    question.focus({ preventScroll: true });
  }

  function renderResult() {
    const total = items.length;
    const wrap = el('div', 'quiz-result');

    let msg;
    if (score === total) msg = 'Alles richtig. Du kannst Ladungen nachweisen und ihre Wirkung erklären.';
    else if (score >= total * 0.75) msg = 'Stark. Nur ein paar Kleinigkeiten fehlen noch.';
    else if (score >= total / 2) msg = 'Solide Basis. Schau dir die Erklärungen unten an und versuche es noch einmal.';
    else msg = 'Lies die Abschnitte oben noch einmal durch und probiere die Simulationen aus. Dann klappt es beim nächsten Versuch besser.';

    const scoreEl = el('p', 'quiz-score', `${score} von ${total} richtig`);
    scoreEl.tabIndex = -1;
    wrap.append(scoreEl, el('p', 'quiz-msg', msg));

    if (wrongSources.length) {
      wrap.append(el('p', 'quiz-review-title', 'Das solltest du dir noch einmal ansehen:'));
      const ul = el('ul', 'quiz-review');
      wrongSources.forEach((src) => {
        const li = el('li');
        li.append(
          el('b', null, src.q),
          document.createTextNode(`Richtig: ${src.options[src.answer]}. ${src.explain}`)
        );
        ul.append(li);
      });
      wrap.append(ul);
    }

    const actions = el('div', 'quiz-actions');
    const again = el('button', 'quiz-btn', 'Alle Fragen noch einmal');
    again.type = 'button';
    again.addEventListener('click', () => start(QUESTIONS));
    actions.append(again);

    if (wrongSources.length) {
      const retry = el('button', 'quiz-btn is-ghost',
        wrongSources.length === 1 ? 'Die falsche Frage wiederholen' : 'Nur die falschen Fragen wiederholen');
      retry.type = 'button';
      const toRetry = wrongSources.slice();
      retry.addEventListener('click', () => start(toRetry));
      actions.append(retry);
    }

    wrap.append(actions);
    root.append(wrap);
    scoreEl.focus({ preventScroll: true });
  }

  start(QUESTIONS);
})();