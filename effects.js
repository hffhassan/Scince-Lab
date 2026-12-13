const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
if (get('fxMotion') === '0') {
  const off = document.createElement('style');
  off.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}';
  document.head.appendChild(off);
}
(() => {
  const calm = (matchMedia('(prefers-reduced-motion: reduce)').matches || get('fxMotion') === '0');
  const HOT = '.by,.bb,.bo,.hb a,.m>li>a,.dd a';

  const css = document.createElement('style');
  css.textContent = `
  .by,.bb,.bo,.hb a{position:relative;overflow:hidden;transition:transform .18s,box-shadow .18s,background-color .18s}
  .by:hover,.bb:hover,.bo:hover{transform:translateY(-3px);box-shadow:0 7px 16px rgba(43,91,132,.3)}
  .hb a:hover{transform:translateX(-4px)}
  .fx-r{position:absolute;border-radius:50%;background:currentColor;opacity:.3;transform:scale(0);animation:fxr .5s ease-out forwards;pointer-events:none}
  @keyframes fxr{to{transform:scale(1);opacity:0}}
  .bn{position:relative;overflow:hidden}.bn .in{position:relative}
  .bn canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  main{animation:fxin .6s ease-out}
  @keyframes fxin{from{opacity:0;transform:translateY(14px)}}
  #fx-s{width:32px;height:32px;border-radius:50%;border:1px solid #ffd343;background:transparent;font-size:16px;cursor:pointer}.tb{align-items:center}#fx-s.fx-float{position:fixed;left:10px;top:10px;background:#1e2933;z-index:100}
  .by{animation:fxglow 2s infinite}
  @keyframes fxglow{50%{box-shadow:0 0 18px 4px rgba(255,211,67,.8)}}
  .bo{z-index:0;background:linear-gradient(#3776ab,#3776ab) no-repeat right/0 100%;transition:background-size .3s,color .3s,transform .18s}
  .bo:hover{background-size:100% 100%;color:#fff}
  .hb a::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);transform:skewX(-20deg);pointer-events:none}
  .hb a:hover::after{left:130%;transition:left .6s}
  .bb:active{animation:fxjelly .4s}
  @keyframes fxjelly{35%{transform:scale(1.15,.85)}65%{transform:scale(.92,1.08)}}
  .m>li>a{position:relative}
  .m>li>a::before{content:"";position:absolute;left:14px;right:14px;bottom:10px;height:3px;background:#ffd343;transform:scaleX(0);transition:transform .25s}
  .m>li:hover>a::before{transform:scaleX(1)}
  .fx-p{position:fixed;width:8px;height:8px;border-radius:50%;pointer-events:none;z-index:101}
  @media (prefers-reduced-motion:reduce){main,.fx-r,.by,.bb:active{animation:none}.by,.bb,.bo,.hb a,.hb a::after,.m>li>a::before{transition:none}}`;
  document.head.appendChild(css);

  // Sounds are synthesized, so no audio files are needed
  let on = true, ctx;
  try { on = localStorage.getItem('fxSound') !== '0'; } catch {}
  const tone = (from, to, dur, vol) => {
    if (!on || !ctx || ctx.state !== 'running') return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = get('fxWave') || 'sine';
    const m = (get('fxPitch') ?? 100) / 100;
    o.frequency.setValueAtTime(from * m, t);
    o.frequency.exponentialRampToValueAtTime(to * m, t + dur);
    g.gain.setValueAtTime(vol * (get('fxVol') ?? 100) / 100 + 0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur);
  };
  const unlock = () => {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return Promise.resolve();
    ctx = ctx || new A();
    return ctx.resume();
  };

  // One sound per button type: [start Hz, end Hz, seconds, delay in ms]
  const SOUNDS = [
    ['.by', [[523,523,.1,0],[659,659,.1,80],[1047,1047,.2,160]]],
    ['.bb', [[250,700,.12,0]]],
    ['.bo', [[900,450,.18,0]]],
    ['.hb a', [[700,1400,.08,0],[1000,2000,.1,90]]],
    ['.m>li>a,.dd a', [[800,600,.06,0]]]
  ];
  const sparks = (px, py) => {
    for (let i = 0; i < 14; i++) {
      const d = document.createElement('span'), a = i / 14 * Math.PI * 2;
      d.className = 'fx-p';
      d.style.cssText = `left:${px - 4}px;top:${py - 4}px;background:${i % 2 ? '#ffd343' : '#3776ab'}`;
      document.body.appendChild(d);
      d.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * 70}px,${Math.sin(a) * 70}px) scale(0)`, opacity: 0 }], { duration: 600, easing: 'ease-out' }).onfinish = () => d.remove();
    }
  };

  addEventListener('pointerdown', e => {
    const el = e.target.closest(HOT + ',button');
    const ready = unlock();
    if (!el) return;
    const hit = SOUNDS.find(([q]) => el.matches(q));
    if (el !== b) ready.then(() => (hit ? hit[1] : [[420,880,.12,0]]).forEach(([f, t, d, w]) => setTimeout(() => tone(f, t, d, .12), w)));
    if (!calm && get('fxSpark') !== '0' && el.matches('.by')) sparks(e.clientX, e.clientY);
    if (calm || !el.matches('.by,.bb,.bo,.hb a')) return;
    const r = el.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2;
    const d = document.createElement('span');
    d.className = 'fx-r';
    d.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    el.appendChild(d);
    setTimeout(() => d.remove(), 500);
  });
  addEventListener('pointerover', e => {
    const el = e.target.closest(HOT);
    if (el && get('fxHover') !== '0' && e.pointerType === 'mouse' && !el.contains(e.relatedTarget)) tone(1200, 1000, 0.04, 0.03);
  });

  const b = document.createElement('button');
  b.id = 'fx-s';
  const show = () => {
    b.textContent = on ? '🔊' : '🔇';
    b.setAttribute('aria-label', on ? 'كتم الصوت' : 'تشغيل الصوت');
  };
  b.onclick = () => {
    on = !on; show();
    try { localStorage.setItem('fxSound', on ? '1' : '0'); } catch {}
    unlock().then(() => tone(600, 900, 0.1, 0.1));
  };
  show();
  

  // Science symbols drifting behind the page banner: chemistry, physics, biology and maths
  // (levels of the 1st-3rd intermediate grades). Each one is drawn live on the canvas and keeps moving.
  const bn = document.querySelector('.bn');
  if (!bn || calm) return;
  const c = document.createElement('canvas'), x = c.getContext('2d');
  bn.prepend(c);
  let W = 0, H = 0;
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = bn.clientWidth; H = bn.clientHeight;
    c.width = W * dpr; c.height = H * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size(); addEventListener('resize', size);

  const T = Math.PI * 2, acc = get('fxAccent') || '#ffd343';
  const FONT = '"Segoe UI","Noto Sans",Tahoma,sans-serif';
  let clock = 0;                                    // animation time (ms), scaled by the speed setting
  const SUB = {
    chem: { col: '#6ee7c0', pool: ['flask', 'hex', 'txt', 'txt'], txt: ['H\u2082O', 'CO\u2082', 'NaCl', 'O\u2082', 'HCl', 'NaOH'] },
    phys: { col: '#8ec9ff', pool: ['atom', 'wave', 'pend', 'txt'], txt: ['F = m\u00b7a', 'V = I\u00b7R', 'v = d/t', 'E = m\u00b7c\u00b2'] },
    bio:  { col: '#ff9fc2', pool: ['dna', 'cell', 'txt'], txt: ['DNA', 'ATP', 'RNA'] },
    math: { col: acc, pool: ['tri', 'txt', 'circ', 'txt'], txt: ['\u03c0', '\u221ax', 'x\u00b2', '\u03a3', '\u221e', 'a\u00b2 + b\u00b2 = c\u00b2', 'y = mx + b', 'sin \u03b8'] }
  };
  const ORDER = ['chem', 'phys', 'bio', 'math'], used = { chem: 0, phys: 0, bio: 0, math: 0 };

  // one drawing routine per symbol; the context is already centred on the symbol
  const D = {
    atom(a) {
      x.rotate(a.ph);
      for (let i = 0; i < 3; i++) {
        x.save(); x.rotate(i * Math.PI / 3);
        x.beginPath(); x.ellipse(0, 0, 26, 10, 0, 0, T); x.stroke();
        const th = clock * (.0016 + i * .0004) * (i % 2 ? -1 : 1) + a.ph * 3 + i * 2;
        x.beginPath(); x.arc(Math.cos(th) * 26, Math.sin(th) * 10, 2.4, 0, T); x.fill();
        x.restore();
      }
      x.fillStyle = acc; x.beginPath(); x.arc(0, 0, 4, 0, T); x.fill();
    },
    wave(a) {
      x.beginPath();
      for (let px = -45; px <= 45; px += 3) {
        const py = Math.sin(px * .14 - clock * .004 + a.ph) * 11 * (1 - Math.abs(px) / 60);
        px === -45 ? x.moveTo(px, py) : x.lineTo(px, py);
      }
      x.stroke();
    },
    pend(a) {
      const th = Math.sin(clock * .0025 + a.ph) * .7, bx = Math.sin(th) * 34, by = -28 + Math.cos(th) * 34;
      x.beginPath(); x.moveTo(-14, -28); x.lineTo(14, -28); x.moveTo(0, -28); x.lineTo(bx, by); x.stroke();
      x.beginPath(); x.arc(bx, by, 6, 0, T); x.fill();
    },
    flask(a) {
      const wob = Math.sin(clock * .004 + a.ph) * 1.5;
      x.beginPath(); x.moveTo(-6, -26); x.lineTo(-6, -8); x.lineTo(-22, 22); x.lineTo(22, 22); x.lineTo(6, -8); x.lineTo(6, -26); x.stroke();
      x.beginPath(); x.moveTo(-9, -26); x.lineTo(9, -26); x.stroke();
      x.save(); x.globalAlpha *= .45;
      x.beginPath(); x.moveTo(-14.5, 8 + wob); x.quadraticCurveTo(0, 8 - wob * 2, 14.5, 8 + wob); x.lineTo(22, 22); x.lineTo(-22, 22); x.closePath(); x.fill();
      x.restore();
      for (let i = 0; i < 3; i++) {
        const p = (clock * .0006 + i * .33 + a.ph) % 1;
        x.beginPath(); x.arc(Math.sin(p * 6 + i) * 4 + (i - 1) * 6, 18 - p * 26, 1.7, 0, T); x.stroke();
      }
    },
    hex(a) {
      x.rotate(a.ph + clock * .0004);
      const pt = (i, r) => [Math.cos(i * T / 6) * r, Math.sin(i * T / 6) * r];
      x.beginPath();
      for (let i = 0; i < 6; i++) { const [px, py] = pt(i, 20); i ? x.lineTo(px, py) : x.moveTo(px, py); }
      x.closePath(); x.stroke();
      for (let i = 0; i < 6; i += 2) { const [p1, q1] = pt(i, 14), [p2, q2] = pt(i + 1, 14); x.beginPath(); x.moveTo(p1, q1); x.lineTo(p2, q2); x.stroke(); }
    },
    dna(a) {
      x.rotate(a.tilt);
      const N = 14, L = 64, ph = clock * .003 + a.ph, X = (i, sg) => sg * Math.sin(ph + i * .7) * 10, Y = i => -L / 2 + i * L / (N - 1);
      for (const sg of [1, -1]) { x.beginPath(); for (let i = 0; i < N; i++) i ? x.lineTo(X(i, sg), Y(i)) : x.moveTo(X(i, sg), Y(i)); x.stroke(); }
      x.save(); x.globalAlpha *= .6;
      for (let i = 0; i < N; i += 2) { x.beginPath(); x.moveTo(X(i, 1), Y(i)); x.lineTo(X(i, -1), Y(i)); x.stroke(); }
      x.restore();
    },
    cell(a) {
      x.beginPath(); x.ellipse(0, 0, 25, 20, a.tilt, 0, T); x.stroke();
      const th = clock * .0008 + a.ph;
      x.save(); x.globalAlpha *= .5; x.beginPath(); x.arc(Math.cos(th) * 3, Math.sin(th) * 3, 8, 0, T); x.fill(); x.restore();
      x.beginPath(); x.arc(Math.cos(th) * 3, Math.sin(th) * 3, 8, 0, T); x.stroke();
      for (let i = 0; i < 3; i++) { const q = -clock * .0012 + i * 2.1 + a.ph; x.beginPath(); x.arc(Math.cos(q) * 16, Math.sin(q) * 12, 1.8, 0, T); x.fill(); }
    },
    tri(a) {
      x.beginPath(); x.moveTo(-24, 16); x.lineTo(24, 16); x.lineTo(-24, -14); x.closePath(); x.stroke();
      x.beginPath(); x.moveTo(-24, 8); x.lineTo(-16, 8); x.lineTo(-16, 16); x.stroke();
      x.font = `italic 11px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('a', -31, 1); x.fillText('b', 0, 25); x.fillText('c', 8, -6);
      const p = (clock * .0004 + a.ph) % 1;
      x.beginPath(); x.arc(24 - 48 * p, 16 - 30 * p, 2.6, 0, T); x.fill();
    },
    circ(a) {
      x.beginPath(); x.arc(0, 0, 20, 0, T); x.stroke();
      const th = clock * .0015 + a.ph, ex = Math.cos(th) * 20, ey = Math.sin(th) * 20;
      x.beginPath(); x.moveTo(0, 0); x.lineTo(ex, ey); x.stroke();
      x.beginPath(); x.arc(ex, ey, 2.6, 0, T); x.fill();
      x.font = `italic 11px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('r', Math.cos(th) * 10 - Math.sin(th) * 6, Math.sin(th) * 10 + Math.cos(th) * 6);
    },
    txt(a) {
      x.font = `bold ${a.fs}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(a.label, 0, 0);
    }
  };

  const count = Math.min(Math.round(+(get('fxDots') ?? 28) / 3.5), Math.ceil(W / 120) + 2);
  const items = Array.from({ length: count }, (_, i) => {
    const key = ORDER[i % 4], sub = SUB[key], n = used[key]++;
    const kind = sub.pool[n % sub.pool.length];
    return {
      kind, col: sub.col, label: sub.txt[n % sub.txt.length],
      x: (i + Math.random() * .6) / count, y: .5 + (Math.random() - .5) * .3,
      vx: (Math.random() < .5 ? -1 : 1) * (.4 + Math.random() * .6) / 22000, vy: (Math.random() - .5) / 40000,
      s: .85 + Math.random() * .3, al: .42 + Math.random() * .16, fs: 15 + Math.round(Math.random() * 5),
      ph: Math.random() * T, tilt: (Math.random() - .5) * .8, bob: Math.random() * T
    };
  });

  let seen = true, last = performance.now();
  if ('IntersectionObserver' in window) new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(bn);
  (function draw(now) {
    const dt = Math.min(now - last, 50); last = now;
    if (seen) {
      clock += dt * (get('fxSpeed') ?? 100) / 100;
      const v = (get('fxSpeed') ?? 100) / 100;
      x.clearRect(0, 0, W, H);
      for (const a of items) {
        a.x += a.vx * dt * v; a.y += a.vy * dt * v;
        if (a.x < -.12) a.x = 1.12; else if (a.x > 1.12) a.x = -.12;
        const m = Math.min(.45, 38 * a.s / H);          // keep the whole symbol inside the banner
        if (a.y < m) a.y = m; else if (a.y > 1 - m) a.y = 1 - m;
        x.save();
        x.translate(a.x * W, a.y * H + Math.sin(clock / 1400 + a.bob) * 4);
        x.scale(a.s, a.s);
        x.globalAlpha = a.al; x.strokeStyle = x.fillStyle = a.col; x.lineWidth = 1.5; x.lineCap = x.lineJoin = 'round';
        D[a.kind](a);
        x.restore();
      }
    }
    requestAnimationFrame(draw);
  })(performance.now());
})();

