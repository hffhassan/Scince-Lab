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
  

  // Moving molecules behind the page banner
  const bn = document.querySelector('.bn');
  if (!bn || calm) return;
  const c = document.createElement('canvas'), x = c.getContext('2d');
  bn.prepend(c);
  const size = () => { c.width = bn.clientWidth; c.height = bn.clientHeight; };
  size(); addEventListener('resize', size);
  const p = Array.from({ length: +(get('fxDots') ?? 28) }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) / 1500, vy: (Math.random() - .5) / 900 }));
  (function draw() {
    x.clearRect(0, 0, c.width, c.height);
    p.forEach((a, i) => {
      const v = (get('fxSpeed') ?? 100) / 100;
      a.x += a.vx * v; a.y += a.vy * v;
      if (a.x < 0 || a.x > 1) a.vx *= -1;
      if (a.y < 0 || a.y > 1) a.vy *= -1;
      const ax = a.x * c.width, ay = a.y * c.height;
      x.fillStyle = get('fxAccent') || '#ffd343';
      x.beginPath(); x.arc(ax, ay, 3, 0, 7); x.fill();
      p.slice(i + 1).forEach(q => {
        const qx = q.x * c.width, qy = q.y * c.height, d = Math.hypot(ax - qx, ay - qy);
        if (d < 110) {
          x.strokeStyle = `rgba(255,255,255,${(1 - d / 110) * .3})`;
          x.beginPath(); x.moveTo(ax, ay); x.lineTo(qx, qy); x.stroke();
        }
      });
    });
    requestAnimationFrame(draw);
  })();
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
