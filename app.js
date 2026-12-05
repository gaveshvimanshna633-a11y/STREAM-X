'use strict';

/* ---------- Data (SAMPLE). Replace ITEMS with an API response of the same shape. ----------
   type: movie | series | kdrama | anime   seasons: 0 for films   days: days since last update
   Images use the TMDB image CDN; any that fail to load fall back to a title tile. */
const IMG = 'https://image.tmdb.org/t/p/';
const m = (id, title, year, type, poster, back, si, en, dl, rating, genre, days, seasons, eps, overview) =>
  ({ id, title, year, type, poster, back, si, en, dl, rating, genre, days, seasons, eps, overview });

const ITEMS = [
  m(1, 'Dune: Part Two', 2024, 'movie', '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', '/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg', 1, 1, 48210, 8.5, ['Sci-Fi', 'Adventure'], 1, 0, 0, 'Paul Atreides joins the Fremen and sets out to avenge his family while trying to prevent a terrible future.'),
  m(2, 'Oppenheimer', 2023, 'movie', '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', '/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg', 1, 1, 52980, 8.3, ['Drama', 'History'], 2, 0, 0, 'The story of the physicist who led the wartime effort to build the first atomic bomb, and its cost.'),
  m(3, 'Inception', 2010, 'movie', '/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg', '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg', 1, 1, 61340, 8.8, ['Sci-Fi', 'Thriller'], 5, 0, 0, 'A skilled thief who steals secrets from dreams is offered a chance to plant an idea instead.'),
  m(4, 'Interstellar', 2014, 'movie', '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', '/xJHokMbljvjADYdit5fK5VQsXEG.jpg', 1, 1, 57120, 8.7, ['Sci-Fi', 'Drama'], 9, 0, 0, 'A team of explorers travels through a wormhole in search of a new home for humanity.'),
  m(5, 'The Dark Knight', 2008, 'movie', '/qJ2tW6WMUDux911r6m7haRef0WH.jpg', '', 1, 1, 70450, 9.0, ['Action', 'Crime'], 12, 0, 0, 'Batman faces the Joker, a criminal mastermind who pushes Gotham to its breaking point.'),
  m(6, 'Parasite', 2019, 'movie', '/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', '', 1, 1, 39870, 8.5, ['Thriller', 'Drama'], 20, 0, 0, 'A poor family schemes its way into the lives of a wealthy household, with unexpected consequences.'),
  m(7, 'Joker', 2019, 'movie', '/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg', '', 0, 1, 33400, 8.4, ['Crime', 'Drama'], 3, 0, 0, 'A struggling comedian in Gotham drifts toward violence and becomes a symbol of chaos.'),
  m(8, 'Avatar: The Way of Water', 2022, 'movie', '/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg', '', 1, 1, 29650, 7.6, ['Sci-Fi', 'Adventure'], 30, 0, 0, 'Jake Sully and his family flee to the reef clans of Pandora as an old threat returns.'),
  m(9, 'Breaking Bad', 2008, 'series', '/ggFHVNu6YYI5L9pCfOacjizRGt.jpg', '', 1, 1, 88200, 9.5, ['Crime', 'Drama'], 0, 5, 62, 'A chemistry teacher diagnosed with cancer turns to making drugs to secure his family\u2019s future.'),
  m(10, 'Stranger Things', 2016, 'series', '/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', '', 1, 1, 64300, 8.7, ['Sci-Fi', 'Horror'], 4, 4, 34, 'In a small town, a missing boy and a girl with strange powers draw friends into a hidden world.'),
  m(11, 'Squid Game', 2021, 'kdrama', '/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg', '', 1, 1, 71500, 8.0, ['Thriller', 'Drama'], 1, 2, 16, 'Hundreds of players in deep debt risk their lives in children\u2019s games for a huge cash prize.'),
  m(12, 'Crash Landing on You', 2019, 'kdrama', '', '', 1, 1, 43800, 8.7, ['Romance', 'Drama'], 6, 1, 16, 'A South Korean heiress paraglides into North Korea and is hidden by an army officer.'),
  m(13, 'Goblin', 2016, 'kdrama', '', '', 1, 0, 37900, 8.8, ['Fantasy', 'Romance'], 14, 1, 16, 'An immortal goblin searches for the one person who can end his long life.'),
  m(14, 'Spirited Away', 2001, 'anime', '/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg', '', 1, 1, 41200, 8.6, ['Fantasy', 'Adventure'], 8, 0, 0, 'A girl wanders into a world of spirits and must work in a bathhouse to free her parents.'),
  m(15, 'Attack on Titan', 2013, 'anime', '', '', 1, 1, 59100, 9.1, ['Action', 'Fantasy'], 2, 4, 87, 'Humanity lives behind giant walls to survive man-eating Titans, until the walls are breached.'),
  m(16, 'Demon Slayer', 2019, 'anime', '/xUfRZu2mi8jH6SzQEJGP6tjBuYj.jpg', '', 0, 1, 46700, 8.6, ['Action', 'Fantasy'], 7, 4, 55, 'After his family is attacked by demons, a young man trains to become a slayer and cure his sister.'),
  Object.assign(m(17, 'Clayface', 2026, 'movie', '', '', 1, 0, 1850, 6.6, ['Horror', 'Thriller'], 0, 0, 0, 'මුහුණ අහිමි වුණු නළුවෙක්, ශරීරය මැටි බවට හරවන්න පුළුවන් හැකියාවක් ලබාගන්නවා.'), { tagline: 'මුහුණ දියවෙන Horror Thriller එක!', runtime: 109, lang: 'English', country: 'United States' })
];

// SAMPLE ONLY: give each item a real `tmdb` score (TMDB vote_average); `rating` is shown as the IMDb score.
ITEMS.forEach(x => { x.tmdb = x.tmdb ?? Math.round((x.rating - 0.3) * 10) / 10; });

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = 10;
const isTV = x => x.seasons > 0;
const kind = x => (isTV(x) ? 'TV Series' : 'Movie');
const fmt = n => n.toLocaleString('en-US');
const ago = d => (d < 1 ? 'Today' : d === 1 ? 'Yesterday' : d + ' days ago');
// Full SEO-style title: Title Year Sinhala Subtitles | optional Sinhala tagline [සිංහල උපසිරසි]
// Newest episode of a TV title ("S01E08" saved by the admin): cards show it in the title and open straight to it
const lastEpOf = x => { const m = x.type !== 'movie' && /^S(\d+)E(\d+)$/i.exec(x.lastEp || ''); return m ? [+m[1], +m[2]] : null; };
const epTag = x => { const e = lastEpOf(x), p = n => String(n).padStart(2, '0'); return e ? ` [S${p(e[0])} : E${p(e[1])}]` : ''; };
const epAttr = x => { const e = lastEpOf(x); return e ? ` data-ep="${e[0]}-${e[1]}"` : ''; };
const fullTitle = (x, withEp) => `${x.title} ${x.year}${withEp ? epTag(x) : ''} Sinhala Subtitles${x.tagline ? ' | ' + x.tagline : ''} [සිංහල උපසිරසි]`;
const find = id => ITEMS.find(i => i.id == id);
// Sinhala description (admin "Sinhala description" box) wins; TMDB English overview is the fallback
const descOf = x => x.desc || x.overview || '';
// info row like subwave: 109 min · English · United States
const infoChips = x => {
  const c = [x.runtime ? `<span class="ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${x.runtime} min</span>` : '', x.lang ? `<span>${x.lang}</span>` : '', x.country ? `<span>${x.country}</span>` : ''].join('');
  return c ? `<div class="dt-chips dt-info">${c}</div>` : '';
};
const poster = (x, w = 'w342') =>
  `<div class="poster"><span class="ph">${x.title}</span>${x.poster ? `<img src="${IMG}${w}${x.poster}" alt="${x.title} poster" loading="lazy" width="342" height="513">` : ''}</div>`;
const badges = x =>
  `<span class="b ${isTV(x) ? 'tv' : ''}">${kind(x)}</span>${x.si ? '<span class="b si" title="Sinhala subtitles">SI Sub</span>' : ''}${x.en ? '<span class="b en" title="English subtitles">EN Sub</span>' : ''}`;

// Broken images fall back to the title tile underneath
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.remove(); }, true);

const st = { genre: '' };

/* ---------- Renderers ---------- */
const added = d => (d < 1 ? 'Added today' : d === 1 ? 'Added yesterday' : `Added ${d} days ago`);
const lang = (ok, n) => `<span class="b ${n === 'Sinhala' ? 'si' : 'en'}${ok ? '' : ' off'}" title="${n} subtitles ${ok ? 'available' : 'not available'}">${n} Sub</span>`;
// Horizontal subtitle card: poster left, details right
const card = x => `<article class="hcard" data-open="${x.id}"${epAttr(x)}>
<button class="hc-poster" data-open="${x.id}"${epAttr(x)} aria-label="Open ${x.title}">${poster(x)}<span class="hc-kind">${kind(x).toUpperCase()}</span></button>
<div class="hc-info"><div class="hc-top"><span class="hc-new">${added(x.days)}${x.lastEp ? ' &middot; ' + x.lastEp : ''}</span><span class="hc-year">${x.year}</span></div>
<h3>${x.title}</h3><p class="hc-desc">${descOf(x)}</p>
<div class="hc-foot"><div class="bs">${lang(x.si, 'Sinhala')}${lang(x.en, 'English')}</div><button class="hc-act" data-open="${x.id}"${epAttr(x)}>VIEW DETAILS <span aria-hidden="true">&rarr;</span></button></div></div></article>`;

const TYPE_LABEL = { movie: 'Movie', series: 'TV Series', kdrama: 'K-Drama', anime: 'Anime' };
// Rounded landscape card for the home rails
const rcard = x => {
  const src = x.back ? `${IMG}w780${x.back}` : x.poster ? `${IMG}w500${x.poster}` : '';
  return `<article class="rc"><button class="rc-img" data-open="${x.id}"${epAttr(x)} aria-label="Open ${x.title}"><span class="ph">${x.title}</span>${src ? `<img src="${src}" alt="${x.title}" loading="lazy">` : ''}</button>
<h3>${fullTitle(x, true)}</h3><p class="rc-meta">${x.year} &middot; ${TYPE_LABEL[x.type] || kind(x)}</p><p class="rc-desc">${descOf(x)}</p></article>`;
};