// Make taps visible: flash the menu, ripple it, and wait briefly before leaving the page
(() => {
  const css = document.createElement('style');
  css.textContent = `.m>li>a,.dd a{position:relative;overflow:hidden;transition:background-color .2s,color .2s}
  .m>li>a.fx-hit,.dd a.fx-hit{background:#ffd343;color:#1e2933}`;
  document.head.appendChild(css);
  const calm = (matchMedia('(prefers-reduced-motion: reduce)').matches || get('fxMotion') === '0');

  addEventListener('pointerdown', e => {
    const a = e.target.closest('.m>li>a,.dd a');
    if (!a) return;
    a.classList.add('fx-hit');
    setTimeout(() => a.classList.remove('fx-hit'), 400);
    if (calm) return;
    const r = a.getBoundingClientRect(), s = r.width * 2, d = document.createElement('span');
    d.className = 'fx-r';
    d.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    a.appendChild(d);
    setTimeout(() => d.remove(), 500);
  });

  addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || a.target) return;
    if (a.getAttribute('href').startsWith('#') || a.protocol !== location.protocol || a.host !== location.host) return;
    e.preventDefault();
    setTimeout(() => { location.href = a.href; }, 350);
  });
})();

// Appearance chosen on the settings page
(() => {
  let s = '';
  const main = get('fxMain'), acc = get('fxAccent'), rad = get('fxRadius'), size = get('fxSize');
  if (main) s += `header,.bb{background:${main}}.c,.box{border-top-color:${main}}.c h3,.hero h2,.bo{color:${main}}.bo,footer{border-color:${main}}`;
  if (acc) s += `.by{background:${acc}}.logo span,.hb b,.hb span{color:${acc}}.bn{border-bottom-color:${acc}}`;
  if (rad !== null) s += `.by,.bb,.bo,.hb a,.c,.box,.hero,.hb{border-radius:${+rad}px}`;
  if (size) s += `body{zoom:${size / 100}}`;
  if (get('fxTheme') === 'dark') s += 'body{background:#111827;color:#e5e7eb}.hero,.c,.box{background:#1f2937;border-color:#374151;color:#e5e7eb}.hero p,.box p{color:#d1d5db!important}.c h3,.hero h2,.box h3{color:#93c5fd}.bo{color:#93c5fd}';
  if (get('fxRipple') === '0') s += '.fx-r{display:none}';
  const el = document.createElement('style');
  el.textContent = s;
  document.head.appendChild(el);
})();
