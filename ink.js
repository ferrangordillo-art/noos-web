// A sentence written in ink particles that can be moved (raw WebGL, no libraries).
// The text is drawn with the site's own type on a hidden canvas and sampled into points.
// Every point has a velocity and a spring back to its place in the letters: the pointer
// pushes and drags the ink, a click blows it apart, and it always finds its way back.
window.mountInk = function (canvas, text) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) { canvas.remove(); return () => {}; }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const vs = `
    attribute vec4 p;       // clip x, y, size (css px), alpha
    attribute float kind;   // 0 point, 1 plus, 2 cross, 3 ring, 4 slash
    uniform float dpr;
    varying float a, s;
    void main(){
      gl_Position = vec4(p.xy, 0., 1.);
      gl_PointSize = p.z * dpr;
      a = p.w; s = kind;
    }`;
  const fs = `
    precision mediump float;
    varying float a, s;
    void main(){
      vec2 c = gl_PointCoord - .5;
      float m;
      if (s < .5) m = smoothstep(.5, .1, length(c));
      else {
        float lw = .07, r = length(c);
        vec2 d = (s > 1.5 && s < 2.5) ? vec2(c.x + c.y, c.x - c.y) * .7071 : c;
        if (s < 2.5) m = step(min(abs(d.x), abs(d.y)), lw) * step(max(abs(d.x), abs(d.y)), .42);
        else if (s < 3.5) m = step(abs(r - .34), lw);
        else m = step(abs(c.x + c.y) * .7071, lw) * step(r, .42);
      }
      vec3 col = s < .5 ? vec3(.80, .88, .94) : vec3(.62, .80, .92);
      gl_FragColor = vec4(col, a * m);
    }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return () => {}; }
  gl.useProgram(prog);
  const uD = gl.getUniformLocation(prog, 'dpr');
  const locP = gl.getAttribLocation(prog, 'p'), locK = gl.getAttribLocation(prog, 'kind');
  const pbuf = gl.createBuffer(), kbuf = gl.createBuffer();
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

  // positions live in units of half the canvas width: x in [-1, 1], y in [-asp, asp]
  let n = 0, home, scat, kind, ox, oy, vx, vy, out, asp = .3, dot = 2, builtFor = 0;
  let raf = 0, visible = false, last = performance.now(), t = 0, form = still ? 1 : 0, started = still;
  const ptr = { x: 9, y: 9, vx: 0, vy: 0, on: 0, t: -1e9 }, pulses = [];

  function build() {
    // the canvas bleeds past the text on every side, so pushed ink has room to fly
    const W = canvas.clientWidth;
    if (!W || W === builtFor) return;
    builtFor = W;
    const bleedX = parseFloat(getComputedStyle(canvas).getPropertyValue('--bleed')) || 0, TW = W - bleedX * 2;
    // set the type: as large as fits, wrapped on whole words
    const font = s => '400 ' + s + 'px Newsreader, Georgia, serif';
    const g = document.createElement('canvas').getContext('2d');
    const size = Math.max(28, Math.min(62, TW / 15.5)), lines = [];
    g.font = font(size);
    for (const para of text.split('\n')) {          // a newline in the text always breaks the line
      let line = '';
      for (const word of para.trim().split(' ')) {
        const tryLine = line ? line + ' ' + word : word;
        if (g.measureText(tryLine).width > TW * .98 && line) { lines.push(line); line = word; } else line = tryLine;
      }
      lines.push(line);
    }
    const lh = size * 1.12, TH = Math.ceil(lines.length * lh + size * .5), bleedY = Math.round(size * 1.8), H = TH + bleedY * 2;
    canvas.style.height = H + 'px';
    canvas.style.marginBlock = -bleedY + 'px';
    asp = H / W;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    x.font = font(size); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    lines.forEach((l, i) => x.fillText(l, W / 2, bleedY + size * 1.02 + i * lh));
    const px = x.getImageData(0, 0, W, H).data;
    // sample the ink; the grid step keeps the count near a budget that suits the screen
    let ink = 0; for (let i = 3; i < px.length; i += 4) if (px[i] > 110) ink++;
    const budget = W < 600 ? 7000 : 14000, stepPx = Math.max(1, Math.sqrt(ink / budget));
    const pts = [];
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let yy = 0; yy < H; yy += stepPx) for (let xx = 0; xx < W; xx += stepPx) {
      const jx = Math.min(W - 1, xx + rnd() * stepPx), jy = Math.min(H - 1, yy + rnd() * stepPx), a = px[((jy | 0) * W + (jx | 0)) * 4 + 3];
      if (a > 110) pts.push(jx, jy, a / 255);
    }
    n = pts.length / 3;
    dot = Math.max(2, stepPx * 1.7);
    home = new Float32Array(n * 3); scat = new Float32Array(n * 2); kind = new Float32Array(n);
    ox = new Float32Array(n); oy = new Float32Array(n); vx = new Float32Array(n); vy = new Float32Array(n);
    out = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      home[i * 3] = pts[i * 3] / W * 2 - 1;
      home[i * 3 + 1] = asp - pts[i * 3 + 1] / W * 2;
      home[i * 3 + 2] = .55 + .45 * pts[i * 3 + 2];
      const th = rnd() * 6.283, r = .2 + rnd() * .9;               // a loose cloud before the words gather
      scat[i * 2] = Math.cos(th) * r * 1.1; scat[i * 2 + 1] = Math.sin(th) * r * asp * 1.6;
      kind[i] = rnd() < .008 ? 1 + Math.floor(rnd() * 4) : 0;       // a few viewfinder signs among the ink
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, kbuf); gl.bufferData(gl.ARRAY_BUFFER, kind, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locK); gl.vertexAttribPointer(locK, 1, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferData(gl.ARRAY_BUFFER, out, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(locP); gl.vertexAttribPointer(locP, 4, gl.FLOAT, false, 0, 0);
  }

  function step(dt, real) {
    t += dt;
    if (started && form < 1) form = Math.min(1, form + real / 2);   // real time, so slow screens still gather
    const f0 = form * form * (3 - 2 * form);
    ptr.on += ((performance.now() - ptr.t < 1200 ? 1 : 0) - ptr.on) * .1;
    ptr.vx *= .9; ptr.vy *= .9;
    const R2 = .02, live = ptr.on > .02, inv = 1 / asp;
    for (let j = pulses.length - 1; j >= 0; j--) if ((pulses[j].age += dt) > .9) pulses.splice(j, 1);
    for (let i = 0; i < n; i++) {
      const i3 = i * 3, i4 = i * 4;
      let x = home[i3], y = home[i3 + 1];
      x += Math.sin(t * .9 + y * 40) * .0012; y += Math.sin(t * .8 + x * 37) * .0012;   // the ink shivers slightly
      if (f0 < 1) {
        const e = Math.min(1, Math.max(0, f0 * 1.6 - (i % 89) / 89 * .6)), gg = e * e * (3 - 2 * e);
        x = scat[i * 2] + (x - scat[i * 2]) * gg; y = scat[i * 2 + 1] + (y - scat[i * 2 + 1]) * gg;
      }
      let ax = -14 * ox[i] - 4.2 * vx[i], ay = -14 * oy[i] - 4.2 * vy[i];
      const qx = x + ox[i], qy = y + oy[i];
      if (live) {
        const dx = qx - ptr.x, dy = qy - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const f = (1 - d2 / R2) * ptr.on, d = Math.sqrt(d2) + 1e-4;
          ax += dx / d * 5 * f + ptr.vx * 6 * f;
          ay += dy / d * 5 * f + ptr.vy * 6 * f;
        }
      }
      for (const p of pulses) {
        const dx = qx - p.x, dy = qy - p.y, d = Math.sqrt(dx * dx + dy * dy) + 1e-4, front = p.age * 1.2;
        const f = Math.exp(-((d - front) * (d - front)) / .006) * (1 - p.age);
        ax += dx / d * 30 * f; ay += dy / d * 30 * f;
      }
      vx[i] += ax * dt; vy[i] += ay * dt; ox[i] += vx[i] * dt; oy[i] += vy[i] * dt;
      const sp = Math.min(1, Math.hypot(vx[i], vy[i]) * 3), sign = kind[i] > 0;
      out[i4] = qx; out[i4 + 1] = qy * inv;
      out[i4 + 2] = dot * (sign ? 5 : 1);
      out[i4 + 3] = home[i3 + 2] * (.35 + .65 * f0) * (sign ? .8 : 1) + sp * .3;
    }
  }
  function draw() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.viewport(0, 0, W, H);
    gl.uniform1f(uD, dpr);
    gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, out);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, n);
  }
  function loop(now = performance.now()) {
    cancelAnimationFrame(raf);
    if (!n) return;
    const real = Math.min(.25, Math.max(0, (now - last) / 1000)), dt = Math.min(1 / 30, real); last = now;
    step(still ? 0 : dt, still ? 0 : real);
    draw();
    if (!still && visible && !document.hidden) raf = requestAnimationFrame(loop);
  }

  // runs only while the canvas is on screen; the words gather once most of it is in view
  const check = () => {
    const r = canvas.getBoundingClientRect(), vis = r.bottom > 0 && r.top < innerHeight;
    if (vis && r.top < innerHeight - r.height * .8) started = true;
    if (vis !== visible) { visible = vis; last = performance.now(); loop(); }
  };
  const local = e => { const b = canvas.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 2 - 1, asp - (e.clientY - b.top) / b.width * 2]; };
  const onMove = e => {
    const [x, y] = local(e), now = performance.now();
    if (Math.abs(x) > 1.2 || Math.abs(y) > asp + .2) return;
    const dt = Math.max(8, now - ptr.t) / 1000;
    if (now - ptr.t < 200) { ptr.vx += ((x - ptr.x) / dt - ptr.vx) * .5; ptr.vy += ((y - ptr.y) / dt - ptr.vy) * .5; } else { ptr.vx = ptr.vy = 0; }
    ptr.vx = Math.max(-5, Math.min(5, ptr.vx)); ptr.vy = Math.max(-5, Math.min(5, ptr.vy));
    ptr.x = x; ptr.y = y; ptr.t = now;
  };
  const onDown = e => { const [x, y] = local(e); pulses.push({ x, y, age: 0 }); ptr.x = x; ptr.y = y; ptr.t = performance.now(); };
  const onVis = () => { if (!document.hidden) { last = performance.now(); loop(); } };
  let rt = 0;
  const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { build(); check(); loop(); }, 150); };

  const io = new IntersectionObserver(check);
  io.observe(canvas);
  addEventListener('scroll', check, { passive: true });
  if (!still) { addEventListener('pointermove', onMove); canvas.addEventListener('pointerdown', onDown); }
  document.addEventListener('visibilitychange', onVis);
  addEventListener('resize', onResize);
  // wait for the web font so the particles follow the real letters
  (document.fonts ? document.fonts.load('400 60px Newsreader').catch(() => {}) : Promise.resolve()).then(() => {
    build(); canvas.classList.add('ready'); check(); loop();
  });
  return () => { cancelAnimationFrame(raf); io.disconnect(); clearTimeout(rt); removeEventListener('scroll', check); removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onDown); document.removeEventListener('visibilitychange', onVis); removeEventListener('resize', onResize); };
};
