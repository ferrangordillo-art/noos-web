const main = document.querySelector('main');
const media = f => 'media/' + f;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const link = w => '#/obra/' + w.id;
const poster = w => w.trailer ? media(w.trailer.replace('.mp4', '-poster.webp')) : media(w.cover);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let cleanup = [];
const works = () => obras.map(loc);

/* ---------- shared pieces ---------- */
const speaker = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="off" d="m16 9 6 6m0-6-6 6"/><path class="on" d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>';
function audioButton(setMuted) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'audio';
  let muted = true;
  const update = () => { b.setAttribute('aria-pressed', String(!muted)); b.innerHTML = speaker + '<span>' + (muted ? t('soundOn') : t('soundOff')) + '</span>'; };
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
  const all = works(), credo = t('credo');
  const picks = ['o', 'marys-room', 'interfase', 'field-recordings-film', 'lo-inaudible'].map(id => all.find(w => w.id === id)).filter(Boolean);
  const title = t('heroTitle').split('|').map(l => '<span>' + l + '</span>').join(' ');
  main.innerHTML =
    '<section class="hero">' + (innerWidth > 900 ? videoTag(media('noos-intro-1080.mp4'), media('noos-intro-1080-poster.webp'), t('reel')) : videoTag(media('noos-intro-720.mp4'), media('noos-intro-poster.webp'), t('reel'))) +
      '<div class="hero-copy"><div><h1>' + title + '</h1><p class="tagline data">' + t('tagline') + '</p></div>' +
      '<div class="hero-side"><span class="tc" aria-hidden="true">REEL 00:00:00</span></div></div></section>' +
    '<section class="noosfera wrap"><div class="entry">' +
        '<h2>Noosfera</h2>' +
        '<p class="etym">' + t('etym') + '</p>' +
        '<p class="def">' + t('def') + '</p>' +
      '</div><p class="credo sr-only">' + credo + '</p><canvas class="ink" aria-hidden="true"></canvas></section>' +
    '<div class="wrap">' +
      '<section class="section works-home"><div class="sectionhead"><h2>' + t('selected') + '</h2><a class="textlink" href="#/portfolio">' + t('allWorks') + '</a></div><ul class="index">' + picks.map(row).join('') + '</ul></section>' +
      '<section class="section"><div class="sectionhead"><h2>' + t('upcoming') + '</h2></div><div class="agenda">' +
        AGENDA[lang].map(d => '<a class="date" href="#/obra/' + d.id + '"><time>' + esc(d.when) + '</time><strong>' + esc(d.what) + '</strong><p>' + esc(d.text) + '</p></a>').join('') + '</div></section>' +
      '<section class="section statement"><h2 class="statement-title">' + t('about') + '</h2><div><p>' + t('studio') + '</p><div class="links"><a class="textlink" href="#/sobre-nosotros">' + t('meetNoos') + '</a><a class="textlink" href="media/noos-dossier.pdf" target="_blank" rel="noopener">' + t('dossier') + '</a></div></div></section>' +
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
  const groups = ['', 'Escena', 'Cine', 'XR e instalación'], label = g => g ? (GROUPS[lang] && GROUPS[lang][g]) || g : t('all');
  main.innerHTML = '<section class="wrap pagetop"><div class="page-title"><h1>' + t('works') + '</h1><span class="data count"></span></div>' +
    '<div class="filters" role="group" aria-label="' + t('filterBy') + '">' + groups.map((g, i) => '<button class="filter" data-group="' + g + '" aria-pressed="' + !i + '">' + label(g) + '</button>').join('') + '</div>' +
    '<ul class="grid" aria-live="polite"></ul></section>';
  const list = main.querySelector('.grid'), count = main.querySelector('.count');
  const show = g => { const items = obras.filter(w => !g || w.group === g).map(loc); list.innerHTML = items.map(w => tile(w, w.cover)).join(''); count.textContent = items.length + ' / ' + obras.length + ' ' + t('worksCount'); };
  main.querySelectorAll('.filter').forEach(b => b.onclick = () => { main.querySelectorAll('.filter').forEach(x => x.setAttribute('aria-pressed', x === b)); show(b.dataset.group); });
  show('');
}

