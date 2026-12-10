const main = document.querySelector('main');
const media = f => 'media/' + f;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const link = w => '#/obra/' + w.id;
const poster = w => w.trailer ? media(w.trailer.replace('.mp4', '-poster.webp')) : media(w.cover);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const studio = 'Somos una productora híbrida de Barcelona. Trabajamos entre el teatro, el cine y la realidad extendida para contar historias que se viven dentro y fuera de la pantalla.';
const credo = 'Creamos ficción para explorar lo (im)posible,\ny tecnología para hacerlo realidad.';
let cleanup = [];

const agenda = [
  { when: '3 y 4 de febrero de 2027', what: 'ISE Spark, Barcelona', text: 'Primera presentación pública de O, en proceso de creación, dentro de Integrated Systems Europe.', id: 'o' },
  { when: 'Diciembre de 2026', what: 'NUMIX LAB', text: 'Conferencia-performance de cierre sobre artes escénicas expandidas, con INTER:FASE en directo.', id: 'interfase' }
];

/* ---------- shared pieces ---------- */
const speaker = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="off" d="m16 9 6 6m0-6-6 6"/><path class="on" d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>';
function audioButton(setMuted) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'audio';
  let muted = true;
  const update = () => { b.setAttribute('aria-pressed', String(!muted)); b.innerHTML = speaker + '<span>' + (muted ? 'Activar sonido' : 'Silenciar') + '</span>'; };
  b.onclick = () => { muted = !muted; setMuted(muted); update(); };
  update();
  return b;
}
function videoTag(src, posterSrc, label) {
  return '<video ' + (still ? '' : 'autoplay ') + 'muted loop playsinline preload="metadata" poster="' + posterSrc + '" src="' + src + '" aria-label="' + esc(label) + '"></video>';
}
const fmt = s => [s / 3600, (s / 60) % 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');

const card = f => media('cards/' + f.replace(/\.(jpe?g|png|webp)$/, '.webp'));
function row(w) {
  const img = card(w.homeCover || w.cover);
  return '<li><a class="row" href="' + link(w) + '" data-peek="' + img + '">' +
    '<img class="thumb" loading="lazy" src="' + img + '" alt="">' +
    '<h3>' + esc(w.title) + '</h3><span class="meta"><span>' + esc(w.subtitle || w.kind) + '</span><span>' + esc(w.year.split(' · ')[0]) + '</span></span></a></li>';
}
function workIndex(el) {
  // a floating viewfinder shows the work's image under the pointer
  if (matchMedia('(hover: none)').matches) return;
  const peek = document.createElement('div'); peek.className = 'peek'; peek.innerHTML = '<img alt="">';
  document.body.append(peek);
  const img = peek.firstChild;
  let x = 0, y = 0, px = 0, py = 0, raf = 0;
  const follow = () => { px += (x - px) * .18; py += (y - py) * .18; peek.style.left = px + 'px'; peek.style.top = py + 'px'; raf = requestAnimationFrame(follow); };
  el.addEventListener('pointerover', e => { const a = e.target.closest('[data-peek]'); if (!a) return; if (img.getAttribute('src') !== a.dataset.peek) img.src = a.dataset.peek; peek.classList.add('show'); el.classList.add('dim'); });
  el.addEventListener('pointerleave', () => { peek.classList.remove('show'); el.classList.remove('dim'); });
  el.addEventListener('pointermove', e => { x = e.clientX + innerWidth * .12; y = e.clientY; if (!raf) { px = x; py = y; follow(); } });
  cleanup.push(() => { cancelAnimationFrame(raf); peek.remove(); });
}
function tile(w, img, feature) {
  return '<li' + (feature ? ' class="feature"' : '') + '><a class="tile" href="' + link(w) + '">' +
    '<span class="frame"><img loading="lazy" src="' + card(img) + '" alt=""></span>' +
    '<span class="caption"><h3>' + esc(w.title) + '</h3><span class="meta">' + esc(w.subtitle || w.kind) + '</span><span class="year">' + esc(w.year.split(' · ')[0]) + '</span></span></a></li>';
}

/* ---------- pages ---------- */
function home() {
  const picks = ['o', 'marys-room', 'interfase', 'field-recordings-film', 'lo-inaudible'].map(id => obras.find(w => w.id === id)).filter(Boolean);
  main.innerHTML =
    '<section class="hero">' + (innerWidth > 900 ? videoTag(media('noos-intro-1080.mp4'), media('noos-intro-1080-poster.webp'), 'Reel de NOOS 2026') : videoTag(media('noos-intro-720.mp4'), media('noos-intro-poster.webp'), 'Reel de NOOS 2026')) +
      '<div class="hero-copy"><div><h1>Nuestra realidad es la ficción.</h1><p class="tagline data">/ ARTES ESCÉNICAS EXPANDIDAS / XR / AUDIOVISUAL /</p></div>' +
      '<div class="hero-side"><span class="tc" aria-hidden="true">REEL 00:00:00</span></div></div></section>' +
    '<section class="noosfera wrap"><div class="entry">' +
        '<h2>Noosfera</h2>' +
        '<p class="etym">Del griego <i>nóos</i>, mente, y <i>sphaira</i>, esfera.</p>' +
        '<p class="def">La dimensión universal del pensamiento, los imaginarios y los sueños.</p>' +
      '</div><p class="credo sr-only">' + credo + '</p><canvas class="ink" aria-hidden="true"></canvas></section>' +
    '<div class="wrap">' +
      '<section class="section works-home"><div class="sectionhead"><h2>Obras seleccionadas</h2><a class="textlink" href="#/portfolio">Todas las obras</a></div><ul class="index">' + picks.map(row).join('') + '</ul></section>' +
      '<section class="section"><div class="sectionhead"><h2>Próximas fechas</h2></div><div class="agenda">' +
        agenda.map(d => '<a class="date" href="#/obra/' + d.id + '"><time>' + esc(d.when) + '</time><strong>' + esc(d.what) + '</strong><p>' + esc(d.text) + '</p></a>').join('') + '</div></section>' +
      '<section class="section statement"><h2 class="statement-title">Sobre nosotros</h2><div><p>' + studio + '</p><div class="links"><a class="textlink" href="#/sobre-nosotros">Conocer NOOS</a><a class="textlink" href="media/noos-dossier.pdf" target="_blank" rel="noopener">Descargar dossier</a></div></div></section>' +
    '</div>';
  const hero = main.querySelector('.hero'), video = hero.querySelector('video'), tc = hero.querySelector('.tc');
  hero.querySelector('.hero-side').prepend(audioButton(m => { video.muted = m; if (!m && video.paused) video.play().catch(() => {}); }));
  const tick = () => { tc.textContent = 'REEL ' + fmt(video.currentTime || 0); };
  video.addEventListener('timeupdate', tick);
  // the credo is written in particles; without WebGL it stays as plain text
  const ink = main.querySelector('.ink');
  if (window.mountInk) cleanup.push(window.mountInk(ink, credo));
  if (!window.mountInk || !ink.isConnected) { ink.remove(); main.querySelector('.credo').classList.remove('sr-only'); }
  workIndex(main.querySelector('.index'));
}

function portfolio() {
  const groups = ['Todas', 'Escena', 'Cine', 'XR e instalación'];
  main.innerHTML = '<section class="wrap pagetop"><div class="page-title"><h1>Obras</h1><span class="data count"></span></div>' +
    '<div class="filters" role="group" aria-label="Filtrar por disciplina">' + groups.map((g, i) => '<button class="filter" aria-pressed="' + !i + '">' + g + '</button>').join('') + '</div>' +
    '<ul class="grid" aria-live="polite"></ul></section>';
  const list = main.querySelector('.grid'), count = main.querySelector('.count');
  const show = g => { const items = obras.filter(w => g === 'Todas' || w.group === g); list.innerHTML = items.map(w => tile(w, w.cover)).join(''); count.textContent = items.length + ' / ' + obras.length + ' OBRAS'; };
  main.querySelectorAll('.filter').forEach(b => b.onclick = () => { main.querySelectorAll('.filter').forEach(x => x.setAttribute('aria-pressed', x === b)); show(b.textContent); });
  show('Todas');
}

function detail(w) {
  const next = obras[(obras.indexOf(w) + 1) % obras.length];
  const img = (f, i) => '<button class="shot" data-shot="' + i + '" aria-label="Ampliar imagen ' + (i + 1) + ' de ' + w.imgs.length + '"><img loading="lazy" src="' + media(f) + '" alt=""></button>';
  main.innerHTML = '<article class="wrap pagetop work">' +
    '<p class="crumb"><a href="#/portfolio">Obras</a> / ' + esc(w.group) + '</p>' +
    '<h1>' + esc(w.title) + '</h1>' +
    '<p class="facts"><span>' + esc(w.subtitle || w.kind) + '</span><span>' + esc(w.year) + '</span></p>' +
    '<div class="viewer">' + (w.cover ? '<img src="' + media(w.cover) + '" alt="' + esc(w.title) + '">' : '<div class="typographic">' + esc(w.title) + '</div>') + '</div>' +
    '<div class="afterfilm"></div>' +
    '<div class="work-info"><div class="synopsis">' + (w.definition ? '<p class="lede">' + esc(w.definition) + '</p>' : '') + '<p>' + esc(w.text) + '</p></div>' +
    '<dl class="credits"><div><dt>Formato</dt><dd>' + esc(w.kind) + '</dd></div>' + w.credits.map(([r, n]) => '<div><dt>' + esc(r.replace(/:$/, '')) + '</dt><dd>' + esc(n) + '</dd></div>').join('') + '</dl></div>' +
    (w.imgs.length ? '<div class="gallery">' + w.imgs.map((f, i) => '<figure>' + img(f, i) + (w.captions[f] ? '<figcaption>' + esc(w.captions[f]) + '</figcaption>' : '') + '</figure>').join('') + '</div>' : '') +
    '<a class="next" href="' + link(next) + '"><span>Siguiente obra</span><strong>' + esc(next.title) + '</strong></a></article>';
  main.querySelectorAll('[data-shot]').forEach(b => b.onclick = () => lightbox(w, +b.dataset.shot));
  if (!w.videos.length && !w.trailer) return;
  const v = main.querySelector('.viewer'), after = main.querySelector('.afterfilm');
  const clips = w.videos.length ? w.videos : [{ url: '', label: 'Tráiler' }];
  function play(i) {
    const clip = clips[i], local = i === 0 && w.trailer;
    if (local) {
      // 1080p on large screens, 720p on phones
      v.innerHTML = videoTag(media(w.trailer.replace('.mp4', innerWidth > 900 ? '-1080.mp4' : '-720.mp4')), poster(w), w.title + ', ' + clip.label);
      const video = v.querySelector('video');
      video.addEventListener('loadedmetadata', () => { v.style.aspectRatio = video.videoWidth + ' / ' + video.videoHeight; }, { once: true });
      v.append(audioButton(m => { video.muted = m; if (!m && video.paused) video.play().catch(() => {}); }));
    } else {
      const url = new URL(clip.url), yt = url.hostname.includes('youtube'), id = yt ? url.searchParams.get('v') : url.pathname.slice(1);
      const src = yt ? 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&mute=1&playsinline=1&rel=0' : 'https://player.vimeo.com/video/' + id + '?autoplay=1&muted=1';
      v.style.aspectRatio = '16 / 9';
      v.innerHTML = '<iframe title="' + esc(w.title + ', ' + clip.label) + '" src="' + src + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    }
    const ext = clip.url ? '<a target="_blank" rel="noopener" href="' + esc(clip.url) + '">Abrir en ' + (clip.url.includes('youtube') ? 'YouTube' : 'Vimeo') + '</a>' : '';
    after.innerHTML = '<div class="alternate">' + (clips.length > 1 ? clips.map((c, j) => '<button data-clip="' + j + '" aria-pressed="' + (j === i) + '">' + esc(c.label) + '</button>').join('') : '') + '</div>' + ext;
    after.querySelectorAll('[data-clip]').forEach(b => b.onclick = () => play(+b.dataset.clip));
  }
  play(0);
}

function lightbox(w, i) {
  const d = document.createElement('dialog'); d.className = 'lightbox';
  d.innerHTML = '<img alt=""><p class="data count"></p><button class="lb-close">Cerrar</button><button class="lb-prev" aria-label="Imagen anterior">‹</button><button class="lb-next" aria-label="Imagen siguiente">›</button>';
  const im = d.querySelector('img'), count = d.querySelector('.count');
  const show = j => { i = (j + w.imgs.length) % w.imgs.length; im.src = media(w.imgs[i]); im.alt = w.title + ', imagen ' + (i + 1); count.textContent = (i + 1) + ' / ' + w.imgs.length; };
  d.querySelector('.lb-close').onclick = () => d.close();
  d.querySelector('.lb-prev').onclick = () => show(i - 1);
  d.querySelector('.lb-next').onclick = () => show(i + 1);
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  d.addEventListener('close', () => { d.remove(); main.querySelector('[data-shot="' + i + '"]')?.focus(); });
  document.body.append(d); show(i); d.showModal();
}

function about() {
  const lines = [
    ['Escena contemporánea', 'Dramaturgias originales sobre la identidad en el mundo digital, la creación mediática de la realidad y la relación entre cuerpo, imagen y tecnología.'],
    ['Escena interactiva', 'Live cinema, intérpretes que animan avatares y entornos virtuales que responden en tiempo real.'],
    ['Escena virtual', 'Obras de realidad virtual y mixta en las que el público comparte el espacio con los intérpretes.'],
    ['Audiovisual', 'Cortometrajes, películas y piezas de danza para la cámara que nacen de la misma investigación escénica.']
  ];
  main.innerHTML = '<article class="wrap pagetop">' +
    '<div class="about-intro"><h1>Sobre nosotros</h1><p>NOOS es una productora híbrida de Barcelona dedicada a nuevas formas de experiencia entre las artes escénicas, el audiovisual y las tecnologías inmersivas.</p></div>' +
    '<img class="about-wide" src="media/about-4k.webp" alt="Escena de Mary’s Room con intérpretes y pantallas">' +
    '<section class="about-body"><h2>Qué hacemos</h2><div>' +
      '<p>Desarrollamos espectáculos inmersivos, experiencias XR y VR, producciones audiovisuales y proyectos híbridos en los que el mundo físico y el digital conviven. Nuestras historias nacen de un presente atravesado por la ciencia, la transformación digital y las nuevas maneras de entender y experimentar la realidad.</p>' +
      '<p>Para nosotros la tecnología no es un recurso complementario, sino un lenguaje dramatúrgico. Una cámara en directo puede prestar su mirada al público, un actor puede dar vida a un avatar en tiempo real y un visor puede situar al espectador dentro de una realidad inestable. Por eso el espectador está en el centro: su presencia, su percepción y su capacidad de interacción forman parte de la obra.</p>' +
      '<p>Las artes escénicas buscan nuevos públicos y nuevos entornos. El sector tecnológico tiene herramientas muy potentes, como la captura de movimiento, la realidad mixta o los entornos virtuales, que necesitan relatos. NOOS trabaja en ese cruce: creamos obras para teatros y festivales, espacios inmersivos y museos, y ofrecemos a nuestros socios tecnológicos un laboratorio real donde sus herramientas se ponen al servicio de una historia.</p>' +
      '<p>El nombre viene de <i>noosfera</i>, del griego <i>nóos</i> (mente) y <i>sphaira</i> (esfera): la dimensión universal del pensamiento, los imaginarios y los sueños. Creamos ficción para explorar lo (im)posible, y tecnología para hacerlo realidad.</p>' +
    '</div></section>' +
    '<section class="about-body"><h2>Líneas de trabajo</h2><dl class="lines">' + lines.map(([t, d]) => '<div><dt>' + t + '</dt><dd>' + d + '</dd></div>').join('') + '</dl></section>' +
    '<section class="bio"><img loading="lazy" src="media/ferran-microfono.webp" alt="Ferran Gordillo hablando con un micrófono"><div>' +
      '<h2>Ferran Gordillo</h2>' +
      '<p class="role">Director escénico y audiovisual, dramaturgo y creador XR. Fundador y director artístico de NOOS.</p>' +
      '<p>Trabaja en la intersección entre las artes escénicas, el cine y la tecnología en tiempo real. Con live cinema, realidad extendida, captura de movimiento y entornos virtuales interactivos, crea experiencias híbridas en las que la tecnología forma parte de la dramaturgia para explorar la percepción, la identidad y la construcción de la realidad.</p>' +
      '<p>Escribe, dirige y monta sus obras, y diseña sus entornos 3D y sus avatares. Antes de NOOS cofundó y dirigió la compañía Uku’Pacha (2021–2025). Su trabajo se ha presentado en Londres, Berlín, Múnich, Leipzig, Helsinki, Zaragoza y Barcelona. <i>Field Recordings from Oblivion</i> recibió el premio al Mejor Cortometraje Internacional en Choreoscope 2026, y su libro <i>Enso</i>, el primer premio del XI Premio Internacional de Literatura Experimental.</p>' +
      '<div class="links"><a class="textlink" href="https://drive.google.com/file/d/1Yf2OMT0k8TLIRacNOhRcpHv7469vDT6n/view?usp=sharing" target="_blank" rel="noopener">Dossier de Ferran Gordillo</a><a class="textlink" href="media/noos-dossier.pdf" target="_blank" rel="noopener">Dossier de NOOS (PDF)</a><a class="textlink" href="mailto:production@wearenoos.com">Escribir a NOOS</a></div>' +
    '</div></section></article>';
}

/* ---------- router, clock, header ---------- */
function render() {
  cleanup.forEach(f => f && f()); cleanup = [];
  const route = location.hash.slice(1), w = obras.find(x => route === '/obra/' + x.id);
  const page = w || route === '/portfolio' ? 'portfolio' : route === '/sobre-nosotros' ? 'about' : 'inicio';
  document.querySelectorAll('[data-page]').forEach(a => a.dataset.page === page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (w) detail(w); else if (page === 'portfolio') portfolio(); else if (page === 'about') about(); else home();
  document.title = (w ? w.title : page === 'portfolio' ? 'Obras' : page === 'about' ? 'Sobre nosotros' : 'Escena, cine y XR') + ' · NOOS';
  scrollTo(0, 0);
}
const clock = document.querySelector('.clock');
const fmtBCN = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', second: '2-digit' });
setInterval(() => { clock.textContent = 'BCN ' + fmtBCN.format(new Date()); }, 1000);
addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 40), { passive: true });
document.querySelector('.skip').onclick = e => { e.preventDefault(); main.focus(); };
document.querySelectorAll('a[href="#contacto"]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById('contacto').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); });
addEventListener('hashchange', () => { render(); main.focus({ preventScroll: true }); });
render();
