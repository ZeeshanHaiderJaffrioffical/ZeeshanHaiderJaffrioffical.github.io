const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target.id === 'stats') counters(); }
}), { threshold: .12 });
const reveal = (nodes) => [...nodes].forEach((n, i) => { n.style.transitionDelay = Math.min(i % 12, 8) * 40 + 'ms'; io.observe(n); });
document.querySelectorAll('.reveal').forEach(n => io.observe(n));

window.addEventListener('scroll', () => {
  const h = document.documentElement;
  $('#progress').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
}, { passive: true });

/* ---------- counters, quotes, hijri ---------- */
function counters() {
  document.querySelectorAll('.stats b').forEach(b => {
    const to = +b.dataset.to; if (reduce) return b.textContent = to;
    const t0 = performance.now();
    (function step(t) { const p = Math.min((t - t0) / 1400, 1); b.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0);
  });
}
const QUOTES = [
  'Dushman se sab se behtareen intiqam yeh hai ke apne aap ko behtar bana lo.',
  'Sab se bara gunah woh hai jis ko karne wala chhota samjhe.',
  'Dost tumhein burai se rokta hai aur dushman burai ki taraf bulata hai.',
  'Ilm rasta dikhata hai, aur amal manzil tak pahunchata hai.'
];
let qi = 0; const q = $('#quote'); q.textContent = '“' + QUOTES[0] + '”';
setInterval(() => { q.style.opacity = 0; setTimeout(() => { qi = (qi + 1) % QUOTES.length; q.textContent = '“' + QUOTES[qi] + '”'; q.style.opacity = 1; }, 800); }, 7000);
try { $('#hijri').textContent = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()) + ' (taqreeban)'; } catch {}

/* ---------- embers canvas ---------- */
(function embers() {
  const c = $('#embers'); if (reduce || !c.getContext) return;
  const g = c.getContext('2d'); let W, H, ps = [], run = true;
  const size = () => { W = c.width = c.offsetWidth; H = c.height = c.offsetHeight; };
  const mk = () => ({ x: Math.random() * W, y: H + Math.random() * 60, r: Math.random() * 1.8 + .4, v: Math.random() * .5 + .2, d: Math.random() * 6, a: Math.random() * .6 + .2 });
  size(); addEventListener('resize', size);
  ps = Array.from({ length: 70 }, () => { const p = mk(); p.y = Math.random() * H; return p; });
  new IntersectionObserver(e => run = e[0].isIntersecting).observe(c);
  (function draw(t) {
    if (run) {
      g.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.y -= p.v; p.x += Math.sin(t / 1500 + p.d) * .3;
        if (p.y < -10) Object.assign(p, mk());
        g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fillStyle = `rgba(212,175,106,${p.a * (p.y / H + .2)})`; g.shadowBlur = 8; g.shadowColor = '#d4af6a'; g.fill();
      }
    }
    requestAnimationFrame(draw);
  })(0);
})();

/* ---------- audio ---------- */
const A = window.AUDIO, albums = A.albums;
const tracks = A.tracks.map(([a, title, id, file, artist]) => ({ a, title, id, file, artist, key: a + '|' + title }));
const alb = n => albums.find(x => x.n === n);
const base = t => `https://www.dropbox.com/s/${t.id}/${t.file}`;
const pad = n => String(n).padStart(2, '0');
const kalamUrl = t => { const f = (window.TRACK_KALAM || {})[t.title]; return f && 'https://zeeshanhaider.com.pk/themes/pdfs/kalam/' + encodeURIComponent(f) + '.pdf'; };
$('#statTracks').dataset.to = tracks.length;

let albumFilter = 0, shownT = 40, queue = [], qpos = -1, current = null;
const au = new Audio(); au.preload = 'none';
const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';

function filtered() {
  const s = $('#search').value.trim().toLowerCase();
  return tracks.filter(t => (!albumFilter || t.a === albumFilter) && (!s || t.title.toLowerCase().includes(s)));
}
function row(t, list, i) {
  const eq = el('div', { className: 'eq' }, el('i'), el('i'), el('i'), el('i'));
  const btn = el('button', { className: 'play', textContent: '▶', ariaLabel: 'Sunein: ' + t.title, onclick: () => playAt(list, i) });
  const acts = el('div', { className: 'acts' });
  const k = kalamUrl(t); if (k) acts.append(el('a', { className: 'btn kal', href: k, target: '_blank', rel: 'noopener', textContent: 'Kalam' }));
  if (t.id) acts.append(el('a', { className: 'btn', href: base(t) + '?dl=1', textContent: '⬇ MP3' }));
  const a = alb(t.a);
  const r = el('div', { className: 'row' + (current === t.key ? ' playing' : '') }, btn,
    el('div', { className: 't' }, el('b', { textContent: t.title }), el('small', { textContent: `Album ${pad(t.a)} · ${a.year}${t.artist !== 'Zeeshan Haider' ? ' · ' + t.artist : ''}` })), eq, acts);
  r.dataset.key = t.key; return r;
}
function renderTracks() {
  const list = filtered();
  const rows = list.slice(0, shownT).map((t, i) => row(t, list, i));
  $('#tracks').replaceChildren(...(rows.length ? rows : [el('p', { className: 'center', textContent: 'Koi noha nahi mila.' })]));
  $('#moreTracks').hidden = list.length <= shownT;
  reveal(rows);
}
function playAt(list, i) {
  const t = list[i];
  if (current === t.key) return toggle();
  queue = list; qpos = i; current = t.key;
  au.src = base(t) + '?raw=1'; au.play().catch(() => {});
  $('#bt').textContent = t.title; $('#bm').textContent = `Album ${pad(t.a)} · ${alb(t.a).year}`;
  $('#bdl').href = base(t) + '?dl=1'; $('#bar').hidden = false; document.body.classList.add('hasbar');
  mark();
}
function toggle() { au.paused ? au.play().catch(() => {}) : au.pause(); }
function step(d) { if (!queue.length) return; const n = (qpos + d + queue.length) % queue.length; current = null; playAt(queue, n); }
function mark() {
  document.querySelectorAll('.row').forEach(r => { r.classList.toggle('playing', r.dataset.key === current); r.classList.toggle('paused', au.paused); r.querySelector('.play').textContent = (r.dataset.key === current && !au.paused) ? '❚❚' : '▶'; });
  $('#bar').classList.toggle('paused', au.paused); $('#pp').textContent = au.paused ? '▶' : '❚❚';
}
au.onplay = au.onpause = mark;
au.onended = () => step(1);
au.onerror = () => { $('#bm').textContent = 'Is track ka link nahi chala. Download button try karein.'; };
au.ontimeupdate = () => { if (au.duration) $('#seek').value = au.currentTime / au.duration * 1000; $('#time').textContent = fmt(au.currentTime); };
$('#seek').oninput = e => { if (au.duration) au.currentTime = e.target.value / 1000 * au.duration; };
$('#pp').onclick = toggle; $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
addEventListener('keydown', e => { if (e.code === 'Space' && current && !/INPUT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)) { e.preventDefault(); toggle(); } });

