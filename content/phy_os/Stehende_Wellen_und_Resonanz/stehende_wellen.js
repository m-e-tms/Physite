/* ════════════════════════════════════════════════════════════════════════════
   Stehende Wellen und Resonanz
   1) Reflexions-Demo (fester / loser Ende, Wellenpuls)
   2) Hauptsimulation: ① hinlaufend, ② reflektiert, ③ Überlagerung ① + ②
   Es sind nur die Eigenschwingungen n wählbar (L = n·λ/2 bzw. (2n-1)·λ/4).
   ════════════════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const FONT = 'Outfit, Arial, sans-serif';

    // ── Hilfsfunktionen ────────────────────────────────────────────────────
    function setupCanvas(canvas, LW, LH) {
        const ctx = canvas.getContext('2d');
        function resize() {
            const r = canvas.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            const w = Math.max(1, Math.round(r.width * dpr));
            const h = Math.max(1, Math.round(r.height * dpr));
            if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
            ctx.setTransform(w / LW, 0, 0, h / LH, 0, 0);
        }
        resize();
        window.addEventListener('resize', resize);
        return ctx;
    }

    function rr(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    function fmt(x, d) { return x.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }); }

    function glowCurve(ctx, pts, color, glow, lw) {
        ctx.save();
        ctx.lineJoin = 'round';
        ctx.beginPath();
        pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
        ctx.strokeStyle = glow; ctx.lineWidth = lw + 4; ctx.stroke();
        ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
        ctx.restore();
    }

    // ═══════════════════════════════════════════════════════════════════════
    // 1) REFLEXIONS-DEMO
    // ═══════════════════════════════════════════════════════════════════════
    (function initReflexion() {
        const canvas = document.getElementById('reflexionCanvas');
        if (!canvas) return;
        const ctx = setupCanvas(canvas, 900, 340);
        const LW = 900, LH = 340, CY = 185;
        const V = 170, SIG = 24, AMP = 62;
        const panels = [
            { x0: 40,  xw: 400, fixed: true,  title: 'Festes Ende',  sub: 'Phasensprung π: Der Puls klappt um' },
            { x0: 500, xw: 860, fixed: false, title: 'Loses Ende',   sub: 'Kein Phasensprung: Der Puls bleibt oben' }
        ];
        const g = d => AMP * Math.exp(-(d * d) / (2 * SIG * SIG));
        const pathLen = 2 * (panels[0].xw - panels[0].x0) + 160;
        const T = pathLen / V + 0.7;
        let t0 = null;

        function drawPanel(p, tt) {
            const { x0, xw, fixed } = p;
            const r = fixed ? -1 : 1;
            const ci = x0 - 80 + V * Math.min(tt, pathLen / V);   // Mitte des hinlaufenden Pulses
            const cr = 2 * xw - ci;                               // Mitte des (virtuellen) reflektierten Pulses

            // Gitter
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
            for (let x = x0; x <= xw + 0.5; x += 60) { ctx.beginPath(); ctx.moveTo(x, 70); ctx.lineTo(x, 300); ctx.stroke(); }
            for (const dy of [-AMP, -AMP / 2, AMP / 2, AMP]) { ctx.beginPath(); ctx.moveTo(x0, CY + dy); ctx.lineTo(xw, CY + dy); ctx.stroke(); }
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(x0, CY); ctx.lineTo(xw, CY); ctx.stroke();

            // Titel
            ctx.textAlign = 'center';
            ctx.font = '600 17px ' + FONT; ctx.fillStyle = '#e2e8f0';
            ctx.fillText(p.title, (x0 + xw) / 2, 32);
            ctx.font = '500 13px ' + FONT; ctx.fillStyle = '#94a3b8';
            ctx.fillText(p.sub, (x0 + xw) / 2, 54);

            // Kurven (auf Medium beschränkt)
            ctx.save();
            ctx.beginPath(); ctx.rect(x0, 60, xw - x0 + 1, 260); ctx.clip();
            const sum = [], inc = [], ref = [];
            for (let x = x0; x <= xw; x += 2) {
                const a = g(x - ci), b = r * g(x - cr);
                sum.push([x, CY - (a + b)]);
                inc.push([x, CY - a]);
                ref.push([x, CY - b]);
            }
            glowCurve(ctx, sum, '#e2e8f0', 'rgba(226,232,240,0.22)', 2.5);
            ctx.setLineDash([5, 5]);
            glowCurve(ctx, inc, '#4285F4', 'rgba(66,133,244,0.0)', 1.8);
            glowCurve(ctx, ref, '#EA4335', 'rgba(234,67,53,0.0)', 1.8);
            ctx.setLineDash([]);
            ctx.restore();

            // Ende
            const yEnd = g(xw - ci) + r * g(xw - cr);
            if (fixed) {
                ctx.fillStyle = '#334155'; ctx.fillRect(xw + 2, CY - 78, 14, 156);
                ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5;
                for (let y = CY - 78; y < CY + 78; y += 14) { ctx.beginPath(); ctx.moveTo(xw + 16, y); ctx.lineTo(xw + 2, y + 14); ctx.stroke(); }
            } else {
                ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(xw + 6, CY - 90); ctx.lineTo(xw + 6, CY + 90); ctx.stroke();
                ctx.beginPath(); ctx.arc(xw + 6, CY - yEnd, 9, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(59,130,246,0.18)'; ctx.fill();
                ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 2.5; ctx.stroke();
            }
        }

        function frame(ts) {
            if (t0 === null) t0 = ts;
            const tt = ((ts - t0) / 1000) % T;
            ctx.fillStyle = '#0b0f19'; ctx.fillRect(0, 0, LW, LH);
            panels.forEach(p => drawPanel(p, tt));

            // Legende
            ctx.font = '500 13px ' + FONT; ctx.textAlign = 'left';
            const items = [['#e2e8f0', false, 'Seil (Überlagerung)'], ['#4285F4', true, 'hinlaufender Puls'], ['#EA4335', true, 'reflektierter Puls']];
            let lx = 245;
            items.forEach(([c, dash, label]) => {
                ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.setLineDash(dash ? [5, 4] : []);
                ctx.beginPath(); ctx.moveTo(lx, 325); ctx.lineTo(lx + 26, 325); ctx.stroke(); ctx.setLineDash([]);
                ctx.fillStyle = '#94a3b8'; ctx.fillText(label, lx + 34, 329);
                lx += 34 + ctx.measureText(label).width + 22;
            });
            requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    })();

    // ═══════════════════════════════════════════════════════════════════════
    // 2) HAUPTSIMULATION
    // ═══════════════════════════════════════════════════════════════════════
    (function initSim() {
        const $ = id => document.getElementById(id);
        const canvas = $('stehendCanvas');
        if (!canvas) return;
        const ctx = setupCanvas(canvas, 900, 700);

        // Geometrie (logische Pixel)
        const LW = 900, LH = 700;
        const X0 = 110, L = 660, XL = X0 + L;     // Erreger bei X0, Reflektor bei XL
        const C = 660;                            // Ausbreitungsgeschwindigkeit in px/s
        const NMAX = 8;
        const STEP = 2, NPT = L / STEP + 1;
        const RES_PX = { split: 108, over: 215 };

        const st = { type: 'fest', n: 2, f: 1.0, view: 'split', playing: true, speed: 1, phase: 0 };
        const inRes = true;                       // es gibt nur noch stehende Wellen
        const fOf = (type, n) => type === 'fest' ? n * C / (2 * L) : (2 * n - 1) * C / (4 * L);

        // DOM
        const freqSlider = $('freqSliderS'), tempoSlider = $('tempoSlider');
        const freqValue = $('freqValueS'), tempoValue = $('tempoValue');
        const tickRow = $('tickRow');
        const statF = $('statF'), statLam = $('statLam'), statL = $('statL');
        const btnFest = $('btnFest'), btnLos = $('btnLos'), btnGetrennt = $('btnGetrennt'), btnUeber = $('btnUeber');
        const btnPlay = $('btnPlay');

        // ── Physik ─────────────────────────────────────────────────────────
        // ① hinlaufend:   cos(kX - ωt)
        // ② reflektiert:  r cos(k(2L-X) - ωt)      (r = -1 fest, +1 lose)
        // ③ Überlagerung: ① + ②  (höchstens doppelt so hoch wie ①)
        let sol;
        const yi = new Float32Array(NPT), yr = new Float32Array(NPT), ys = new Float32Array(NPT), env = new Float32Array(NPT);

        function solve(f) {
            return { k: 2 * Math.PI * f / C, r: st.type === 'fest' ? -1 : 1 };
        }

        function profile(s, X) {
            const re = Math.cos(s.k * X) + s.r * Math.cos(s.k * (2 * L - X));
            const im = Math.sin(s.k * X) + s.r * Math.sin(s.k * (2 * L - X));
            return Math.hypot(re, im);
        }

        // ── Bedienelemente ─────────────────────────────────────────────────
        function buildTicks() {
            tickRow.innerHTML = '';
            for (let n = 1; n <= NMAX; n++) {
                const b = document.createElement('button');
                b.type = 'button'; b.className = 'res-tick'; b.textContent = String(n);
                b.style.left = 'calc(10px + (100% - 20px) * ' + ((n - 1) / (NMAX - 1)) + ')';
                b.addEventListener('click', () => setN(n));
                tickRow.appendChild(b);
            }
        }

        function refresh() {
            st.f = fOf(st.type, st.n);
            sol = solve(st.f);
            const lam = C / st.f;
            const unit = st.type === 'fest' ? 2 : 4;
            freqValue.textContent = 'n = ' + st.n;
            statF.textContent = fmt(st.f, 2) + ' Hz';
            statLam.textContent = Math.round(lam) + ' px';
            statL.textContent = (st.type === 'fest' ? st.n : 2 * st.n - 1) + ' · λ/' + unit;
            freqSlider.value = st.n;
            Array.from(tickRow.children).forEach((b, i) => {
                const n = i + 1;
                b.classList.toggle('active', n === st.n);
                b.title = n + '. Eigenschwingung: ' + fmt(fOf(st.type, n), 2) + ' Hz';
                b.setAttribute('aria-label', b.title);
            });
        }

        function setN(n) {
            st.n = Math.min(NMAX, Math.max(1, Math.round(n)));
            refresh();
        }

        freqSlider.addEventListener('input', () => setN(parseFloat(freqSlider.value)));
        tempoSlider.addEventListener('input', () => { st.speed = parseFloat(tempoSlider.value); tempoValue.textContent = fmt(st.speed, 1); });

        function setPressed(a, b, firstOn) { a.setAttribute('aria-pressed', firstOn); b.setAttribute('aria-pressed', !firstOn); }
        btnFest.addEventListener('click', () => { st.type = 'fest'; setPressed(btnFest, btnLos, true); refresh(); });
        btnLos.addEventListener('click', () => { st.type = 'lose'; setPressed(btnFest, btnLos, false); refresh(); });
        btnGetrennt.addEventListener('click', () => { st.view = 'split'; setPressed(btnGetrennt, btnUeber, true); });
        btnUeber.addEventListener('click', () => { st.view = 'over'; setPressed(btnGetrennt, btnUeber, false); });
        btnPlay.addEventListener('click', () => {
            st.playing = !st.playing;
            btnPlay.textContent = st.playing ? 'Pause' : 'Abspielen';
        });

        // ── Zeichnen: Hauptcanvas ──────────────────────────────────────────
        function drawLaneFrame(l, cy, resPx) {
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
            for (let x = X0; x <= XL + 0.5; x += L / 12) { ctx.beginPath(); ctx.moveTo(x, l.top + 24); ctx.lineTo(x, l.bot - 4); ctx.stroke(); }
            for (const dy of [-resPx, -resPx / 2, resPx / 2, resPx]) {
                const y = cy + dy;
                if (y > l.top + 24 && y < l.bot - 4) { ctx.beginPath(); ctx.moveTo(X0, y); ctx.lineTo(XL, y); ctx.stroke(); }
            }
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(X0, cy); ctx.lineTo(XL, cy); ctx.stroke();
        }

        function laneLabel(l, text, color) {
            ctx.font = '600 15px ' + FONT; ctx.fillStyle = color; ctx.textAlign = 'left';
            ctx.fillText(text, X0 + 8, l.top + 18);
        }

        function pts(arr, cy, s) {
            const out = new Array(NPT);
            for (let j = 0; j < NPT; j++) out[j] = [X0 + j * STEP, cy - arr[j] * s];
            return out;
        }

        function drawEnds(cy, s, resPx, laneBot) {
            // Erreger links
            const y0 = 9 * Math.cos(st.phase);   // Symbolische Bewegung des Erregers
            ctx.save();
            rr(ctx, X0 - 24, cy - y0 - 24, 12, 48, 5);
            ctx.fillStyle = 'rgba(167,139,250,0.25)'; ctx.fill();
            ctx.shadowColor = 'rgba(167,139,250,0.7)'; ctx.shadowBlur = 10;
            ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 2; ctx.stroke();
            ctx.restore();
            ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(X0 - 12, cy - y0); ctx.lineTo(X0, cy - ys[0] * s); ctx.stroke();
            ctx.font = '500 13px ' + FONT; ctx.fillStyle = '#a78bfa'; ctx.textAlign = 'center';
            ctx.fillText('Erreger', X0 - 24, laneBot - 22);

            // Ende rechts
            ctx.font = '500 13px ' + FONT; ctx.textAlign = 'center';
            if (st.type === 'fest') {
                const h = resPx + 18;
                ctx.fillStyle = '#334155'; ctx.fillRect(XL + 3, cy - h, 14, 2 * h);
                ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5;
                for (let y = cy - h; y < cy + h - 1; y += 14) { ctx.beginPath(); ctx.moveTo(XL + 17, y); ctx.lineTo(XL + 3, y + 14); ctx.stroke(); }
                ctx.fillStyle = '#94a3b8';
                ctx.fillText('festes Ende', XL + 14, laneBot - 22);
            } else {
                const h = resPx + 18;
                ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(XL + 6, cy - h); ctx.lineTo(XL + 6, cy + h); ctx.stroke();
                ctx.beginPath(); ctx.arc(XL + 6, cy - ys[NPT - 1] * s, 9, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(59,130,246,0.18)'; ctx.fill();
                ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 2.5; ctx.stroke();
                ctx.fillStyle = '#94a3b8';
                ctx.fillText('loses Ende', XL + 14, laneBot - 22);
            }
        }

        function modePositions() {
            const lam = C / st.f;
            const nodes = [], anti = [];
            const nodeOff = st.type === 'fest' ? 0 : lam / 4;
            const antiOff = st.type === 'fest' ? lam / 4 : 0;
            for (let m = 0; ; m++) {
                const dn = nodeOff + m * lam / 2;
                if (L - dn < -1) break;
                nodes.push(L - dn);
            }
            for (let m = 0; ; m++) {
                const da = antiOff + m * lam / 2;
                if (L - da < -1) break;
                anti.push(L - da);
            }
            return { nodes, anti, lam };
        }

        function drawModes(cy, s, laneBot) {
            const { nodes, anti, lam } = modePositions();
            ctx.save();
            ctx.textAlign = 'center';
            ctx.font = '700 13px ' + FONT;
            anti.forEach(X => {
                const e = profile(sol, Math.max(0, Math.min(L, X))) * s;
                const x = X0 + X;
                ctx.strokeStyle = 'rgba(52,211,153,0.35)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
                ctx.beginPath(); ctx.moveTo(x, cy - e); ctx.lineTo(x, cy + e); ctx.stroke(); ctx.setLineDash([]);
                ctx.beginPath(); ctx.arc(x, cy - e, 5, 0, Math.PI * 2);
                ctx.fillStyle = '#34d399'; ctx.shadowColor = 'rgba(52,211,153,0.8)'; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0;
                ctx.fillStyle = '#6ee7b7'; ctx.fillText('Bauch', x, cy - e - 12);
            });
            nodes.forEach(X => {
                const x = X0 + X;
                ctx.beginPath(); ctx.arc(x, cy, 6.5, 0, Math.PI * 2);
                ctx.fillStyle = '#0b0f19'; ctx.fill();
                ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.5; ctx.shadowColor = 'rgba(251,191,36,0.8)'; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
                if (X > 14 && X < L - 14) { ctx.fillStyle = '#fcd34d'; ctx.fillText('Knoten', x, cy + 26); }
            });
            // λ/2-Klammer zwischen den beiden rechten Knoten
            if (nodes.length >= 2) {
                const xa = X0 + nodes[1], xb = X0 + nodes[0], by = laneBot - 40;
                ctx.strokeStyle = '#34A853'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(xa, by); ctx.lineTo(xb, by);
                ctx.moveTo(xa, by - 7); ctx.lineTo(xa, by + 7); ctx.moveTo(xb, by - 7); ctx.lineTo(xb, by + 7); ctx.stroke();
                ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(52,168,83,0.45)'; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.moveTo(xa, by - 7); ctx.lineTo(xa, cy + 8); ctx.moveTo(xb, by - 7); ctx.lineTo(xb, cy + 8); ctx.stroke(); ctx.setLineDash([]);
                ctx.fillStyle = '#34A853'; ctx.font = '600 14px ' + FONT;
                ctx.fillText('λ/2 = ' + Math.round(lam / 2) + ' px', (xa + xb) / 2, by + 20);
            }
            ctx.restore();
        }

        function drawBadge() {
            const text = 'Stehende Welle · n = ' + st.n;
            ctx.font = '600 14px ' + FONT;
            const w = ctx.measureText(text).width + 40, h = 28, x = LW - 16 - w, y = 10;
            ctx.save();
            rr(ctx, x, y, w, h, 14);
            ctx.fillStyle = inRes ? 'rgba(52,211,153,0.16)' : 'rgba(100,116,139,0.14)'; ctx.fill();
            ctx.strokeStyle = inRes ? 'rgba(52,211,153,0.7)' : 'rgba(100,116,139,0.5)'; ctx.lineWidth = 1.5;
            if (inRes) { ctx.shadowColor = 'rgba(52,211,153,0.6)'; ctx.shadowBlur = 12; }
            ctx.stroke(); ctx.restore();
            ctx.beginPath(); ctx.arc(x + 15, y + h / 2, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = inRes ? '#34d399' : '#64748b'; ctx.fill();
            ctx.fillStyle = inRes ? '#a7f3d0' : '#94a3b8'; ctx.textAlign = 'left';
            ctx.fillText(text, x + 28, y + 19);
        }

        function computeWaves() {
            const { k, r } = sol, ph = st.phase;
            for (let j = 0; j < NPT; j++) {
                const X = j * STEP;
                yi[j] = Math.cos(k * X - ph);
                yr[j] = r * Math.cos(k * (2 * L - X) - ph);
                ys[j] = yi[j] + yr[j];
                env[j] = profile(sol, X);
            }
        }

        function draw(dt) {
            const split = st.view === 'split';
            const resPx = split ? RES_PX.split : RES_PX.over;
            computeWaves();
            const s = resPx / 2;   // Pixel pro Einheit: ① hat Amplitude 1, ③ höchstens 2

            ctx.fillStyle = '#0b0f19'; ctx.fillRect(0, 0, LW, LH);

            const lanes = split
                ? { I: { top: 20, bot: 190, cy: 120 }, R: { top: 198, bot: 368, cy: 298 }, S: { top: 376, bot: 692, cy: 538 } }
                : { S: { top: 8, bot: 692, cy: 365 } };

            // Trennlinien
            if (split) {
                ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
                [194, 372].forEach(y => { ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(LW - 30, y); ctx.stroke(); });
            }

            const S = lanes.S;
            // Resonanz-Hintergrund
            if (inRes) {
                ctx.fillStyle = 'rgba(52,211,153,0.045)';
                rr(ctx, X0 - 40, S.top + 4, L + 100, S.bot - S.top - 8, 10); ctx.fill();
            }

            if (split) {
                const { I, R } = lanes;
                drawLaneFrame(I, I.cy, resPx / 2);
                drawLaneFrame(R, R.cy, resPx / 2);
                laneLabel(I, '① Hinlaufende Welle  →', '#60a5fa');
                laneLabel(R, '② Reflektierte Welle  ←', '#f87171');
                [I, R].forEach(l => {
                    ctx.save(); ctx.strokeStyle = 'rgba(148,163,184,0.3)'; ctx.setLineDash([5, 6]); ctx.lineWidth = 1;
                    ctx.beginPath(); ctx.moveTo(XL, l.top + 22); ctx.lineTo(XL, l.bot - 4); ctx.stroke(); ctx.restore();
                });
                glowCurve(ctx, pts(yi, I.cy, s), '#4285F4', 'rgba(66,133,244,0.25)', 2.5);
                glowCurve(ctx, pts(yr, R.cy, s), '#EA4335', 'rgba(234,67,53,0.25)', 2.5);
                drawLaneFrame(S, S.cy, resPx);
                laneLabel(S, '③ Überlagerung  =  ① + ②', '#e2e8f0');
            } else {
                drawLaneFrame(S, S.cy, resPx);
                // Legende
                ctx.font = '600 14px ' + FONT; ctx.textAlign = 'left';
                let lx = X0 + 8;
                [['#4285F4', '① hinlaufend'], ['#EA4335', '② reflektiert'], ['#e2e8f0', '③ Überlagerung = ① + ②']].forEach(([c, t]) => {
                    ctx.strokeStyle = c; ctx.lineWidth = 3;
                    ctx.beginPath(); ctx.moveTo(lx, 28); ctx.lineTo(lx + 24, 28); ctx.stroke();
                    ctx.fillStyle = c; ctx.fillText(t, lx + 32, 33);
                    lx += 32 + ctx.measureText(t).width + 22;
                });
            }

            // Einhüllende (Schwingungsweite jedes Ortes)
            const top = new Array(NPT), bot = new Array(NPT);
            for (let j = 0; j < NPT; j++) { top[j] = [X0 + j * STEP, S.cy - env[j] * s]; bot[j] = [X0 + j * STEP, S.cy + env[j] * s]; }
            ctx.beginPath();
            top.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
            for (let j = NPT - 1; j >= 0; j--) ctx.lineTo(bot[j][0], bot[j][1]);
            ctx.closePath(); ctx.fillStyle = 'rgba(226,232,240,0.045)'; ctx.fill();
            ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(226,232,240,0.28)'; ctx.lineWidth = 1.2;
            [top, bot].forEach(a => { ctx.beginPath(); a.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])); ctx.stroke(); });
            ctx.restore();

            if (!split) {
                glowCurve(ctx, pts(yi, S.cy, s), '#4285F4', 'rgba(66,133,244,0.2)', 2);
                glowCurve(ctx, pts(yr, S.cy, s), '#EA4335', 'rgba(234,67,53,0.2)', 2);
            }
            glowCurve(ctx, pts(ys, S.cy, s), '#e2e8f0', 'rgba(226,232,240,0.28)', 3);

            if (inRes) drawModes(S.cy, s, S.bot);
            drawEnds(S.cy, s, resPx, S.bot);
            drawBadge();
        }

        // ── Animationsschleife ─────────────────────────────────────────────
        let last = 0;
        function loop(ts) {
            if (!last) last = ts;
            const dt = Math.min(0.05, (ts - last) / 1000);
            last = ts;
            if (st.playing) st.phase = (st.phase + 2 * Math.PI * st.f * dt * st.speed * 0.5) % (2 * Math.PI);
            draw(dt);
            requestAnimationFrame(loop);
        }

        buildTicks();
        refresh();
        tempoValue.textContent = fmt(st.speed, 1);
        requestAnimationFrame(loop);

        // Test-Hook (nur zum Prüfen)
        window.__sim = { st, setN };
    })();
});
