// Vercel serverless function: /sitemap.xml is rewritten to this (see vercel.json).
// It reads every title from Firestore, so new movies / series / episodes appear in the sitemap automatically.
const PROJECT = 'cinzzon-moviehub';
const KEY = 'AIzaSyAi-IMmy6ugEuxYt4LYQdj3qMak02XAEx0';

// same slug rules as the site (app.js): title-year, e.g. "clayface-2026"
const slug = n => String(n).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const val = f => f && (f.stringValue ?? f.integerValue ?? f.timestampValue ?? '');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function loadTitles() {
  const out = [];
  let token = '';
  do {
    const q = new URLSearchParams({ pageSize: '300', key: KEY });
    ['title', 'year', 'up', 'created', 'genre', 'seasons', 'episodes'].forEach(f => q.append('mask.fieldPaths', f));
    if (token) q.set('pageToken', token);
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/titles?${q}`);
    if (!r.ok) throw new Error('Firestore ' + r.status);
    const j = await r.json();
    for (const d of j.documents || []) {
      const f = d.fields || {}, eps = [];
      const em = (f.episodes && f.episodes.mapValue && f.episodes.mapValue.fields) || {};
      for (const k of Object.keys(em)) {
        const e = (em[k].mapValue && em[k].mapValue.fields) || {};
        if (val(e.si) || val(e.en)) { const [s, n] = k.split('-'); eps.push([s, n]); }
      }
      out.push({
        title: val(f.title), year: val(f.year), up: val(f.up), created: val(f.created),
        genre: ((f.genre && f.genre.arrayValue && f.genre.arrayValue.values) || []).map(v => v.stringValue),
        eps
      });
    }
    token = j.nextPageToken || '';
  } while (token);
  return out;
}

const day = x => { const d = new Date(x); return isNaN(d) ? '' : d.toISOString().slice(0, 10); };

module.exports = async (req, res) => {
  const host = (process.env.SITE_URL || `https://${req.headers['x-forwarded-host'] || req.headers.host}`).replace(/\/$/, '');
  try {
    const items = await loadTitles();
    const urls = [], seen = new Set(), genres = new Set();
    const add = (path, pri, freq, lm) => urls.push({ loc: host + path, pri, freq, lm });
    const newest = items.map(x => day(x.up || x.created)).filter(Boolean).sort().pop() || '';

    add('/', '1.0', 'daily', newest);
    ['all-movies', 'all-series', 'all-kdrama', 'all-genres'].forEach(p => add('/' + p, '0.8', 'daily', newest));

    for (const x of items) {
      if (!x.title || !x.year) continue;
      const s = slug(x.title) + '-' + x.year;
      if (!slug(x.title) || seen.has(s)) continue;
      seen.add(s);
      const lm = day(x.up || x.created);
      add('/subtitles/' + s, '0.8', 'weekly', lm);
      x.eps.sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach(([se, ep]) => add(`/subtitles/${s}?season=${se}&episode=${ep}`, '0.6', 'monthly', lm));
      x.genre.forEach(g => g && genres.add(slug(g)));
    }
    [...genres].filter(Boolean).sort().forEach(g => add('/genre/' + g, '0.5', 'weekly', newest));

    const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map(u => `  <url><loc>${esc(u.loc)}</loc>${u.lm ? `<lastmod>${u.lm}</lastmod>` : ''}<changefreq>${u.freq}</changefreq><priority>${u.pri}</priority></url>`).join('\n') +
      '\n</urlset>\n';
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.status(200).send(xml);
  } catch (err) {
    res.status(500).setHeader('Content-Type', 'text/plain');
    res.send('Sitemap error: ' + err.message);
  }
};
