// /robots.txt is rewritten to this (see vercel.json) so the Sitemap line always uses your real domain.
module.exports = (req, res) => {
  const host = (process.env.SITE_URL || `https://${req.headers['x-forwarded-host'] || req.headers.host}`).replace(/\/$/, '');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400');
  res.status(200).send(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${host}/sitemap.xml\n`);
};