function renderRails() {
  const by = t => [...ITEMS].filter(x => x.type === t).sort((a, b) => a.days - b.days);
  $('#rMovies').innerHTML = by('movie').map(rcard).join('');
  $('#rSeries').innerHTML = by('series').map(rcard).join('');
  $('#rKdrama').innerHTML = by('kdrama').map(rcard).join('');
}

function renderStatic() {
  renderGenres();
}

function renderNew() {
  const l = [...ITEMS].filter(x => x.days <= 7).sort((a, b) => a.days - b.days).slice(0, 8);
  const chip = (x, dup) => `<button class="nu-chip" data-open="${x.id}" ${dup ? 'aria-hidden="true" tabindex="-1"' : `aria-label="Open ${x.title}"`}><span class="nu-th">${poster(x, 'w154')}</span><span class="nu-tx"><span class="nu-new">NEW</span><strong>${x.title}</strong><small>${x.year} &middot; ${TYPE_LABEL[x.type] || kind(x)}</small></span></button>`;
  const el = $('#nu');
  // second copy makes the loop seamless
  el.innerHTML = l.map(x => chip(x, false)).join('') + l.map(x => chip(x, true)).join('');
  autoScrollNew(el, l.length);
}

let nuRaf = 0;
function autoScrollNew(el, n) {
  cancelAnimationFrame(nuRaf);
  if (!n || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SPEED = 35; // px per second
  let pos = 0, last = 0, paused = false, resume = 0;
  const loopW = () => el.children[n].offsetLeft - el.children[0].offsetLeft;
  const pause = () => { paused = true; clearTimeout(resume); };
  const play = (delay = 0) => { clearTimeout(resume); resume = setTimeout(() => { pos = el.scrollLeft; paused = false; }, delay); };
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pause(); });
  el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') play(); });
  el.addEventListener('touchstart', pause, { passive: true });
  el.addEventListener('touchend', () => play(2500), { passive: true });
  el.addEventListener('focusin', pause);
  el.addEventListener('focusout', () => play(500));
  el.addEventListener('wheel', () => { pause(); play(2500); }, { passive: true });
  const tick = t => {
    const dt = last ? Math.min(t - last, 64) : 0; last = t;
    if (!paused && !document.hidden) {
      const w = loopW();
      if (w > 0) {
        pos += SPEED * dt / 1000;
        if (pos >= w) pos -= w;
        el.scrollLeft = pos;
      }
    }
    nuRaf = requestAnimationFrame(tick);
  };
  nuRaf = requestAnimationFrame(tick);
}

function typeHero() {
  const h = $('.hero h1'), p = $('.hero p');
  if (!h || !p || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const jobs = [[h, 55], [p, 26]].map(([el, ms]) => ({ el, ms, chars: Array.from(el.textContent.trim()), txt: el.textContent.trim() }));
  jobs.forEach(j => {
    j.el.style.minHeight = j.el.offsetHeight + 'px'; // no layout jump while typing
    j.el.innerHTML = `<span class="tw-sr">${j.txt}</span><span class="tw" aria-hidden="true"></span>`;
    j.out = j.el.querySelector('.tw');
  });
  const caret = document.createElement('span');
  caret.className = 'tw-caret'; caret.setAttribute('aria-hidden', 'true');
  let i = 0, k = 0;
  const step = () => {
    const j = jobs[i];
    if (k === 0) j.out.after(caret);
    if (k < j.chars.length) { j.out.textContent += j.chars[k++]; return setTimeout(step, j.ms); }
    i++; k = 0;
    if (i < jobs.length) return setTimeout(step, 350);
    setTimeout(() => caret.remove(), 4000);
  };
  setTimeout(step, 400);
}

function renderGenres() {
  const g = [...new Set(ITEMS.flatMap(x => x.genre))].sort();
  $('#genres').innerHTML = g.map(n => `<button data-g="${n}" aria-pressed="${st.genre === n}">${n}</button>`).join('');
}

/* ---------- Hero collage (decorative, blurred in CSS) ---------- */
function collage() {
  const urls = ITEMS.filter(x => x.poster).map(x => IMG + 'w185' + x.poster);
  // keep only posters that actually load, so the collage never has empty tiles
  Promise.all(urls.map(u => new Promise(r => { const i = new Image(); i.onload = () => r(u); i.onerror = () => r(null); i.src = u; })))
    .then(list => {
      const ok = list.filter(Boolean);
      if (!ok.length) return;
      const el = $('#collage');
      el.innerHTML = Array.from({ length: 72 }, (_, i) => `<i style="background-image:url(${ok[(i * 5 + Math.floor(i / ok.length)) % ok.length]})"></i>`).join('');
      el.classList.add('on');
    });
}

/* ---------- Details dialog ---------- */
const dlg = $('#dlg');
function toast(t) {
  const el = $('#toast');
  el.textContent = t; el.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => (el.hidden = true), 3200);
}
function openDetail(id) {
  const x = find(id); if (!x) return;
  const tv = isTV(x), per = tv ? Math.max(1, Math.round(x.eps / x.seasons)) : 0;
  const opts = n => Array.from({ length: n }, (_, i) => `<option>${i + 1}</option>`).join('');
  const rows = [['Sinhala', x.si], ['English', x.en]].map(([l, ok]) =>
    `<tr><td>${l}</td><td>.srt</td><td>v1.0</td><td>${ok ? `<button class="btn" data-dl="${l}">Download</button>` : '<span class="na">Not available</span>'}</td></tr>`).join('');
  $('#dBack').style.backgroundImage = x.back ? `url(${IMG}w780${x.back})` : '';
  $('#dBody').innerHTML = `<div>${poster(x)}</div>
<div class="d-info"><h2>${x.title}</h2><p class="meta">${x.year} &middot; ${kind(x)} &middot; IMDb ${x.rating.toFixed(1)}</p><p class="meta">${x.genre.join(', ')}</p><p>${descOf(x)}</p>
${tv ? `<div class="sel"><label>Season<select id="sSel">${opts(x.seasons)}</select></label><label>Episode<select id="eSel">${opts(per)}</select></label></div>` : ''}</div>
<table class="subs"><thead><tr><th>Language</th><th>Format</th><th>Version</th><th></th></tr></thead><tbody>${rows}</tbody></table>`;
  dlg.showModal();
}