const chip = (label, on, fn, box) => { const b = el('button', { className: 'btn' + (on ? ' on' : ''), textContent: label }); b.onclick = () => { box.querySelectorAll('.btn').forEach(x => x.classList.toggle('on', x === b)); fn(); }; box.append(b); };
const ab = $('#albums');
chip('Sab', true, () => { albumFilter = 0; shownT = 40; renderTracks(); }, ab);
albums.filter(a => tracks.some(t => t.a === a.n)).forEach(a => chip(`Album ${pad(a.n)}`, false, () => { albumFilter = a.n; shownT = 40; renderTracks(); }, ab));
$('#search').oninput = () => { shownT = 40; renderTracks(); };
$('#moreTracks').onclick = () => { shownT += 40; renderTracks(); };
renderTracks();

/* ---------- YouTube videos ---------- */
const videos = window.VIDEOS || [], extra = window.KALAM || {};
const PAGE = 12; let filter = 'all', shown = PAGE;
function category(v) {
  if (extra[v.id]?.category) return extra[v.id].category;
  const t = v.title.toLowerCase();
  if (v.live || /\blive\b|majlis|jaloos|juloos|jashan/.test(t)) return 'live';
  if (/qasid|qaseed|manqabat/.test(t)) return 'qasida';
  if (/\bnaat\b/.test(t)) return 'naat';
  return 'noha';
}
const downloads = v => [['MP3 Download', extra[v.id]?.mp3], ['Video Download', extra[v.id]?.mp4]].filter(([, u]) => u)
  .map(([l, u]) => el('a', { className: 'btn', href: u, textContent: l, download: '' }));
function playVideo(v) {
  au.pause();
  const f = el('iframe', { src: `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`, allow: 'autoplay; encrypted-media; fullscreen', allowFullscreen: true, title: v.title });
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  $('#frame').replaceChildren(f); $('#ptitle').textContent = v.title;
  $('#pdl').replaceChildren(...downloads(v)); $('#pkalam').textContent = extra[v.id]?.kalam || '';
  $('#player').showModal();
}
function card(v) {
  const thumb = el('button', { className: 'thumb', onclick: () => playVideo(v) }, el('img', { src: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, alt: v.title, loading: 'lazy' }));
  const body = el('div', { className: 'body' }, el('h3', { textContent: v.title }),
    el('div', { className: 'actions' }, el('button', { className: 'btn gold', textContent: '▶ Sunein', onclick: () => playVideo(v) }), ...downloads(v)));
  if (extra[v.id]?.kalam) body.append(el('details', {}, el('summary', { textContent: 'Likha hua kalam' }), el('div', { className: 'urdu kalam', textContent: extra[v.id].kalam })));
  return el('article', { className: 'card' }, thumb, body);
}
function renderVideos() {
  const list = videos.filter(v => filter === 'all' || category(v) === filter);
  const cards = list.slice(0, shown).map(card);
  $('#grid').replaceChildren(...(cards.length ? cards : [el('p', { textContent: 'Koi video nahi mili.' })]));
  $('#more').hidden = list.length <= shown; reveal(cards);
}
[['all', 'Sab'], ['noha', 'Nohay'], ['qasida', 'Qasiday'], ['naat', 'Naat']].forEach(([k, l]) => chip(l, k === 'all', () => { filter = k; shown = PAGE; renderVideos(); }, $('#filters')));
$('#more').onclick = () => { shown += PAGE; renderVideos(); };
$('#close').onclick = () => $('#player').close();
$('#player').onclose = () => $('#frame').replaceChildren();
renderVideos();
const live = videos.filter(v => category(v) === 'live');
const lc = live.map(card);
$('#liveGrid').replaceChildren(...(lc.length ? lc : [el('p', { className: 'center', textContent: 'Live programs jald shamil kiye jayenge.' })])); reveal(lc);

/* ---------- kalam, books, social ---------- */
const pdfs = (box, list) => { const n = list.map(x => el('a', { className: 'pdf', href: x.url, target: '_blank', rel: 'noopener', textContent: x.title })); $(box).replaceChildren(...n); reveal(n); };
pdfs('#kalamList', window.KALAM_PDFS || []); pdfs('#bookList', window.BOOKS || []);
(window.SOCIAL || []).forEach(([l, u]) => $('#links').append(el('a', { className: 'btn', href: u, textContent: l, target: '_blank', rel: 'noopener' })));
$('#year').textContent = new Date().getFullYear();
