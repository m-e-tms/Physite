/* Stehende Welle: getriebene Saite mit leichter Dämpfung.
   Geschlossenes Ende: y(L) = 0, Lösung ~ sinh(μ(L−x)) / sinh(μL)
   Offenes Ende:      y'(L) = 0, Lösung ~ cosh(μ(L−x)) / cosh(μL)
   μ = α + i k,  k = ω/c. Hin- und Rücklauf sind die beiden Exponentialanteile. */
(function () {
    const canvas = document.getElementById('stehendeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const freqSlider = document.getElementById('freqSlider');
    const freqValue = document.getElementById('freqValue');
    const tempoSlider = document.getElementById('tempoSlider');
    const tempoValue = document.getElementById('tempoValue');
    const freqTicks = document.getElementById('freqTicks');
    const modeChips = document.getElementById('modeChips');
    const readout = document.getElementById('readout');
    const modeHint = document.getElementById('modeHint');
    const pauseBtn = document.getElementById('pauseBtn');
    const btnClosed = document.getElementById('modeClosed');
    const btnOpen = document.getElementById('modeOpen');
    const showInc = document.getElementById('showInc');
    const showRef = document.getElementById('showRef');
    const showSum = document.getElementById('showSum');

    const LW = 900;
    const LH = 500;
    const X0 = 112;
    const X1 = 788;
    const Y0 = 268;
    const PX = 23;
    const N = 440;

    const L = 1;
    const C = 2;
    const ALPHA = 0.155;
    const A0 = 1;
    const RES_GAIN = 3.05;

    let closed = true;
    let paused = false;
    let time = 0;
    let lastTs = 0;
    let field = null;

    function fmt(n, d) {
        return n.toFixed(d).replace('.', ',');
    }

    function cexp(re, im) {
        const m = Math.exp(re);
        return [m * Math.cos(im), m * Math.sin(im)];
    }

    function cmul(a, b) {
        return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
    }

    function cdiv(a, b) {
        const d = b[0] * b[0] + b[1] * b[1];
        return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
    }

    function cadd(a, b) {
        return [a[0] + b[0], a[1] + b[1]];
    }

    function cmag(a) {
        return Math.hypot(a[0], a[1]);
    }

    function csinh(re, im) {
        return [Math.sinh(re) * Math.cos(im), Math.cosh(re) * Math.sin(im)];
    }

    function ccosh(re, im) {
        return [Math.cosh(re) * Math.cos(im), Math.sinh(re) * Math.sin(im)];
    }

    function modes() {
        const list = [];
        for (let n = 1; n <= 4; n++) {
            const f = closed ? n * C / (2 * L) : (2 * n - 1) * C / (4 * L);
            list.push({ n: n, f: f });
        }
        return list;
    }

    function nearest(f) {
        let best = modes()[0];
        let dist = Infinity;
        modes().forEach(function (m) {
            const d = Math.abs(m.f - f);
            if (d < dist) {
                dist = d;
                best = m;
            }
        });
        return best;
    }

    function rebuild() {
        const f = parseFloat(freqSlider.value);
        const k = 2 * Math.PI * f / C;
        const denom = closed ? csinh(ALPHA * L, k * L) : ccosh(ALPHA * L, k * L);
        const twoDenom = cmul([2, 0], denom);

        const sumRe = new Float64Array(N);
        const sumIm = new Float64Array(N);
        const incRe = new Float64Array(N);
        const incIm = new Float64Array(N);
        const refRe = new Float64Array(N);
        const refIm = new Float64Array(N);
        const env = new Float64Array(N);
        let gain = 0;

        for (let i = 0; i < N; i++) {
            const x = L * i / (N - 1);
            const spatial = closed
                ? cdiv(csinh(ALPHA * (L - x), k * (L - x)), denom)
                : cdiv(ccosh(ALPHA * (L - x), k * (L - x)), denom);
            const right = cdiv(cmul(cexp(ALPHA * L, k * L), cexp(-ALPHA * x, -k * x)), twoDenom);
            let left = cdiv(cmul(cexp(-ALPHA * L, -k * L), cexp(ALPHA * x, k * x)), twoDenom);
            if (closed) left = cmul([-1, 0], left);

            sumRe[i] = spatial[0];
            sumIm[i] = spatial[1];
            incRe[i] = right[0];
            incIm[i] = right[1];
            refRe[i] = left[0];
            refIm[i] = left[1];
            env[i] = A0 * cmag(spatial);
            if (env[i] > gain) gain = env[i];
        }

        const near = nearest(f);
        const resonant = gain >= RES_GAIN;
        field = {
            f: f,
            gain: gain,
            resonant: resonant,
            mode: resonant ? near : null,
            near: near,
            sumRe: sumRe,
            sumIm: sumIm,
            incRe: incRe,
            incIm: incIm,
            refRe: refRe,
            refIm: refIm,
            env: env
        };

        freqValue.textContent = fmt(f, 2);
        freqValue.parentElement.classList.toggle('resonant', resonant);

        const lam = C / f;
        let text = 'f = ' + fmt(f, 2) + ' Hz · λ = ' + fmt(lam, 2) + ' m · Knotenabstand λ/2 = ' + fmt(lam / 2, 2) + ' m · ';
        text += resonant
            ? 'Resonanz · ' + near.n + '. Eigenschwingung'
            : 'keine Resonanz · nächste bei ' + fmt(near.f, 2) + ' Hz';
        readout.textContent = text;
        readout.classList.toggle('resonant', resonant);

        const ticks = freqTicks.querySelectorAll('.freq-tick');
        const chips = modeChips.querySelectorAll('.chip');
        ticks.forEach(function (el, i) {
            el.classList.toggle('is-on', Math.abs(modes()[i].f - f) < 0.08);
        });
        chips.forEach(function (el, i) {
            el.classList.toggle('active', Math.abs(modes()[i].f - f) < 0.045);
        });
    }

    function renderModes() {
        const list = modes();
        const min = parseFloat(freqSlider.min);
        const max = parseFloat(freqSlider.max);
        freqTicks.innerHTML = '';
        modeChips.innerHTML = '';
        list.forEach(function (m) {
            const tick = document.createElement('button');
            tick.type = 'button';
            tick.className = 'freq-tick';
            const pct = (m.f - min) / (max - min);
            tick.style.left = 'calc(' + (pct * 100) + '% + ' + ((0.5 - pct) * 20) + 'px)';
            tick.title = m.n + '. Eigenschwingung, ' + fmt(m.f, 2) + ' Hz';
            tick.setAttribute('aria-label', m.n + '. Eigenschwingung');
            tick.addEventListener('click', function () {
                freqSlider.value = m.f.toFixed(2);
                rebuild();
            });
            freqTicks.appendChild(tick);

            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'chip';
            chip.textContent = m.n + '.  ·  ' + fmt(m.f, 1) + ' Hz';
            chip.addEventListener('click', function () {
                freqSlider.value = m.f.toFixed(2);
                rebuild();
            });
            modeChips.appendChild(chip);
        });
        modeHint.textContent = closed
            ? 'Geschlossenes Ende: Phasensprung π, Knoten an der Wand. Resonanz bei 1 Hz, 2 Hz, 3 Hz und 4 Hz.'
            : 'Offenes Ende: kein Phasensprung, Bauch am losen Ende. Resonanz bei 0,5 Hz, 1,5 Hz, 2,5 Hz und 3,5 Hz.';
        btnClosed.classList.toggle('active', closed);
        btnOpen.classList.toggle('active', !closed);
        btnClosed.setAttribute('aria-pressed', closed ? 'true' : 'false');
        btnOpen.setAttribute('aria-pressed', closed ? 'false' : 'true');
        rebuild();
    }

    function yOf(re, im) {
        const w = 2 * Math.PI * field.f * time;
        return A0 * (re * Math.sin(w) + im * Math.cos(w));
    }

    function xOf(i) {
        return X0 + (X1 - X0) * (i / (N - 1));
    }

    function strokeSeries(re, im, color, width, alpha) {
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
            const x = xOf(i);
            const y = Y0 - yOf(re[i], im[i]) * PX;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
    }

    function drawEnvelope() {
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
            const x = xOf(i);
            const y = Y0 - field.env[i] * PX;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        for (let i = N - 1; i >= 0; i--) {
            ctx.lineTo(xOf(i), Y0 + field.env[i] * PX);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(251, 191, 36, 0.10)';
        ctx.fill();

        ctx.save();
        ctx.setLineDash([5, 6]);
        ctx.strokeStyle = 'rgba(253, 230, 138, 0.75)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
            const x = xOf(i);
            const y = Y0 - field.env[i] * PX;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
            const x = xOf(i);
            const y = Y0 + field.env[i] * PX;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
    }

    function extrema() {
        const env = field.env;
        const emax = field.gain;
        const nodes = [];
        const bellies = [];
        const isNode = function (v) { return v < 0.30 * emax; };
        const isBelly = function (v) { return v > 0.72 * emax; };

        if (isNode(env[0])) nodes.push(0);
        if (closed && isNode(env[N - 1])) nodes.push(N - 1);
        if (!closed && isBelly(env[N - 1])) bellies.push(N - 1);

        for (let i = 1; i < N - 1; i++) {
            if (env[i] <= env[i - 1] && env[i] < env[i + 1] && isNode(env[i])) nodes.push(i);
            if (env[i] >= env[i - 1] && env[i] > env[i + 1] && isBelly(env[i])) bellies.push(i);
        }
        return {
            nodes: dedupe(nodes),
            bellies: dedupe(bellies)
        };
    }

    function dedupe(list) {
        const out = [];
        list.sort(function (a, b) { return a - b; });
        list.forEach(function (i) {
            if (!out.length || Math.abs(xOf(i) - xOf(out[out.length - 1])) > 28) out.push(i);
        });
        return out;
    }

    function drawMarkers() {
        const found = extrema();
        ctx.save();
        ctx.font = '600 13px Outfit, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde68a';
        ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
        ctx.lineWidth = 1.25;
        ctx.setLineDash([2, 4]);

        found.nodes.forEach(function (i) {
            const x = xOf(i);
            const atSource = i < 12;
            const atEnd = i > N - 14;
            if (!atSource && !atEnd) {
                ctx.beginPath();
                ctx.moveTo(x, Y0 - 16);
                ctx.lineTo(x, Y0 + 16);
                ctx.stroke();
            }
            const dx = atSource ? X0 + 30 : x;
            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.arc(dx, Y0, 5.5, 0, Math.PI * 2);
            ctx.fillStyle = '#0b0f19';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#fde68a';
            ctx.stroke();
            tag('Knoten', atEnd ? x - 46 : (atSource ? dx + 46 : x), Y0 + 32);
            ctx.setLineDash([2, 4]);
            ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
            ctx.lineWidth = 1.25;
        });

        found.bellies.forEach(function (i) {
            const x = xOf(i);
            const top = Y0 - field.env[i] * PX;
            const bottom = Y0 + (Y0 - top);
            ctx.setLineDash([]);
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.moveTo(x, top - 11);
            ctx.lineTo(x - 5, top - 3);
            ctx.lineTo(x + 5, top - 3);
            ctx.closePath();
            ctx.fill();
            if (bottom + 14 < 460) {
                ctx.beginPath();
                ctx.moveTo(x, bottom + 11);
                ctx.lineTo(x - 5, bottom + 3);
                ctx.lineTo(x + 5, bottom + 3);
                ctx.closePath();
                ctx.fill();
            }
            tag('Bauch', x, Math.max(86, top - 18));
        });
        ctx.restore();
    }

    function tag(text, x, y) {
        ctx.save();
        ctx.setLineDash([]);
        ctx.font = '600 13px Outfit, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const w = ctx.measureText(text).width;
        const half = w / 2 + 8;
        const cx = Math.max(half + 6, Math.min(LW - half - 6, x));
        roundRect(cx - half, y - 10, half * 2, 20, 8);
        ctx.fillStyle = 'rgba(11, 15, 25, 0.9)';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(253, 230, 138, 0.4)';
        ctx.stroke();
        ctx.fillStyle = '#fde68a';
        ctx.fillText(text, cx, y);
        ctx.restore();
    }

    function roundRect(x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    function drawHardware(yDriver, yEnd) {
        ctx.save();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(X0, 96);
        ctx.lineTo(X0, 444);
        ctx.stroke();

        if (closed) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(X1, 92, 36, 352);
            ctx.clip();
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 2;
            for (let i = -8; i < 28; i++) {
                ctx.beginPath();
                ctx.moveTo(X1 + i * 8, 92);
                ctx.lineTo(X1 + i * 8 + 70, 444);
                ctx.stroke();
            }
            ctx.restore();
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 2;
            ctx.strokeRect(X1, 92, 36, 352);
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.arc(X1, Y0, 5, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(X1, 92);
            ctx.lineTo(X1, 444);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(X1, yEnd, 12, 0, Math.PI * 2);
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(X1, yEnd, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#fde68a';
            ctx.fill();
        }

        const bw = 48;
        const bh = 30;
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        roundRect(X0 - bw / 2, yDriver - bh / 2, bw, bh, 7);
        ctx.fill();
        ctx.shadowColor = 'rgba(56, 189, 248, 0.45)';
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.font = '500 13px Outfit, Arial, sans-serif';
        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'center';
        ctx.fillText('Quelle', X0, 478);
        ctx.fillText(closed ? 'geschlossen' : 'offen', X1 + (closed ? 10 : 0), 478);
        ctx.restore();
    }

    function drawLegend() {
        const items = [
            ['#38bdf8', 'hinlaufend →'],
            ['#c084fc', '← reflektiert'],
            ['#f8fafc', 'Überlagerung']
        ];
        ctx.font = '600 14px Outfit, Arial, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const gap = 168;
        const total = gap * items.length;
        let x = (LW - total) / 2 + 8;
        items.forEach(function (item) {
            ctx.strokeStyle = item[0];
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, 28);
            ctx.lineTo(x + 26, 28);
            ctx.stroke();
            ctx.fillStyle = '#cbd5e1';
            ctx.fillText(item[1], x + 32, 28);
            x += gap;
        });
        ctx.textBaseline = 'alphabetic';
    }

    function draw() {
        ctx.fillStyle = '#0b0f19';
        ctx.fillRect(0, 0, LW, LH);

        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        for (let y = 80; y <= 440; y += 40) {
            ctx.beginPath();
            ctx.moveTo(70, y);
            ctx.lineTo(850, y);
            ctx.stroke();
        }
        for (let x = 112; x <= 788; x += 68) {
            ctx.beginPath();
            ctx.moveTo(x, 70);
            ctx.lineTo(x, 450);
            ctx.stroke();
        }

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(X0, Y0);
        ctx.lineTo(X1, Y0);
        ctx.stroke();

        if (field.resonant && showSum.checked) drawEnvelope();

        if (showRef.checked) strokeSeries(field.refRe, field.refIm, '#c084fc', 1.8, 0.9);
        if (showInc.checked) strokeSeries(field.incRe, field.incIm, '#38bdf8', 1.8, 0.95);
        if (showSum.checked) {
            strokeSeries(field.sumRe, field.sumIm, 'rgba(248,250,252,0.18)', 7, 1);
            strokeSeries(field.sumRe, field.sumIm, '#f8fafc', 2.6, 1);
        }

        const yDriver = Y0 - yOf(field.sumRe[0], field.sumIm[0]) * PX;
        const yEnd = Y0 - yOf(field.sumRe[N - 1], field.sumIm[N - 1]) * PX;
        drawHardware(yDriver, yEnd);
        if (field.resonant && showSum.checked) drawMarkers();
        drawLegend();

        ctx.font = '600 15px Outfit, Arial, sans-serif';
        ctx.textAlign = 'center';
        if (field.resonant) {
            ctx.fillStyle = '#fde68a';
            ctx.fillText('Resonanz · ' + field.mode.n + '. Eigenschwingung', LW / 2, 58);
        } else {
            ctx.fillStyle = '#64748b';
            ctx.fillText('keine Resonanz', LW / 2, 58);
        }
    }

    function resize() {
        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.max(1, rect.width * dpr);
        canvas.height = Math.max(1, rect.height * dpr);
        ctx.resetTransform();
        ctx.scale(canvas.width / LW, canvas.height / LH);
    }

    function frame(ts) {
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts;
        if (!paused) time += dt * parseFloat(tempoSlider.value);
        draw();
        requestAnimationFrame(frame);
    }

    btnClosed.addEventListener('click', function () {
        if (closed) return;
        closed = true;
        renderModes();
    });
    btnOpen.addEventListener('click', function () {
        if (!closed) return;
        closed = false;
        renderModes();
    });
    freqSlider.addEventListener('input', rebuild);
    tempoSlider.addEventListener('input', function () {
        tempoValue.textContent = fmt(parseFloat(tempoSlider.value), 1);
    });
    pauseBtn.addEventListener('click', function () {
        paused = !paused;
        pauseBtn.textContent = paused ? 'Weiter' : 'Pause';
    });

    tempoValue.textContent = fmt(parseFloat(tempoSlider.value), 1);
    renderModes();
    resize();
    requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
})();