function detail(w) {
  const next = loc(obras[(obras.findIndex(x => x.id === w.id) + 1) % obras.length]);
  const img = (f, i) => '<button class="shot" data-shot="' + i + '" aria-label="' + t('enlarge')(i + 1, w.imgs.length) + '"><img loading="lazy" src="' + media(f) + '" alt=""></button>';
  main.innerHTML = '<article class="wrap pagetop work">' +
    '<p class="crumb"><a href="#/portfolio">' + t('works') + '</a> / ' + esc(w.group) + '</p>' +
    '<h1>' + esc(w.title) + '</h1>' +
    '<p class="facts"><span>' + esc(w.subtitle || w.kind) + '</span><span>' + esc(w.year) + '</span></p>' +
    '<div class="viewer">' + (w.cover ? '<img src="' + media(w.cover) + '" alt="' + esc(w.title) + '">' : '<div class="typographic">' + esc(w.title) + '</div>') + '</div>' +
    '<div class="afterfilm"></div>' +
    '<div class="work-info"><div class="synopsis">' + (w.definition ? '<p class="lede">' + esc(w.definition) + '</p>' : '') + '<p>' + esc(w.text) + '</p></div>' +
    '<dl class="credits"><div><dt>' + t('format') + '</dt><dd>' + esc(w.kind) + '</dd></div>' + w.credits.map(([r, n]) => '<div><dt>' + esc(r.replace(/:$/, '')) + '</dt><dd>' + esc(n) + '</dd></div>').join('') + '</dl></div>' +
    (w.imgs.length ? '<div class="gallery">' + w.imgs.map((f, i) => '<figure>' + img(f, i) + (w.captions[f] ? '<figcaption>' + esc(w.captions[f]) + '</figcaption>' : '') + '</figure>').join('') + '</div>' : '') +
    '<a class="next" href="' + link(next) + '"><span>' + t('nextWork') + '</span><strong>' + esc(next.title) + '</strong></a></article>';
  main.querySelectorAll('[data-shot]').forEach(b => b.onclick = () => lightbox(w, +b.dataset.shot));
  if (!w.videos.length && !w.trailer) return;
  const v = main.querySelector('.viewer'), after = main.querySelector('.afterfilm');
  const clips = w.videos.length ? w.videos : [{ url: '', label: t('trailer') }];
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
    const ext = clip.url ? '<a target="_blank" rel="noopener" href="' + esc(clip.url) + '">' + t('openIn') + (clip.url.includes('youtube') ? 'YouTube' : 'Vimeo') + '</a>' : '';
    after.innerHTML = '<div class="alternate">' + (clips.length > 1 ? clips.map((c, j) => '<button data-clip="' + j + '" aria-pressed="' + (j === i) + '">' + esc(c.label) + '</button>').join('') : '') + '</div>' + ext;
    after.querySelectorAll('[data-clip]').forEach(b => b.onclick = () => play(+b.dataset.clip));
  }
  play(0);
}

function lightbox(w, i) {
  const d = document.createElement('dialog'); d.className = 'lightbox';
  d.innerHTML = '<img alt=""><p class="data count"></p><button class="lb-close">' + t('close') + '</button><button class="lb-prev" aria-label="' + t('prev') + '">‹</button><button class="lb-next" aria-label="' + t('next') + '">›</button>';
  const im = d.querySelector('img'), count = d.querySelector('.count');
  const show = j => { i = (j + w.imgs.length) % w.imgs.length; im.src = media(w.imgs[i]); im.alt = w.title + ', ' + t('image') + ' ' + (i + 1); count.textContent = (i + 1) + ' / ' + w.imgs.length; };
  d.querySelector('.lb-close').onclick = () => d.close();
  d.querySelector('.lb-prev').onclick = () => show(i - 1);
  d.querySelector('.lb-next').onclick = () => show(i + 1);
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  d.addEventListener('close', () => { d.remove(); main.querySelector('[data-shot="' + i + '"]')?.focus(); });
  document.body.append(d); show(i); d.showModal();
}

function about() {
  const A = ABOUT[lang];
  main.innerHTML = '<article class="wrap pagetop">' +
    '<div class="about-intro"><h1>' + t('about') + '</h1><p>' + A.intro + '</p></div>' +
    '<img class="about-wide" src="media/about-4k.webp" alt="' + esc(A.imgAlt) + '">' +
    '<section class="about-body"><h2>' + A.whatTitle + '</h2><div>' + A.what.map(p => '<p>' + p + '</p>').join('') + '</div></section>' +
    '<section class="about-body"><h2>' + A.linesTitle + '</h2><dl class="lines">' + A.lines.map(([x, d]) => '<div><dt>' + x + '</dt><dd>' + d + '</dd></div>').join('') + '</dl></section>' +
    '<section class="bio"><img loading="lazy" src="media/ferran-microfono.webp" alt="' + esc(A.bioAlt) + '"><div>' +
      '<h2>Ferran Gordillo</h2>' +
      '<p class="role">' + A.role + '</p>' + A.bio.map(p => '<p>' + p + '</p>').join('') +
      '<div class="links"><a class="textlink" href="https://drive.google.com/file/d/1Yf2OMT0k8TLIRacNOhRcpHv7469vDT6n/view?usp=sharing" target="_blank" rel="noopener">' + A.links[0] + '</a><a class="textlink" href="media/noos-dossier.pdf" target="_blank" rel="noopener">' + A.links[1] + '</a><a class="textlink" href="mailto:production@wearenoos.com">' + A.links[2] + '</a></div>' +
    '</div></section></article>';
}

