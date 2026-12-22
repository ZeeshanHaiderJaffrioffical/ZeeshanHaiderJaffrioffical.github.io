const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
const videos = window.VIDEOS || [];
const extra = window.KALAM || {};
const PAGE = 12;
let filter = 'all', shown = PAGE;

function category(v) {
  if (extra[v.id]?.category) return extra[v.id].category;
  const t = v.title.toLowerCase();
  if (v.live || /\blive\b|majlis|jaloos|juloos|jashan/.test(t)) return 'live';
  if (/qasid|qaseed|manqabat/.test(t)) return 'qasida';
  if (/\bnaat\b/.test(t)) return 'naat';
  return 'noha';
}

function downloads(v) {
  const x = extra[v.id] || {};
  return [['MP3 Download', x.mp3], ['Video Download', x.mp4]]
    .filter(([, url]) => url)
    .map(([label, url]) => el('a', { className: 'btn', href: url, textContent: label, download: '' }));
}

function play(v) {
  const f = el('iframe', { src: `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`, allow: 'autoplay; encrypted-media; fullscreen', allowFullscreen: true, title: v.title });
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  $('#frame').replaceChildren(f);
  $('#ptitle').textContent = v.title;
  $('#pdl').replaceChildren(...downloads(v));
  $('#pkalam').textContent = extra[v.id]?.kalam || '';
  $('#player').showModal();
}

function card(v) {
  const thumb = el('button', { className: 'thumb', onclick: () => play(v) },
    el('img', { src: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, alt: v.title, loading: 'lazy' }));
  const body = el('div', { className: 'body' },
    el('h3', { textContent: v.title }),
    el('div', { className: 'actions' },
      el('button', { className: 'btn gold', textContent: '▶ Sunein', onclick: () => play(v) }),
      ...downloads(v)));
  const text = extra[v.id]?.kalam;
  if (text) body.append(el('details', {},
    el('summary', { textContent: 'Likha hua kalam' }),
    el('div', { className: 'urdu kalam', textContent: text })));
  return el('article', { className: 'card' }, thumb, body);
}

function render() {
  const q = $('#search').value.trim().toLowerCase();
  const list = videos.filter(v =>
    (filter === 'all' || category(v) === filter) &&
    (v.title + ' ' + (extra[v.id]?.kalam || '')).toLowerCase().includes(q));
  $('#grid').replaceChildren(...list.slice(0, shown).map(card));
  if (!list.length) $('#grid').append(el('p', { textContent: 'Koi kalam nahi mila.' }));
  $('#more').hidden = list.length <= shown;
}

[['all', 'Sab'], ['noha', 'Nohay'], ['qasida', 'Qasiday'], ['naat', 'Naat']].forEach(([key, label]) => {
  const b = el('button', { className: 'btn' + (key === 'all' ? ' on' : ''), textContent: label });
  b.onclick = () => {
    filter = key; shown = PAGE;
    document.querySelectorAll('#filters .btn').forEach(x => x.classList.toggle('on', x === b));
    render();
  };
  $('#filters').append(b);
});

$('#search').oninput = () => { shown = PAGE; render(); };
$('#more').onclick = () => { shown += PAGE; render(); };
$('#close').onclick = () => $('#player').close();
$('#player').onclose = () => $('#frame').replaceChildren();

const live = videos.filter(v => category(v) === 'live');
$('#liveGrid').replaceChildren(...live.map(card));
if (!live.length) $('#liveGrid').append(el('p', { textContent: 'Live programs jald shamil kiye jayenge.' }));

(window.SOCIAL || []).forEach(([label, url]) =>
  $('#links').append(el('a', { className: 'btn', href: url, textContent: label, target: '_blank', rel: 'noopener' })));
$('#year').textContent = new Date().getFullYear();
render();