/* ---------- Events ---------- */
// in-app links (#movie-12, #all-movies, #top ...) become clean URLs / SPA navigation
document.addEventListener('click', e => {
  const l = e.target.closest && e.target.closest('a[href^="#"]');
  if (!l || l.hasAttribute('data-back') || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  const key = l.getAttribute('href').slice(1), home = !keyNow().length || !location.pathname.replace(/\/|index\.html/g, '');
  if (isPageKey(key) || !home) { e.preventDefault(); nav(key); }
});

document.addEventListener('click', e => {
  const t = e.target;
  const open = t.closest('[data-open]');
  if (open) { closeSearch(); nav('movie-' + open.dataset.open, open.dataset.ep ? open.dataset.ep.split('-').map(Number) : undefined); return; }
  const cl = t.closest('[data-clear]');
  if (cl) return $(cl.closest('#so') ? '#sqClear' : '#clearQ').click();
  const fill = t.closest('[data-fill]');
  if (fill) { sq.value = fill.dataset.fill; return paintOverlay(); }
  if (t.closest('[data-goreq]')) closeSearch();
  const bk = t.closest('[data-back]');
  if (bk) { e.preventDefault(); return navs > 1 ? history.back() : nav('top'); }
  const tab = t.closest('[data-tab]');
  if (tab) {
    const box = tab.closest('#dtHow');
    $$('[data-tab]', box).forEach(b => b.setAttribute('aria-selected', b === tab));
    $$('[data-panel]', box).forEach(p => (p.hidden = p.dataset.panel !== tab.dataset.tab));
    return;
  }
  const more = t.closest('[data-more]');
  if (more) {
    const p = $('#dtSyn'), open2 = p.classList.toggle('clamp');
    more.textContent = open2 ? 'තව කියවන්න' : 'අඩු කරන්න';
    return;
  }
  const srt = t.closest('[data-sort]');
  if (srt) { listSort = srt.dataset.sort; listPage = 1; return renderList(); }
  const pg = t.closest('[data-page]');
  if (pg && !pg.disabled) { listPage = +pg.dataset.page; renderList(); return window.scrollTo(0, 0); }
  const g = t.closest('[data-g]');
  if (g) {
    st.genre = st.genre === g.dataset.g ? '' : g.dataset.g;
    q.value = st.genre; paintInline(); renderGenres();
    return (st.genre ? $('#results') : $('#hero')).scrollIntoView();
  }
  const ep = t.closest('[data-ep]');
  if (ep && !ep.disabled) return epAction(ep.dataset.ep);
  const eg = t.closest('[data-epgo]');
  if (eg) { const [a, b] = eg.dataset.epgo.split('-'); epSet(+a, +b); return closeVc(); }
  const eo = t.closest('[data-epdl]');
  if (eo) {
    const it = find(epsId(curKey));
    if (!it) return;
    nav('movie-' + it.id, eo.dataset.epdl.split('|')[0].split('-').map(Number)); return;
  }
  const dl = t.closest('[data-dl]');
  if (dl && dl.classList.contains('busy')) return;
  if (dl) {
    const it = find(detailId(curKey)), s0 = $('#sSel'), si = dl.dataset.dl === 'Sinhala';
    const byEp = !!(it && s0 && it.episodes && Object.keys(it.episodes).length), ep = byEp && it.episodes[s0.value + '-' + $('#eSel').value];
    if (byEp && !(ep && (si ? ep.si : ep.en))) return toast(`S${s0.value} E${$('#eSel').value} සඳහා ${dl.dataset.dl} subtitle එකක් තාම නැහැ.`);
    const u = it && (byEp ? (si ? ep.si : ep.en) : (si ? it.siUrl : it.enUrl));
    if (u) { if (FDB) { FDB.collection('titles').doc(String(it.id)).update({ dl: firebase.firestore.FieldValue.increment(1) }).catch(() => {}); window.__trkDl && window.__trkDl(); } runDl(dl, () => fileDl(it, si ? 'si' : 'en', byEp ? [+s0.value, +$('#eSel').value] : null, u)); return; }
    const s = $('#sSel');
    return toast(`Demo only: no ${dl.dataset.dl} subtitle file is attached${s ? ` (S${s.value} E${$('#eSel').value})` : ''}.`);
  }
  if (t.closest('[data-vcx]') || t.id === 'vcPop') return closeVc();
  const vq = t.closest('[data-vcq]');
  if (vq) return toast(`Demo only: no ${VC[$('#vcPop').dataset.k].name} ${vq.dataset.vcq}p link is set for this title.`);
  const vc = t.closest('[data-vc]');
  if (vc) return openVc(vc.dataset.vc);
  if (t.closest('[data-demo]')) { e.preventDefault(); return toast('Link not set up yet. Add your community URLs in index.html.'); }
  if (t.closest('#dClose') || t === dlg) dlg.close();
});


/* ---------- Search: inline bar below the hero + full-width overlay from the header icon ---------- */
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function search(term) {
  const t = term.trim().toLowerCase();
  if (!t) return null;
  const starts = x => x.title.toLowerCase().startsWith(t);
  return ITEMS.filter(x => x.title.toLowerCase().includes(t) || String(x.year) === t || x.genre.some(g => g.toLowerCase().startsWith(t)))
    .sort((a, b) => starts(b) - starts(a));
}
const count = (n, term) => `${n} result${n > 1 ? 's' : ''} for \u201C${esc(term.trim())}\u201D`;
const noResults = term => `<div class="empty"><strong>No results for \u201C${esc(term.trim())}\u201D</strong><p>Check the spelling, or try a shorter title, a year or a genre.</p><div class="links"><button type="button" class="btn ghost" data-clear>Clear search</button></div></div>`;

// Inline bar
const q = $('#q');
function paintInline() {
  const term = q.value, r = search(term);
  $('#clearQ').hidden = !term;
  $('#results').hidden = !r;
  if (!r) return;
  $('#resCount').innerHTML = r.length ? count(r.length, term) : '';
  $('#resBody').innerHTML = r.length ? `<div class="hgrid">${r.map(card).join('')}</div>` : noResults(term);
}
q.addEventListener('input', paintInline);
$('#clearQ').onclick = () => { q.value = ''; paintInline(); q.focus(); };

// Overlay
const so = $('#so'), sq = $('#sq');
const row = x => `<button class="row" data-open="${x.id}">${poster(x, 'w154')}<span class="rt"><strong>${x.title}</strong><small>${x.year}</small><span class="bs">${badges(x)}</span></span></button>`;
function paintOverlay() {
  const term = sq.value, r = search(term);
  $('#sqClear').hidden = !term;
  $('#soBody').innerHTML = !r
    ? `<p class="res-count">Popular searches</p><div class="chips">${[...ITEMS].sort((a, b) => b.dl - a.dl).slice(0, 5).map(x => `<button type="button" data-fill="${x.title}">${x.title}</button>`).join('')}</div>`
    : r.length ? `<p class="res-count">${count(r.length, term)}</p>${r.map(row).join('')}` : noResults(term);
}
function openSearch() {
  so.classList.add('open'); so.setAttribute('aria-hidden', 'false'); document.body.classList.add('so-open');
  paintOverlay(); sq.focus({ preventScroll: true });
}
function closeSearch() {
  if (!so.classList.contains('open')) return;
  so.classList.remove('open'); so.setAttribute('aria-hidden', 'true'); document.body.classList.remove('so-open'); sq.blur();
}
sq.addEventListener('input', paintOverlay);
$('#sqClear').onclick = () => { sq.value = ''; paintOverlay(); sq.focus(); };
$('#soClose').onclick = closeSearch;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

// Mobile menu + nav
const mb = $('#menuBtn');
const closeMenu = () => { document.body.classList.remove('menu-open'); mb.setAttribute('aria-expanded', 'false'); };
mb.onclick = () => mb.setAttribute('aria-expanded', document.body.classList.toggle('menu-open'));
$$('#nav a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
$('#searchBtn').onclick = () => { closeMenu(); openSearch(); };

/* ---------- Init ---------- */
$('#yr').textContent = new Date().getFullYear();
renderRails(); renderNew(); renderStatic(); typeHero(); collage();


/* ---------- "See all" list view (hash routed) ---------- */
const LISTS = {
  'all-movies': ['Latest Movies', 'movie', '#latest'],
  'all-series': ['Latest TV Series', 'series', '#series'],
  'all-kdrama': ['K-Drama', 'kdrama', '#kdrama'],
};
const gSlug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const GENRE_OPTS = ['All Genres', 'Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller', 'War', 'Western'];
const gMatch = (x, g) => x.genre.some(n => n.toLowerCase() === g.toLowerCase());
const isGenreKey = k => k === 'all-genres' || /^genre-[a-z0-9-]+$/.test(k);
// Resolves a hash key to [title, filter, backHref]; covers the fixed lists and the genre page (#all-genres, #genre-<slug>).
function listDef(key) {
  if (LISTS[key]) return LISTS[key];
  if (key === 'all-genres') return ['Browse by Genre', null, '#genres-sec'];
  const m = /^genre-([a-z0-9-]+)$/.exec(key);
  const g = m && GENRE_OPTS.slice(1).find(n => gSlug(n) === m[1]);
  return g ? [g, null, '#genres-sec'] : null;
}
const PER_PAGE = 14;
let listKey = '', listSort = 'new', listPage = 1;

// Horizontal list row: poster + time pill + title + description
const lrow = x => `<article class="lr" data-open="${x.id}"${epAttr(x)}>
<div class="lr-img">${poster(x, 'w342')}</div>
<div class="lr-tx"><h3><button class="lr-t" data-open="${x.id}"${epAttr(x)}>${fullTitle(x, true)}</button></h3>
<p>${descOf(x)}</p></div></article>`;

function pageNums(cur, total) {
  const s = new Set([1, total, cur - 1, cur, cur + 1]);
  if (cur <= 3) [2, 3, 4].forEach(n => s.add(n));
  if (cur >= total - 2) [total - 1, total - 2, total - 3].forEach(n => s.add(n));
  const a = [...s].filter(n => n >= 1 && n <= total).sort((x, y) => x - y), out = [];
  a.forEach((n, i) => { if (i && n - a[i - 1] > 1) out.push('…'); out.push(n); });
  return out;
}

function renderPager(pages) {
  const el = $('#lsPager');
  if (pages <= 1) { el.innerHTML = ''; return; }
  el.innerHTML =
    `<button data-page="${listPage - 1}" aria-label="Previous page" ${listPage === 1 ? 'disabled' : ''}>&lsaquo;</button>` +
    pageNums(listPage, pages).map(n => n === '…' ? '<span class="gap" aria-hidden="true">…</span>'
      : `<button data-page="${n}" ${n === listPage ? 'aria-current="page"' : ''} aria-label="Page ${n}">${n}</button>`).join('') +
    `<button data-page="${listPage + 1}" aria-label="Next page" ${listPage === pages ? 'disabled' : ''}>&rsaquo;</button>`;
}

/* ---------- Browse by Genre page (single dropdown) ---------- */
let gSel = '', gTimer = 0, gAct = 0;
const ICON_CHEV = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const ICON_CHECK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
function buildDd() {
  const box = $('#gdd');
  if (box.dataset.ready) return;
  box.dataset.ready = '1';
  box.innerHTML = `<button type="button" class="gdd-btn" id="gddBtn" aria-haspopup="listbox" aria-expanded="false" aria-controls="gddList"><span class="gdd-v" id="gddVal">All Genres</span>${ICON_CHEV}</button>
<ul class="gdd-list" id="gddList" role="listbox" tabindex="-1" aria-label="Genre">${GENRE_OPTS.map((n, i) => `<li role="option" id="gopt${i}" data-gi="${i}">${n}${ICON_CHECK}</li>`).join('')}</ul>`;
}
function paintDd() {
  const cur = gSel || 'All Genres';
  $('#gddVal').textContent = cur;
  $$('#gddList li').forEach((li, i) => { const on = GENRE_OPTS[i] === cur; li.setAttribute('aria-selected', on); if (on) gAct = i; });
}
function openDd() {
  const box = $('#gdd'), list = $('#gddList');
  box.classList.add('open');
  $('#gddBtn').setAttribute('aria-expanded', 'true');
  setAct(gAct);
  list.focus({ preventScroll: true });
}
function closeDd(refocus) {
  const box = $('#gdd');
  if (!box || !box.classList.contains('open')) return;
  box.classList.remove('open');
  $('#gddBtn').setAttribute('aria-expanded', 'false');
  if (refocus) $('#gddBtn').focus({ preventScroll: true });
}
function setAct(i) {
  gAct = Math.max(0, Math.min(GENRE_OPTS.length - 1, i));
  $$('#gddList li').forEach((li, j) => li.classList.toggle('act', j === gAct));
  const li = $('#gopt' + gAct);
  $('#gddList').setAttribute('aria-activedescendant', 'gopt' + gAct);
  if (li) li.scrollIntoView({ block: 'nearest' });
}
function selectGenre(i) {
  const name = GENRE_OPTS[i];
  gSel = i === 0 ? '' : name;
  const key = i === 0 ? 'all-genres' : 'genre-' + gSlug(name);
  listKey = key; curKey = key; listPage = 1;
  try { history.replaceState(null, '', pathFor(key)); } catch { /* sandboxed */ }
  paintDd();
  paintGenreResults(true);
}
function paintGenreResults(delay) {
  clearTimeout(gTimer);
  const grid = $('#lsGrid'), pager = $('#lsPager'), cnt = $('#gsCount');
  const run = () => {
    grid.removeAttribute('aria-busy');
    try {
      const l = ITEMS.filter(x => !gSel || gMatch(x, gSel)).sort((a, b) => a.days - b.days);
      cnt.textContent = `${l.length} ${l.length === 1 ? 'subtitle' : 'subtitles'}${gSel ? ' \u00B7 ' + gSel : ''}`;
      if (!l.length) {
        grid.innerHTML = `<div class="empty gs-state"><strong>No subtitles found</strong><p>There are no ${gSel} subtitles yet. Try another genre.</p></div>`;
        pager.innerHTML = '';
        return;
      }
      const pages = Math.max(1, Math.ceil(l.length / PER_PAGE));
      listPage = Math.min(Math.max(listPage, 1), pages);
      grid.innerHTML = l.slice((listPage - 1) * PER_PAGE, listPage * PER_PAGE).map(lrow).join('');
      renderPager(pages);
    } catch (e) {
      cnt.textContent = '';
      grid.innerHTML = '<div class="empty gs-state"><strong>Something went wrong</strong><p>We couldn\u2019t load the subtitles.</p><button type="button" class="btn" data-gretry>Try again</button></div>';
      pager.innerHTML = '';
    }
  };
  if (delay) {
    grid.setAttribute('aria-busy', 'true');
    grid.innerHTML = '<div class="lr sk" aria-hidden="true"></div><div class="lr sk" aria-hidden="true"></div><div class="lr sk" aria-hidden="true"></div>';
    pager.innerHTML = '';
    cnt.textContent = 'Loading\u2026';
    gTimer = setTimeout(run, 260);
  } else run();
}
function renderGenrePage() {
  buildDd();
  const [title] = listDef(listKey);
  gSel = listKey === 'all-genres' ? '' : title;
  $('#lsTitle').textContent = 'Browse by Genre';
  $('#lsBack').setAttribute('href', '#genres-sec');
  $('.ls-sort').style.display = 'none';
  paintDd();
  paintGenreResults(false);
}

function renderList() {
  const [title, type, back] = listDef(listKey);
  const gm = isGenreKey(listKey);
  clearTimeout(gTimer);
  ['#gsSub', '#gdd', '#gsCount'].forEach(q => { $(q).hidden = !gm; });
  $('#lsCount').hidden = gm;
  $('#lsGrid').removeAttribute('aria-busy');
  closeDd();
  if (gm) return renderGenrePage();
  $('.ls-sort').style.display = '';
  const l = ITEMS.filter(typeof type === 'function' ? type : x => x.type === type);
  l.sort(listSort === 'az' ? (a, b) => a.title.localeCompare(b.title)
    : listSort === 'year' ? (a, b) => b.year - a.year || a.days - b.days
    : (a, b) => a.days - b.days);
  $('#lsTitle').textContent = title;
  $('#lsCount').textContent = l.length + (l.length === 1 ? ' title' : ' titles');
  $('#lsBack').setAttribute('href', back);
  const pages = Math.max(1, Math.ceil(l.length / PER_PAGE));
  listPage = Math.min(Math.max(listPage, 1), pages);
  $('#lsGrid').innerHTML = l.slice((listPage - 1) * PER_PAGE, listPage * PER_PAGE).map(lrow).join('');
  renderPager(pages);
  $$('.ls-sort button').forEach(b => b.setAttribute('aria-pressed', b.dataset.sort === listSort));
}

/* ---------- Title details page (#movie-<id>) ---------- */
const HOW = [
  ['phone', 'Phone (MX Player)', ['Subtitle file එක (.srt) download කරගන්න.', 'MX Player එකෙන් movie එක play කරලා, උඩ දකුණු කෙළවරේ ⋮ → Subtitle → Open තෝරන්න.', 'Download කරපු .srt file එක තෝරන්න. Subtitle එක ඉබේම පේනවා.']],
  ['pc', 'PC (VLC)', ['Subtitle file එක (.srt) download කරගන්න.', 'VLC එකෙන් movie එක play කරන්න.', 'Subtitle මෙනුවෙන් Add Subtitle File… තෝරලා .srt file එක දෙන්න (නැත්නම් VLC window එකට drag කරන්න).']],
  ['tv', 'Smart TV', ['Subtitle file එක (.srt) download කරගන්න.', 'Subtitle file එකේ නම movie file එකේ නමටම වෙනස් කරන්න (උදා: Movie.mkv → Movie.srt).', 'දෙකම USB drive එකේ එකම folder එකේ දාලා TV එකෙන් play කරලා Subtitle On කරන්න.']],
];

// Subtitle contributors live in contributors.js. Titles are credited with `by: 'id'` (set from the admin panel); the default is nilantha.
// photo: URL of a circular profile image; leave '' to show the default person icon.
const CONTRIBUTORS = Object.fromEntries((window.CONTRIBUTOR_LIST || [{ id: 'nilantha', name: 'Nilantha Kuruwita', joined: 'August 12, 2026' }]).map(c => [c.id, { joined: '', role: 'Sinhala Subtitle Contributor', brand: 'MovieManiaLK Sub', photo: '', ...c }]));
const contribOf = x => CONTRIBUTORS[x.by] || CONTRIBUTORS.nilantha || Object.values(CONTRIBUTORS)[0];
const PERSON = '<svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5c.8-3.8 3.8-5.6 7.5-5.6s6.7 1.8 7.5 5.6"/></svg>';
const TRANSLATE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/></svg>';
const BADGE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="m9 12 2 2 4-4"/></svg>';
const ctAvatar = c => `<div class="ct-av">${PERSON}${c.photo ? `<img src="${c.photo}" alt="${c.name}" width="140" height="140" loading="lazy">` : ''}</div>`;
const ctBody = (c, link) => `<h3 class="ct-name">${link ? `<a href="#profile-${c.id}">${c.name}</a>` : c.name}</h3>
<span class="ct-badge">${BADGE}Contributor</span>
${c.joined ? `<p class="ct-join">Joined ${c.joined}</p>` : ''}
<hr class="ct-line">
<p class="ct-role">${TRANSLATE}<span>${c.role}</span></p>
<span class="ct-brand">${c.brand}</span>`;
const contribCard = x => {
  const c = contribOf(x);
  return `<section class="ct" aria-label="Subtitle contributor"><p class="ct-top">උපසිරැසි ගැන්වීම</p>${ctAvatar(c)}${ctBody(c, true)}</section>`;
};

/* ---------- Contributor profile page (#profile-<id>) ---------- */
const profileId = k => { const m = /^profile-([a-z0-9-]+)$/.exec(k); return m && CONTRIBUTORS[m[1]] ? m[1] : ''; };
function renderProfile(c) {
  // the subtitle count is worked out from the items credited to this contributor, so it grows as you add titles
  const l = ITEMS.filter(i => i.si && contribOf(i).id === c.id).sort((a, b) => a.days - b.days);
  document.title = `${c.name} – ${c.role} | MovieManiaLK Sub`;
  $('#profile').innerHTML = `<div class="dt-top"><a class="dt-back" href="#top" data-back><span aria-hidden="true">&larr;</span> Back</a></div>
<div class="dt-in"><section class="ct pf-card" aria-label="${c.name}">${ctAvatar(c)}${ctBody(c, false)}
<div class="pf-stats"><div class="pf-stat"><strong>${l.length}</strong><span>Subtitles</span></div></div></section>
<h2 class="dt-h">Subtitles by ${c.name}</h2>
<div class="ls-grid">${l.map(lrow).join('')}</div></div>`;
}

/* ---------- Join links + comments (details page) ---------- */
// Put your real WhatsApp / Facebook URLs here. Empty = shows the "link not set up" toast.
const SOCIAL = {
  whatsapp: 'https://whatsapp.com/channel/0029Vb6dIi242DccwGQfTr2R',
  telegram: 'https://t.me/m_mania_lk',
  facebook: 'https://www.facebook.com/profile.php?id=61578959931824'
};
const ICON_WA = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path fill="currentColor" stroke="none" d="M9 8.5c.2 2.6 3.9 6.3 6.5 6.5l1.3-1.3-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.5z"/></svg>';
const ICON_TG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.4 4.2 2.8 11.4c-.8.3-.8 1.4 0 1.7l4.7 1.6 1.8 5.6c.2.6.9.8 1.4.4l2.6-2.4 4.7 3.5c.6.4 1.4.1 1.6-.6l3-15.6c.2-.8-.6-1.5-1.2-1.4z"/><path d="M9.2 14.4 17.5 8" stroke="#229ed9" stroke-width="1.4" stroke-linecap="round" fill="none"/></svg>';
const ICON_FB = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v1.4H8.2v3h2.5V21h2.8z"/></svg>';
const joinCard = () => {
  const a = (k, cls, icon, label) => { const u = SOCIAL[k]; return `<a class="jn-btn ${cls}" href="${u || '#'}" ${u ? 'target="_blank" rel="noopener"' : 'data-demo'}>${icon}${label}</a>`; };
  return `<section class="jn" aria-label="Join us"><p>අලුත්ම උපසිරැසි, අප්ඩේට්ස් ලබා ගැනීමට WhatsApp, Telegram හා Facebook වෙත අප හා එක්වන්න</p><div class="jn-btns">${a('whatsapp', 'wa', ICON_WA, 'WhatsApp')}${a('facebook', 'fb', ICON_FB, 'Facebook')}${a('telegram', 'tg', ICON_TG, 'Telegram')}</div></section>`;
};

// Comments live in Firestore (`comments`); the admin can reply from the Analytics tab. Falls back to this browser if Firebase is unavailable.
const cmMem = {};
const cmLoad = id => { try { const v = JSON.parse(localStorage.getItem('mmk-comments-' + id) || '[]'); return Array.isArray(v) ? v : []; } catch { return cmMem[id] || []; } };
const cmSave = (id, l) => { cmMem[id] = l; try { localStorage.setItem('mmk-comments-' + id, JSON.stringify(l)); } catch { /* storage blocked */ } };
let cmCur = [];
// every commenter gets their own avatar colour + initial, derived from the name
const cmHue = s => { let h = 0; for (const c of s.toLowerCase()) h = (h * 31 + c.codePointAt(0)) >>> 0; return h % 360; };
const cmAgo = t => { const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? 'Just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.floor(m / 60) + ' h ago' : Math.floor(m / 1440) + ' d ago'; };
const cmReply = c => c.reply ? `<div class="cm-rp"><div class="cm-h"><span class="cm-adm">ADMIN</span><small>${c.rt ? cmAgo(c.rt) : ''}</small></div><p>${esc(c.reply)}</p></div>` : '';
const cmItem = c => `<li class="cm-i"><span class="cm-av" style="background:hsl(${cmHue(c.n)} 55% 38%)" aria-hidden="true">${esc(Array.from(c.n)[0].toUpperCase())}</span><div class="cm-b"><div class="cm-h"><strong>${esc(c.n)}</strong><small>${cmAgo(c.t)}</small></div><p>${esc(c.m)}</p>${cmReply(c)}</div></li>`;
const cmList = l => l.length ? [...l].sort((a, b) => b.t - a.t).map(cmItem).join('') : '<li class="cm-empty">තාම comments නැහැ. පළවෙනි comment එක ඔයාගෙන්ම වෙන්න!</li>';
const cmPaint = () => { const ul = $('#cmList'), h = $('#cmH'); if (ul) ul.innerHTML = cmList(cmCur); if (h) h.textContent = `Comments (${cmCur.length})`; };
const commentsBox = x => {
  const nm = (() => { try { return localStorage.getItem('mmk-cname') || ''; } catch { return ''; } })();
  return `<section class="cm" id="cm" data-id="${x.id}" aria-label="Comments"><h2 class="dt-h" id="cmH">Comments</h2>
<form class="cm-form" id="cmForm" novalidate><label>Your name<input id="cmName" type="text" maxlength="40" autocomplete="name" placeholder="Your name" value="${esc(nm)}"></label>
<label>Comment<textarea id="cmText" maxlength="500" rows="3" placeholder="Write a comment..."></textarea></label>
<button class="btn" type="submit">Post Comment</button><p class="msg" id="cmMsg" role="status"></p></form>
<ul class="cm-list" id="cmList"><li class="cm-empty">Loading…</li></ul></section>`;
};
// called after the details page is drawn: fetch this title's comments
function cmInit(id) {
  cmCur = []; 
  if (!FDB) { cmCur = cmLoad(id); return cmPaint(); }
  FDB.collection('comments').where('tid', '==', +id).get().then(snap => {
    if (!$('#cm') || $('#cm').dataset.id != id) return;
    cmCur = snap.docs.map(d => Object.assign({ id: d.id }, d.data())); cmPaint();
  }).catch(() => { cmCur = cmLoad(id); cmPaint(); });
}
document.addEventListener('submit', e => {
  if (e.target.id !== 'cmForm') return;
  e.preventDefault();
  const id = e.target.closest('#cm').dataset.id, out = $('#cmMsg');
  const n = $('#cmName').value.trim(), m = $('#cmText').value.trim();
  const last = (() => { try { return +localStorage.getItem('mmk-clast') || 0; } catch { return 0; } })();
  const err = n.length < 2 ? 'Enter your name (at least 2 characters).' : m.length < 2 ? 'Write a comment first.' : Date.now() - last < 15000 ? 'Please wait a few seconds before posting again.' : '';
  out.className = 'msg ' + (err ? 'err' : 'ok'); out.textContent = err;
  if (err) return;
  const c = { tid: +id, n, m, t: Date.now() };
  const done = () => { try { localStorage.setItem('mmk-cname', n); localStorage.setItem('mmk-clast', String(Date.now())); } catch { /* blocked */ } cmPaint(); $('#cmText').value = ''; };
  if (!FDB) { cmCur.push(c); cmSave(id, cmCur); return done(); }
  FDB.collection('comments').add(c).then(r => { cmCur.push(Object.assign({ id: r.id }, c)); done(); })
    .catch(() => { out.className = 'msg err'; out.textContent = 'Could not post the comment. Try again.'; });
});

// `up` is a full ISO time. Older values saved without a zone ('2026-12-03T07:40') were written in UTC, so treat them as UTC.
const parseUp = v => { if (!v) return null; const t = String(v); return new Date(/(Z|[+-]\d\d:?\d\d)$/.test(t) ? t : t + 'Z'); };
// Upload date chip. Set `up: '2026-12-02T20:30'` on an item for an exact date + time; otherwise the date is worked out from `days`.
const upChip = x => {
  const d = x.up ? parseUp(x.up) : new Date(Date.now() - x.days * 864e5);
  const ds = d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const label = x.up ? `${ds} &middot; ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}` : ds;
  return `<span class="rt-b up" title="Upload date"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${label}</span>${x.lastEp ? `<span class=\"rt-b up\" title=\"Latest episode\">${x.lastEp}</span>` : ''}`;
};

// Auto-scrolling "You May Also Like" rail (same idea as the NEW chips; the list is rendered twice for a seamless loop)
let simRaf = 0;
function autoScrollRail(el, n) {
  cancelAnimationFrame(simRaf);
  if (!el || !n || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SPEED = 30; // px per second
  let pos = 0, last = 0, paused = false, resume = 0;
  const loopW = () => el.children[n].offsetLeft - el.children[0].offsetLeft;
  const pause = () => { paused = true; clearTimeout(resume); };
  const play = (delay = 0) => { clearTimeout(resume); resume = setTimeout(() => { pos = el.scrollLeft; paused = false; }, delay); };
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pause(); });
  el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') play(); });
  el.addEventListener('touchstart', pause, { passive: true });
  el.addEventListener('touchend', () => play(2500), { passive: true });
  el.addEventListener('focusin', pause);
  el.addEventListener('focusout', () => play(500));
  el.addEventListener('wheel', () => { pause(); play(2500); }, { passive: true });
  const tick = t => {
    const dt = last ? Math.min(t - last, 64) : 0; last = t;
    if (!paused && !document.hidden) {
      const w = loopW();
      if (w > 0) {
        pos += SPEED * dt / 1000;
        if (pos >= w) pos -= w;
        el.scrollLeft = pos;
      }
    }
    simRaf = requestAnimationFrame(tick);
  };
  simRaf = requestAnimationFrame(tick);
}
const simDup = x => rcard(x).replace('<article class="rc"', '<article class="rc" aria-hidden="true"').replace('<button', '<button tabindex="-1"');

/* ---------- Matching video copy (Telegram Bot / Direct Download) ----------
   Tapping a row opens a popup with the qualities.
   Telegram and Direct Download: 480p / 720p / 1080p
   Per item: tgBot: { 480: 'https://t.me/..', 720: '..', 1080: '..' }   direct: { 480: '..', 720: '..', 1080: '..' }
   File size (optional): sizes: { 480: '450 MB', 720: '900 MB', 1080: '1.8 GB' }  or per source: sizes: { tg: {..}, dd: {..} }
   Encode (optional): encode: { 480: 'x264', 720: 'x265', 1080: 'HEVC' }  or per source: encode: { tg: {..}, dd: {..} }
   (a single string works for every quality; '' = Unavailable; not set = demo toast) */
const ICON_DL = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14"/></svg>';
const ICON_TGO = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 4 3 11l6 2.5L11 20l3-4 5 3z"/><path d="m9 13.5 12-9.5"/></svg>';
// make admin-pasted links safe: add https:// if missing, turn Google Drive / Dropbox share links into direct downloads
const fixUrl = u => {
  u = String(u || '').trim(); if (!u) return u;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u.replace(/^\/+/, '');
  const g = /drive\.google\.com\/file\/d\/([^/?#]+)/.exec(u) || /drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([^&#]+)/.exec(u);
  if (g) return `https://drive.google.com/uc?export=download&id=${g[1]}`;
  if (/dropbox\.com/.test(u)) return /[?&]dl=/.test(u) ? u.replace(/([?&])dl=0/, '$1dl=1') : u + (u.includes('?') ? '&' : '?') + 'dl=1';
  return u;
};
// opens/downloads a link from a click (an anchor click is not blocked like window.open can be)
const goUrl = u => { const a = document.createElement('a'); a.href = fixUrl(u); a.target = '_blank'; a.rel = 'noopener'; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); };
// ---- direct subtitle downloads: save the file from our own page, no redirect / processing page / new tab ----
const subName = (it, kind, ep, ext) => `${it.title} ${it.year}${ep ? ` S${String(ep[0]).padStart(2, '0')}E${String(ep[1]).padStart(2, '0')}` : ''} ${kind === 'si' ? 'Sinhala' : 'English'} Subtitle - MovieManiaLK${ext || '.srt'}`.replace(/[\\/:*?"<>|]+/g, '');
const saveText = (t, name) => {
  if (t.charCodeAt(0) !== 0xFEFF) t = '\uFEFF' + t;   // BOM so players read Sinhala correctly
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/plain;charset=utf-8' })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
const SUBEXT = /\.(srt|vtt|ass|txt)(?=$|[?#])/i;
// 1) a file uploaded in the admin panel (Firestore `subs`)
const ownDl = async (it, kind, ep) => {
  try {
    const d = await FDB.collection('subs').doc(ep ? `${it.id}_${kind}_${ep[0]}-${ep[1]}` : `${it.id}_${kind}`).get();
    if (!d.exists) { toast('Subtitle file not found.'); return false; }
    const f = d.data(); saveText(f.text || '', subName(it, kind, ep, ((SUBEXT.exec(f.name || '') || ['.srt'])[0]).toLowerCase())); return true;
  } catch (err) { toast('Download failed. Please try again.'); return false; }
};
// 2) a direct file link (e.g. https://files.moviemanialk.com/download/Once-More-2026-English-Subtitle.srt):
//    fetched and saved in the page. The file host must allow it (Access-Control-Allow-Origin); if it does not, fall back to a normal link.
const urlDl = async (it, kind, ep, u) => {
  try {
    const r = await fetch(fixUrl(u)); if (!r.ok) throw new Error(r.status);
    const buf = new Uint8Array(await r.arrayBuffer()), enc = buf[0] === 0xFF && buf[1] === 0xFE ? 'utf-16le' : buf[0] === 0xFE && buf[1] === 0xFF ? 'utf-16be' : 'utf-8';
    saveText(new TextDecoder(enc).decode(buf), subName(it, kind, ep, ((SUBEXT.exec(u) || ['.srt'])[0]).toLowerCase())); return true;
  } catch (err) { goUrl(u); return true; }
};
const fileDl = (it, kind, ep, u) => /^own:/.test(u) ? ownDl(it, kind, ep) : SUBEXT.test(u) ? urlDl(it, kind, ep, u) : (goUrl(u), true);

// Download button flow: 1 Normal -> 2 "Preparing Subtitle..." (spinner + note) -> 3 green "Download Started!" -> back to normal
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DL_LOAD = '<span class="dl-spin" aria-hidden="true"></span>Preparing Subtitle...';
const DL_DONE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.3 2.4 2.4 4.6-4.8"/></svg>Download Started!';
async function runDl(btn, job) {
  if (btn.classList.contains('busy')) return;
  const html = btn.innerHTML, note = document.createElement('p');
  note.className = 'dl-note'; note.textContent = 'Please wait while we prepare your file.'; note.setAttribute('role', 'status');
  btn.classList.add('busy'); btn.setAttribute('aria-busy', 'true'); btn.innerHTML = DL_LOAD; btn.after(note);
  const t0 = Date.now(); let ok = false;
  try { ok = (await job()) !== false; } catch (err) { ok = false; }
  await sleep(Math.max(0, 1000 - (Date.now() - t0)));     // always show the loading state long enough to be seen
  note.remove();
  if (!btn.isConnected) return;
  if (ok) { btn.classList.add('ok'); btn.innerHTML = DL_DONE; await sleep(2600); }
  if (!btn.isConnected) return;
  btn.classList.remove('busy', 'ok'); btn.removeAttribute('aria-busy'); btn.innerHTML = html;
}
const VC = {
  tg: { name: 'Telegram Bot', title: 'Telegram Download', icon: ICON_TGO, key: 'tgBot', q: ['480', '720', '1080'] },
  dd: { name: 'Direct Download', title: 'Direct Download', icon: ICON_DL, key: 'direct', q: ['480', '720', '1080'] }
};
let vcItem = null;
const vcSize = (x, k, q) => { const z = x.sizes; return z && (z[k] && typeof z[k] === 'object' ? z[k][q] : z[q]) || ''; };
const vcEnc = (x, k, q) => { const z = x.encode; return z && (z[k] && typeof z[k] === 'object' ? z[k][q] : z[q]) || ''; };
const vcUrl = (x, k, q) => { const v = x[VC[k].key]; return v && typeof v === 'object' ? v[q] : v; };
// TV: each episode can carry its own tgBot / direct links; an episode without links shows "Unavailable"
function vcEff(x, si, ei) {
  if (!(x.episodes && Object.keys(x.episodes).length)) return x;
  const e = x.episodes[si + '-' + ei] || {};
  return { ...x, tgBot: e.tgBot || '', direct: e.direct || '', sizes: e.sizes || x.sizes, encode: e.encode || x.encode };
}
function videoCopy(x0, si = 1, ei = 1) {
  const x = vcEff(x0, si, ei);
  vcItem = x;
  const row = k => {
    const on = VC[k].q.some(q => vcUrl(x, k, q) !== '');
    const inner = `<span class="vc-i">${VC[k].icon}</span><span class="vc-n">${VC[k].name}</span>${on ? '' : '<span class="vc-s off">Unavailable</span>'}`;
    return on ? `<button type="button" class="vc-row ${k}" data-vc="${k}" aria-haspopup="dialog">${inner}</button>` : `<div class="vc-row ${k} off">${inner}</div>`;
  };
  return `<div class="vc"><h2 class="vc-t">මෙම උපසිරැසියට ගැළපෙන වීඩියෝ පිටපත ලබාගන්න <span>(Download the matching video file for this subtitle)</span> 👇</h2>
<div class="vc-box">${row('tg')}${row('dd')}</div></div>`;
}
function closeVc() { const m = $('#vcPop'); if (m) { m.remove(); document.removeEventListener('keydown', vcKey); } }
function vcKey(e) { if (e.key === 'Escape') closeVc(); }
function openVc(k) {
  closeVc();
  const x = vcItem; if (!x) return;
  const d = VC[k];
  const opts = d.q.map(q => {
    const u = vcUrl(x, k, q), off = u === '';
    const tag = off ? 'div' : u ? 'a' : 'button';
    const at = off ? ' class="vc-opt off"' : u ? ` class="vc-opt" href="${fixUrl(u)}" target="_blank" rel="noopener"` : ` type="button" class="vc-opt" data-vcq="${q}"`;
    return `<${tag}${at}><span class="vc-i">${d.icon}</span><span class="vc-n">${q}p${[vcSize(x, k, q), vcEnc(x, k, q)].filter(Boolean).length ? `<small>${[vcSize(x, k, q), vcEnc(x, k, q)].filter(Boolean).join(' · ')}</small>` : ''}</span><span class="vc-s${off ? ' off' : ''}">${off ? 'Unavailable' : 'Download'}</span></${tag}>`;
  }).join('');
  const el = document.createElement('div');
  el.id = 'vcPop'; el.className = 'vc-pop'; el.dataset.k = k;
  el.innerHTML = `<div class="vc-sheet" role="dialog" aria-modal="true" aria-label="${d.title}"><div class="vc-head"><h3>${d.title}</h3><button type="button" class="vc-x" data-vcx aria-label="Close">&times;</button></div><div class="vc-opts">${opts}</div></div>`;
  document.body.appendChild(el);
  document.addEventListener('keydown', vcKey);
  const f = $('.vc-opt:not(.off)', el); if (f) f.focus();
}

/* ---------- TV episode navigation: All Episodes / Previous / Next ---------- */
let epX = null, pendingEp = null;
const epPer = (x, sn) => { const c = x.seasonEps && +x.seasonEps[sn]; return c > 0 ? c : Math.max(1, Math.round(x.eps / x.seasons)); };
const epHas = (x, sn, en) => { const e = x.episodes && x.episodes[sn + '-' + en]; return !!(e && (e.si || e.en)); };
function epNav(x) {
  epX = x;
  return `<div class="ep-nav"><div class="ep-cur" id="epCur" aria-live="polite"></div><button type="button" class="ep-btn" data-ep="all">All Episodes</button>
<div class="ep-row"><button type="button" class="ep-btn" id="epPrev" data-ep="prev">Previous Episode</button><button type="button" class="ep-btn red" id="epNext" data-ep="next">Next Episode</button></div></div>`;
}
function epSync() {
  const s = $('#detail #sSel'), e = $('#detail #eSel');
  if (!s || !e || !epX) return;
  const si = +s.value, ei = +e.value, p = $('#epPrev'), n = $('#epNext'), c = $('#epCur');
  if (p) p.disabled = si === 1 && ei === 1;
  if (n) n.disabled = si === epX.seasons && ei === epPer(epX, si);
  if (isTV(epX) && /^movie-/.test(keyNow())) { const u = pathFor('movie-' + epX.id, [si, ei]); if (u !== location.pathname + location.search) { history.replaceState(null, '', u); lastHref = location.href; } }
  const w = $('#detail .vc'); if (w && epX.si) w.outerHTML = videoCopy(epX, si, ei);
  if (c) c.innerHTML = `Season ${si} &middot; Episode ${ei}${epX.episodes && Object.keys(epX.episodes).length && !epHas(epX, si, ei) ? ' <small>(subtitle එකක් තාම නැහැ)</small>' : ''}`;
}
function epSet(si, ei) {
  const s = $('#detail #sSel'), e = $('#detail #eSel');
  s.value = si;
  e.innerHTML = Array.from({ length: epPer(epX, si) }, (_, i) => `<option>${i + 1}</option>`).join('');
  e.value = ei; epSync();
}
function epAction(a) {
  const s = $('#detail #sSel'), e = $('#detail #eSel');
  if (!s || !e || !epX) return;
  let si = +s.value, ei = +e.value;
  if (a === 'all') { if (hasEps(epX)) nav('episodes-' + epX.id); else openEps(si, ei); return; }
  if (a === 'next') { if (ei < epPer(epX, si)) ei++; else if (si < epX.seasons) { si++; ei = 1; } else return; }
  else { if (ei > 1) ei--; else if (si > 1) { si--; ei = epPer(epX, si); } else return; }
  epSet(si, ei);
}
function openEps(cs, ce) {
  closeVc();
  const any = !!(epX.episodes && Object.keys(epX.episodes).length);
  const body = Array.from({ length: epX.seasons }, (_, i) => i + 1).map(si =>
    `<h4>Season ${si}</h4><div class="ep-grid">${Array.from({ length: epPer(epX, si) }, (_, j) => j + 1).map(ei =>
      `<button type="button" class="ep-n${si === cs && ei === ce ? ' on' : ''}${any && !epHas(epX, si, ei) ? ' no' : ''}" data-epgo="${si}-${ei}">${ei}</button>`).join('')}</div>`).join('');
  const el = document.createElement('div');
  el.id = 'vcPop'; el.className = 'vc-pop'; el.dataset.k = 'ep';
  el.innerHTML = `<div class="vc-sheet ep-sheet" role="dialog" aria-modal="true" aria-label="All Episodes"><div class="vc-head"><h3>All Episodes</h3><button type="button" class="vc-x" data-vcx aria-label="Close">&times;</button></div><div class="ep-scroll">${body}</div></div>`;
  document.body.appendChild(el);
  document.addEventListener('keydown', vcKey);
  const on = $('.ep-n.on', el); if (on) on.scrollIntoView({ block: 'center' });
}

function renderDetail(x) {
  const tv = isTV(x), per = tv ? Math.max(1, Math.round(x.eps / x.seasons)) : 0;
  const opts = n => Array.from({ length: n }, (_, i) => `<option>${i + 1}</option>`).join('');
  document.title = `${fullTitle(x)} | MovieManiaLK`;
  const bgUrl = x.back ? `${IMG}w1280${x.back}` : '';
  const sim = ITEMS.filter(i => i.id !== x.id)
    .map(i => ({ i, s: (i.type === x.type ? 2 : 0) + i.genre.filter(g => x.genre.includes(g)).length }))
    .sort((p, q) => q.s - p.s || p.i.days - q.i.days).slice(0, 8).map(o => o.i);
  // Release-match notice. Default is WEB; set `rel: 'BluRay'` on an item to change it, or `rel: ''` to hide it.
  const rel = x.rel === undefined ? 'WEB' : x.rel;
  // Custom note from admin (`relText`): any text, and [text in square brackets] turns green. A single "-" hides the box.
  const relTxt = (x.relText || '').trim();
  const relBox = x.si && (relTxt ? relTxt !== '-' : rel) ? `<div class="rl"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.3 2.4 2.4 4.6-4.8"/></svg><span>${relTxt ? esc(relTxt).replace(/\[(.+?)\]/g, '<b>$1</b>') : `මෙම උපසිරැසිය <b>${rel} පිටපත් සඳහා ගැළපේ</b>`}</span></div>` : '';
  const dl = x.si
    ? `${tv ? `<div class="sel" style="display:none" aria-hidden="true"><label>Season<select id="sSel">${opts(x.seasons)}</select></label><label>Episode<select id="eSel">${opts(epPer(x, 1))}</select></label></div>` : ''}
<button class="btn dt-dl" data-dl="Sinhala"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14"/></svg>Download Sinhala Subtitle</button>`
    : `<p class="dt-none">මේකට Sinhala subtitle එකක් තාම නැහැ.</p>`;
  $('#detail').innerHTML = `<div class="dt-top"><a class="dt-back" href="#top" data-back><span aria-hidden="true">&larr;</span> Back</a></div>
<div class="dt-hero"><div class="dt-bg" style="${bgUrl ? `background-image:url(${bgUrl})` : ''}"></div><div class="dt-shade"></div></div>
<div class="dt-in">
<div class="dt-head">
<div class="dt-title"><h1>${fullTitle(x)}</h1><div class="dt-rate"><span class="rt-b imdb" title="IMDb rating"><b>IMDb</b>${x.rating.toFixed(1)}<small>/10</small></span>${x.tmdb ? `<span class="rt-b tmdb" title="TMDB rating"><b>TMDB</b>${x.tmdb.toFixed(1)}<small>/10</small></span>` : ''}${upChip(x)}</div>
<p class="dt-meta">${x.year} &middot; ${TYPE_LABEL[x.type] || kind(x)}</p>
${infoChips(x)}<div class="dt-chips">${x.genre.map(g => `<span>${g}</span>`).join('')}</div></div></div>
<h2 class="dt-h">Plot (කතාව)</h2>
<p class="dt-syn" id="dtSyn">${descOf(x)}</p>
<section class="dt-dlbox" id="dtCard">${relBox}${dl}${x.si && tv ? epNav(x) : ''}</section>
${joinCard()}
${contribCard(x)}
${commentsBox(x)}
<h2 class="dt-h">You May Also Like</h2>
<div class="rail2" id="dtSim">${sim.map(rcard).join('')}${sim.map(simDup).join('')}</div>
</div>
`;
  autoScrollRail($('#dtSim'), sim.length);
  epSync();
  cmInit(x.id);
}

/* ---------- All Episodes page (#episodes-<id>): lists only the episodes that have a subtitle ---------- */
const epsId = k => { const m = /^episodes-(\d+)$/.exec(k), x = m && find(m[1]); return x && isTV(x) ? +m[1] : 0; };
const pad2 = n => String(n).padStart(2, '0');
function renderEpisodes(x) {
  document.title = `${x.title} \u2013 All Episodes | MovieManiaLK Sub`;
  const bg = x.back ? `${IMG}w1280${x.back}` : x.poster ? `${IMG}w500${x.poster}` : '';
  const rel = x.rel === undefined ? 'WEB' : x.rel, by = {};
  Object.keys(x.episodes || {}).forEach(k => {
    const [s, e] = k.split('-').map(Number), v = x.episodes[k];
    if (v && (v.si || v.en)) (by[s] ||= []).push([e, v]);
  });
  const body = Object.keys(by).map(Number).sort((a, b) => a - b).map(s => {
    const l = by[s].sort((a, b) => a[0] - b[0]);
    return `<div class="eps-sh"><h2>Season ${s}</h2><small>${l.length} Episode${l.length > 1 ? 's' : ''}</small></div>` + l.map(([e, v]) => {
      return `<article class="ec"><span class="ec-s">S${pad2(s)} E${pad2(e)}</span>
<div class="ec-body"><h3>Episode ${e}</h3><p class="ec-t">${e} \u0DC0\u0DB1 \u0D9A\u0DDC\u0da7\u0dc3</p><p class="ec-m"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>${v.runtime ? `<i></i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>~ ${v.runtime} min` : ''}</p></div>
<div class="ec-act">${v.si ? `<button type="button" class="btn" data-epdl="${s}-${e}|si">Sinhala Subtitle</button>` : ''}${v.en ? `<button type="button" class="btn ghost" data-epdl="${s}-${e}|en">English Subtitle</button>` : ''}</div></article>`;
    }).join('');
  }).join('') || '<p class="dt-none">Episode subtitles තාම add කරලා නැහැ.</p>';
  $('#eps').innerHTML = `<div class="dt-top"><a class="dt-back" href="/" data-back><span aria-hidden="true">&larr;</span> Back</a></div>
<div class="dt-hero"><div class="dt-bg${x.back ? '' : ' pos'}" style="${bg ? `background-image:url(${bg})` : ''}"></div><div class="dt-shade"></div></div>
<div class="dt-in"><div class="dt-head"><div class="dt-title"><h1>${fullTitle(x)}</h1><p class="dt-meta">${x.year} &middot; ${TYPE_LABEL[x.type] || kind(x)}</p>${infoChips(x)}<div class="dt-chips">${x.genre.map(g => `<span>${g}</span>`).join('')}</div></div></div>
<p class="dt-syn" style="margin-top:18px">${descOf(x)}</p>${body}</div>`;
}

const pos = {};
let curKey = '', navs = 0, dtObs = null;
const origTitle = document.title;
const detailId = k => { const m = /^movie-(\d+)$/.exec(k); return m && find(m[1]) ? +m[1] : 0; };
history.scrollRestoration = 'manual';

/* ---------- Router: clean URLs ----------
   /subtitles/clayface-2026                 movie page
   /subtitles/trinity-2026                  TV series -> all episodes page
   /subtitles/trinity-2026?season=1&episode=7   one episode (download page)
   /profile/<id>  /genre/<slug>  /all-movies  /all-series  /all-kdrama  /all-genres
   Section anchors on the home page (#top, #latest, #request ...) stay as normal hash links.
   Old /movie/12, /episodes/12 and #movie-12 links still work and are rewritten to the new URL. */
const slugOf = x => gSlug(x.title) + '-' + x.year;
const bySlug = s => ITEMS.find(i => slugOf(i) === s);
const hasEps = x => !!(x.episodes && Object.keys(x.episodes).length);
const qEp = () => { const q = new URLSearchParams(location.search), s = +q.get('season'), e = +q.get('episode'); return s > 0 && e > 0 ? [s, e] : null; };
const isPageKey = k => /^(movie|episodes|profile)-[^/]+$/.test(k) || !!listDef(k);
const pathFor = (k, ep) => {
  const m = /^(movie|episodes)-(\d+)$/.exec(k), x = m && find(m[2]);
  if (x) return `/subtitles/${slugOf(x)}${m[1] === 'movie' && ep ? `?season=${ep[0]}&episode=${ep[1]}` : ''}`;
  const g = /^(profile|genre)-(.+)$/.exec(k);
  return g ? `/${g[1]}/${g[2]}` : '/' + k;
};
const keyNow = () => {
  const p = decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g, '').replace(/^index\.html$/, '');
  if (!p) return location.hash.slice(1);
  let m = /^subtitles\/([^/]+)$/.exec(p);
  if (m) {
    const x = bySlug(m[1]);
    if (!x) return 'subtitles-' + m[1];
    return isTV(x) && hasEps(x) && !qEp() ? 'episodes-' + x.id : 'movie-' + x.id;
  }
  m = /^(movie|episodes|profile|genre)\/(.+)$/.exec(p);
  return m ? m[1] + '-' + m[2] : p;
};
function nav(key, ep) {
  const url = isPageKey(key) ? pathFor(key, ep) : '/' + (key ? '#' + key : '');
  if (url === location.pathname + location.search + location.hash) return;
  history.pushState(null, '', url); go();
}
let lastHref = '';
function go() { if (location.href === lastHref) return; lastHref = location.href; route(); }

/* ---------- SEO: per-page title, description, canonical, Open Graph and JSON-LD ---------- */
function metaTag(k, v, prop = 'name') {
  let m = document.head.querySelector(`meta[${prop}="${k}"]`);
  if (!m) { m = document.createElement('meta'); m.setAttribute(prop, k); document.head.appendChild(m); }
  m.content = v;
}
function seo(x, kind, key) {
  const SITE = 'MovieManiaLK Sub', home = 'Sinhala subtitles for movies, TV series, K-Drama and anime.';
  let title = origTitle, desc = home, path = location.pathname + location.search, img = '', type = 'website', ld = null;
  if (x) {
    const tv = isTV(x), name = `${x.title} (${x.year})`, ep = qEp();
    const ov = descOf(x).replace(/\s+/g, ' ').slice(0, 150);
    img = x.back ? `${IMG}w1280${x.back}` : x.poster ? `${IMG}w500${x.poster}` : '';
    type = tv ? 'video.tv_show' : 'video.movie';
    if (kind === 'eps') {
      title = `${name} All Episodes Sinhala Subtitles | ${SITE}`;
      desc = `${name} \u0DC3\u0DD2\u0D82\u0DC4\u0DBD \u0D8B\u0DB4\u0DC3\u0DD2\u0DBB\u0DD0\u0DC3\u0DD2 \u2013 download Sinhala subtitles for every episode. ${ov}`;
      path = pathFor('episodes-' + x.id);
    } else {
      title = `${name}${tv && ep ? ` S${pad2(ep[0])}E${pad2(ep[1])}` : ''} Sinhala Subtitles | ${SITE}`;
      desc = `Download ${name}${tv && ep ? ` Season ${ep[0]} Episode ${ep[1]}` : ''} Sinhala subtitles (\u0DC3\u0DD2\u0D82\u0DC4\u0DBD \u0D8B\u0DB4\u0DC3\u0DD2\u0DBB\u0DD0\u0DC3\u0DD2). ${ov}`;
      path = pathFor('movie-' + x.id, tv ? ep : null);
    }
    ld = { '@context': 'https://schema.org', '@type': tv ? 'TVSeries' : 'Movie', name: x.title, datePublished: String(x.year),
      description: descOf(x) || undefined, image: img || undefined, genre: x.genre, url: location.origin + path };
  } else if (kind === 'list') {
    title = `${listDef(key)[0]} Sinhala Subtitles | ${SITE}`; path = pathFor(key);
  } else if (kind === 'profile') {
    title = document.title; path = location.pathname;
  } else path = '/';
  document.title = title;
  const url = location.origin + path;
  let c = document.head.querySelector('link[rel="canonical"]');
  if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.appendChild(c); }
  c.href = url;
  metaTag('description', desc);
  [['og:title', title], ['og:description', desc], ['og:url', url], ['og:type', type], ['og:site_name', SITE], ['og:image', img]].forEach(([k, v]) => metaTag(k, v, 'property'));
  metaTag('twitter:card', img ? 'summary_large_image' : 'summary'); metaTag('twitter:title', title); metaTag('twitter:description', desc);
  let s = document.getElementById('ld');
  if (ld) { if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ld'; document.head.appendChild(s); } s.textContent = JSON.stringify(ld); }
  else if (s) s.remove();
}

function route() {
  const lg = location.hash.slice(1), home = !location.pathname.replace(/\/|index\.html/g, '');
  let key = home && lg && isPageKey(lg) ? lg : keyNow();
  const mk = /^movie-(\d+)$/.exec(key), mx = mk && find(mk[1]);
  if (mx && isTV(mx) && hasEps(mx) && !qEp()) key = 'episodes-' + mx.id;      // a series opens on its episode list
  const cx = /^(movie|episodes)-(\d+)$/.exec(key);
  if (cx && find(cx[2])) { const w = pathFor(key, qEp()); if (w !== location.pathname + location.search) history.replaceState(null, '', w); }
  else if (home && lg && isPageKey(lg)) history.replaceState(null, '', pathFor(lg));
  const prevKey = curKey;
  pos[prevKey] = window.scrollY;
  const d = detailId(key), p = profileId(key), ps = epsId(key), isL = !!listDef(key);
  const fromView = detailId(prevKey) || profileId(prevKey) || epsId(prevKey) || !!listDef(prevKey);
  const restore = () => requestAnimationFrame(() => window.scrollTo(0, pos[key] ?? 0));
  cancelAnimationFrame(simRaf);
  if (dtObs) { dtObs.disconnect(); dtObs = null; }
  document.body.classList.toggle('is-list', isL);
  document.body.classList.toggle('is-detail', !!d);
  document.body.classList.toggle('is-profile', !!p);
  document.body.classList.toggle('is-eps', !!ps);
  if (d) {
    pendingEp = qEp(); renderDetail(find(d)); window.scrollTo(0, 0);
    if (pendingEp && epX && pendingEp[0] <= epX.seasons && pendingEp[1] <= epPer(epX, pendingEp[0]) && $('#detail #sSel')) {
      epSet(pendingEp[0], pendingEp[1]);
      requestAnimationFrame(() => { const c = $('#epCur'); if (c) c.scrollIntoView({ block: 'center' }); });
    }
    pendingEp = null;
  }
  else if (ps) { renderEpisodes(find(ps)); window.scrollTo(0, 0); }
  else if (p) { renderProfile(CONTRIBUTORS[p]); window.scrollTo(0, 0); }
  else {
    document.title = origTitle;
    if (isL) {
      if (!(listKey === key && detailId(prevKey))) listPage = 1;
      listKey = key; renderList();
      detailId(prevKey) ? restore() : window.scrollTo(0, 0);
    } else if (fromView) {
      if (detailId(prevKey) && pos[key] !== undefined) restore();
      else { const t = key && document.getElementById(key); t ? t.scrollIntoView() : window.scrollTo(0, 0); }
    }
  }
  seo(d ? find(d) : ps ? find(ps) : null, ps ? 'eps' : d ? 'detail' : p ? 'profile' : isL ? 'list' : 'home', key);
  curKey = key; navs++;
  try { window.__trk && window.__trk(key, d || ps); } catch { /* analytics must never break the page */ }
}
window.addEventListener('popstate', go);
window.addEventListener('hashchange', go);
go();

document.addEventListener('change', e => { if (e.target.closest && e.target.closest('#detail') && (e.target.id === 'sSel' || e.target.id === 'eSel')) epSync(); });

/* Genre dropdown events */
document.addEventListener('click', e => {
  const t = e.target;
  if (!t.closest) return;
  if (t.closest('#gddBtn')) { return $('#gdd').classList.contains('open') ? closeDd(true) : openDd(); }
  const li = t.closest('#gddList li');
  if (li) { selectGenre(+li.dataset.gi); return closeDd(true); }
  if (t.closest('[data-gretry]')) return paintGenreResults(true);
  if (!t.closest('#gdd')) closeDd();
});
document.addEventListener('keydown', e => {
  const open = $('#gdd') && $('#gdd').classList.contains('open');
  if (e.target.id === 'gddBtn' && ['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); return openDd(); }
  if (!open || e.target.id !== 'gddList') return;
  if (e.key === 'ArrowDown') { e.preventDefault(); setAct(gAct + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); setAct(gAct - 1); }
  else if (e.key === 'Home') { e.preventDefault(); setAct(0); }
  else if (e.key === 'End') { e.preventDefault(); setAct(GENRE_OPTS.length - 1); }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectGenre(gAct); closeDd(true); }
  else if (e.key === 'Escape') { e.preventDefault(); closeDd(true); }
  else if (e.key === 'Tab') closeDd();
});


/* ---------- Firebase live data (titles managed from admin.html) ---------- */
const firebaseConfig = {
  apiKey: "AIzaSyAi-IMmy6ugEuxYt4LYQdj3qMak02XAEx0",
  authDomain: "cinzzon-moviehub.firebaseapp.com",
  projectId: "cinzzon-moviehub",
  storageBucket: "cinzzon-moviehub.firebasestorage.app",
  messagingSenderId: "973294173535",
  appId: "1:973294173535:web:e86fc4498fb972d71b8aea"
};
let FDB = null;
try { if (window.firebase) { firebase.initializeApp(firebaseConfig); FDB = firebase.firestore(); } } catch (err) { console.warn(err); }

function loadLive() {
  if (!FDB) return;
  FDB.collection('titles').get().then(snap => {
    if (snap.empty) return; // nothing added yet: keep the sample data
    const now = Date.now();
    const list = snap.docs.map(d => {
      const x = d.data();
      const t = x.up ? parseUp(x.up).getTime() : (x.created && x.created.toMillis ? x.created.toMillis() : now);
      return Object.assign(x, {
        id: +d.id, days: Math.max(0, Math.floor((now - t) / 864e5)),
        genre: x.genre || [], overview: x.overview || '', rating: +x.rating || 0, tmdb: +x.tmdb || 0,
        seasons: +x.seasons || 0, eps: +x.eps || 0, dl: +x.dl || 0
      });
    });
    ITEMS.length = 0; ITEMS.push(...list);
    renderRails(); renderNew(); renderStatic(); collage(); route();
  }).catch(err => console.warn('Firestore:', err));
}
loadLive();

/* ---------- Analytics (read in admin.html -> Analytics tab) ----------
   stats/<YYYY-MM-DD, Sri Lanka time> = { views, visitors, dl }   titles/<id>.views = per-title page views */
(() => {
  if (!FDB) return;
  const inc = firebase.firestore.FieldValue.increment;
  const day = () => new Date(Date.now() + 19800000).toISOString().slice(0, 10);
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { /* blocked */ } return null; };
  const ss = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch { /* blocked */ } return null; };
  const bump = o => FDB.collection('stats').doc(day()).set(o, { merge: true }).catch(() => {});
  let last = '';
  window.__trk = (key, tid) => {
    if (!key || key === last) return; last = key;
    const o = { views: inc(1) };
    if (ls('mmk-vday') !== day()) { ls('mmk-vday', day()); o.visitors = inc(1); }   // one unique visitor per browser per day
    bump(o);
    if (tid && ss('mmk-t' + tid) !== '1') { ss('mmk-t' + tid, '1'); FDB.collection('titles').doc(String(tid)).update({ views: inc(1) }).catch(() => {}); }
  };
  window.__trkDl = () => bump({ dl: inc(1) });
  window.__trk(curKey, detailId(curKey) || epsId(curKey));   // the first page was drawn before Firebase was ready
})();