/* ---------- router, clock, header ---------- */
function render() {
  cleanup.forEach(f => f && f()); cleanup = [];
  const pathId = (location.pathname.match(/^\/([a-z0-9-]+)\/?$/) || [])[1];
  const route = location.hash.slice(1) || (pathId ? '/obra/' + pathId : ''), raw = obras.find(x => route === '/obra/' + x.id), w = raw && loc(raw);
  chrome();
  const page = w || route === '/portfolio' ? 'portfolio' : route === '/sobre-nosotros' ? 'about' : 'inicio';
  document.querySelectorAll('[data-page]').forEach(a => a.dataset.page === page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (w && location.hash) history.replaceState(null, '', workHref(w.id));
  if (w) detail(w); else if (page === 'portfolio') portfolio(); else if (page === 'about') about(); else home();
  document.title = page === 'inicio' && !w ? 'NOOS · ' + t('homeTitle') : (w ? w.title + ' · ' + (w.subtitle || w.kind) : page === 'portfolio' ? t('works') : t('about')) + ' · NOOS';
  scrollTo(0, 0);
}
// header, footer and language switch follow the chosen language
const langBox = document.createElement('div');
langBox.className = 'lang'; langBox.setAttribute('role', 'group');
langBox.innerHTML = LANGS.map(l => '<button type="button" lang="' + l + '" data-lang="' + l + '">' + LANG_LABEL[l] + '</button>').join('');
document.querySelector('.mast').append(langBox);
langBox.onclick = e => { const b = e.target.closest('[data-lang]'); if (!b || b.dataset.lang === lang) return; setLang(b.dataset.lang); const y = scrollY; render(); scrollTo(0, y); };
function chrome() {
  document.documentElement.lang = lang;
  langBox.setAttribute('aria-label', t('langGroup'));
  langBox.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  const nav = document.querySelector('.mast nav'); nav.setAttribute('aria-label', t('mainNav'));
  nav.querySelector('[data-page="inicio"]').textContent = t('home');
  nav.querySelector('[data-page="portfolio"]').textContent = t('works');
  nav.querySelector('[data-page="about"]').textContent = t('about');
  nav.querySelector('[href="#contacto"]').textContent = t('contact');
  document.querySelector('.wordmark').setAttribute('aria-label', t('logoHome'));
  document.querySelector('.skip').textContent = t('skip');
  document.querySelector('.foot-dossier').textContent = t('footDossier');
  document.querySelector('meta[name="description"]').content = t('metaDesc');
}
const clock = document.querySelector('.clock');
const fmtBCN = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', second: '2-digit' });
setInterval(() => { clock.textContent = 'BCN ' + fmtBCN.format(new Date()); }, 1000);
addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 40), { passive: true });
document.querySelector('.skip').onclick = e => { e.preventDefault(); main.focus(); };
document.querySelectorAll('a[href="#contacto"]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById('contacto').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); });
addEventListener('hashchange', () => { render(); main.focus({ preventScroll: true }); });
// works live at real addresses (/o/, /marys-room/…) so a copied link shares that work's preview
const workHref = id => '/' + id + '/';
function realLinks(root) { root.querySelectorAll('a[href^="#/obra/"]').forEach(a => { a.href = workHref(a.getAttribute('href').slice(7)); a.dataset.spa = ''; }); }
new MutationObserver(() => realLinks(document)).observe(main, { childList: true, subtree: true });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
  const raw = a.getAttribute('href');
  let url;
  if (a.hasAttribute('data-spa')) url = new URL(a.href).pathname;
  else if (raw.startsWith('#/')) url = raw === '#/' ? '/' : '/' + raw;
  else return;
  e.preventDefault();
  if (url !== location.pathname + location.hash) history.pushState(null, '', url);
  render(); main.focus({ preventScroll: true });
});
addEventListener('popstate', () => render());
realLinks(document);
render();
