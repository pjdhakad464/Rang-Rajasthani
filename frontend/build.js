const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');

const site = JSON.parse(fs.readFileSync(path.join(SRC, 'data', 'site.json'), 'utf8'));
const pillars = JSON.parse(fs.readFileSync(path.join(SRC, 'data', 'pillars.json'), 'utf8'));

const ICONS = {
  'book-mic': `<svg class="rang-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v16H4.5A2.5 2.5 0 0 0 2 21V5.5Z"/>
    <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v16h6.5a2.5 2.5 0 0 1 2.5 2V5.5Z"/>
    <path d="M16.5 8.5h2"/>
    <path d="M16.5 12h2"/>
    <circle cx="6.5" cy="9" r="1.75"/>
    <path d="M6.5 10.75V14"/>
  </svg>`,
  'storefront': `<svg class="rang-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 9l1.5-5h15L21 9"/>
    <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>
    <path d="M5 11.5V20h14v-8.5"/>
    <path d="M9.5 20v-5h5v5"/>
  </svg>`,
  'scales': `<svg class="rang-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 3v17"/>
    <path d="M7 20h10"/>
    <path d="M5 7h14"/>
    <path d="M5 7l-2.5 6h5L5 7Z"/>
    <path d="M19 7l-2.5 6h5L19 7Z"/>
  </svg>`,
  'lotus': `<svg class="rang-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 4c2.4 3.1 3.3 6.2 2.4 9.5-.7 2.2-2.4 3.5-2.4 3.5s-1.7-1.3-2.4-3.5C8.7 10.2 9.6 7.1 12 4Z"/>
    <path d="M12 17c-3.8-.5-6.8-2.8-8-6.5 3.1.2 5.4 1.6 6.8 3.9"/>
    <path d="M12 17c3.8-.5 6.8-2.8 8-6.5-3.1.2-5.4 1.6-6.8 3.9"/>
    <path d="M4.5 18.5c2.2 1 4.8 1.5 7.5 1.5s5.3-.5 7.5-1.5"/>
  </svg>`
};

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function copyDir(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function renderSocialList(compact = false) {
  return site.socials
    .map((s) => {
      if (s.url) {
        return `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.platform)}: ${escapeHtml(s.handle)}</a></li>`;
      }
      return `<li class="social-pending"><span class="social-platform">${escapeHtml(s.platform)}:</span> <span class="placeholder-inline">${escapeHtml(compact ? 'Handle to be confirmed' : s.handle)}</span></li>`;
    })
    .join('\n          ');
}

function renderPillarCards() {
  return pillars
    .map((p) => {
      const icon = ICONS[p.icon] || '';
      const pageHref = p.href.replace(/^\//, '');
      return `<a class="pillar-card pillar-card--${p.colorKey}" href="${pageHref}">
        <div class="pillar-card__top">
          <span class="pillar-card__icon">${icon}</span>
          <span class="pillar-card__meaning">${escapeHtml(p.meaning)}</span>
        </div>
        <h3 class="pillar-card__title">${escapeHtml(p.name)}</h3>
        <p class="pillar-card__subtitle">${escapeHtml(p.subtitle)}</p>
        <span class="pillar-card__link">Explore ${escapeHtml(p.name)} &rarr;</span>
      </a>`;
    })
    .join('\n      ');
}

function build() {
  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST, { recursive: true });

  copyDir(path.join(SRC, 'assets'), path.join(DIST, 'assets'));

  const cssHash = crypto
    .createHash('sha256')
    .update(fs.readFileSync(path.join(DIST, 'assets', 'css', 'style.css')))
    .digest('hex')
    .slice(0, 8);
  const jsHash = crypto
    .createHash('sha256')
    .update(fs.readFileSync(path.join(DIST, 'assets', 'js', 'main.js')))
    .digest('hex')
    .slice(0, 8);

  const headTpl = fs.readFileSync(path.join(SRC, 'partials', 'head.html'), 'utf8')
    .replace('assets/css/style.css', `assets/css/style.css?v=${cssHash}`);
  const headerTpl = fs.readFileSync(path.join(SRC, 'partials', 'header.html'), 'utf8');
  const footerTpl = fs.readFileSync(path.join(SRC, 'partials', 'footer.html'), 'utf8')
    .replace('assets/js/main.js', `assets/js/main.js?v=${jsHash}`);

  const pagesDir = path.join(SRC, 'pages');
  const pageFiles = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.html'));
  const builtUrls = [];

  for (const file of pageFiles) {
    const raw = fs.readFileSync(path.join(pagesDir, file), 'utf8');
    const metaMatch = raw.match(/^<!--\s*META\s*(\{[\s\S]*?\})\s*-->\s*/);
    if (!metaMatch) {
      throw new Error(`Missing <!-- META {...} --> block in src/pages/${file}`);
    }
    const meta = JSON.parse(metaMatch[1]);
    const body = raw.slice(metaMatch[0].length);

    const canonicalUrl = file === 'index.html' ? `${site.baseUrl}/` : `${site.baseUrl}/${file}`;
    builtUrls.push({ file, canonicalUrl, priority: file === 'index.html' ? '1.0' : '0.8' });

    const headHtml = headTpl
      .replaceAll('{{PAGE_TITLE}}', escapeHtml(meta.title))
      .replaceAll('{{PAGE_DESCRIPTION}}', escapeHtml(meta.description))
      .replaceAll('{{CANONICAL_URL}}', escapeHtml(canonicalUrl))
      .replaceAll('{{SITE_NAME}}', escapeHtml(site.siteName))
      .replaceAll('{{THEME_ACCENT}}', escapeHtml(meta.accent || '#1A3A6B'));

    const activeKey = meta.nav || '';
    const headerHtml = headerTpl.replace(/<a\b[^>]*data-nav="([^"]+)"[^>]*>/g, (tag, key) => {
      if (key !== activeKey) return tag;
      if (/\bclass="([^"]*)"/.test(tag)) {
        return tag.replace(/\bclass="([^"]*)"/, 'class="$1 is-active" aria-current="page"');
      }
      return tag.replace(`data-nav="${key}"`, `data-nav="${key}" aria-current="page" class="is-active"`);
    });

    const footerHtml = footerTpl
      .replaceAll('{{LEGAL_STATUS}}', escapeHtml(site.legalStatus))
      .replaceAll('{{SISTER_DESC}}', escapeHtml(site.sisterOrg.description))
      .replaceAll('{{SISTER_URL}}', escapeHtml(site.sisterOrg.url))
      .replaceAll('{{SITE_EMAIL}}', escapeHtml(site.contact.email))
      .replaceAll('{{SITE_LOCATION}}', escapeHtml(site.contact.location))
      .replaceAll('{{SOCIAL_LIST_COMPACT}}', renderSocialList(true));

    let fullHtml = body
      .replace('{{HEAD}}', headHtml)
      .replace('{{HEADER}}', headerHtml)
      .replace('{{FOOTER}}', footerHtml)
      .replaceAll('{{PILLAR_CARDS}}', renderPillarCards())
      .replaceAll('{{SOCIAL_LIST_FULL}}', renderSocialList(false))
      .replaceAll('{{SITE_EMAIL}}', escapeHtml(site.contact.email))
      .replaceAll('{{SITE_PHONE}}', escapeHtml(site.contact.phone))
      .replaceAll('{{SITE_LOCATION}}', escapeHtml(site.contact.location))
      .replaceAll('{{LEGAL_STATUS}}', escapeHtml(site.legalStatus))
      .replaceAll('{{FORM_ENDPOINT}}', escapeHtml(site.forms.endpoint));

    for (const [iconKey, svg] of Object.entries(ICONS)) {
      fullHtml = fullHtml.replaceAll(`{{ICON:${iconKey}}}`, svg);
    }

    fs.writeFileSync(path.join(DIST, file), fullHtml, 'utf8');
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${builtUrls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u.canonicalUrl)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${site.baseUrl}/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`Built ${builtUrls.length} pages + sitemap.xml + robots.txt into dist/`);
}

if (require.main === module) {
  build();
}

module.exports = { build };
