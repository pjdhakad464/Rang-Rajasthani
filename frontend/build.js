const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');

const site = JSON.parse(fs.readFileSync(path.join(SRC, 'data', 'site.json'), 'utf8'));
const pillars = JSON.parse(fs.readFileSync(path.join(SRC, 'data', 'pillars.json'), 'utf8'));
const stats = JSON.parse(fs.readFileSync(path.join(SRC, 'data', 'stats.json'), 'utf8'));
const stories = JSON.parse(fs.readFileSync(path.join(SRC, 'data', 'stories.json'), 'utf8'));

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

const PILLAR_I18N_KEY = {
  'gyaan-rang': 'rang.gyaan',
  'vyapaar-rang': 'rang.vyapaar',
  'niyam-rang': 'rang.niyam',
  'sanskar-rang': 'rang.sanskar'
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

function fileHash(filePath) {
  return crypto
    .createHash('sha256')
    .update(fs.readFileSync(filePath))
    .digest('hex')
    .slice(0, 8);
}

const SOCIAL_ICONS = {
  YouTube: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>`,
  Instagram: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  Facebook: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V14h2.6v8h3.4Z"/></svg>`,
  'X (Twitter)': `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.4L6.4 22H3.3l7.3-8.4L1 2h6.3l4.4 5.8L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z"/></svg>`,
  Pinterest: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.1-2 0-2.9l1.3-5.4s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.5-1 3.9-.3 1.2.6 2.1 1.7 2.1 2.1 0 3.7-2.2 3.7-5.4 0-2.8-2-4.8-4.9-4.8-3.3 0-5.3 2.5-5.3 5.1 0 1 .4 2.1.9 2.7.1.1.1.2.1.3l-.3 1.3c0 .2-.2.3-.4.2-1.4-.7-2.2-2.7-2.2-4.4 0-3.6 2.6-6.9 7.5-6.9 3.9 0 7 2.8 7 6.6 0 3.9-2.5 7.1-5.9 7.1-1.2 0-2.2-.6-2.6-1.3l-.7 2.7c-.3 1-.9 2.2-1.4 3A10 10 0 1 0 12 2Z"/></svg>`
};

function renderSocialList(compact = false) {
  return site.socials
    .map((s) => {
      const svg = SOCIAL_ICONS[s.platform] || '';
      if (s.url) {
        if (compact) {
          return `<li><a class="rr-social-btn" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.platform)} (${escapeHtml(s.handle)})" title="${escapeHtml(s.platform)}: ${escapeHtml(s.handle)}">${svg}</a></li>`;
        }
        return `<li><a class="rr-social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer"><span class="rr-social-pill__icon">${svg}</span><span><strong>${escapeHtml(s.platform)}</strong> <span class="field-hint">${escapeHtml(s.handle)}</span></span></a></li>`;
      }
      return `<li class="social-pending"><span class="social-platform">${escapeHtml(s.platform)}:</span> <span class="placeholder-inline">${escapeHtml(compact ? 'Handle to be confirmed' : s.handle)}</span></li>`;
    })
    .join('\n          ');
}

function renderPillarCards(rootPrefix = '') {
  return pillars
    .map((p) => {
      const icon = ICONS[p.icon] || '';
      const pageHref = rootPrefix + p.href.replace(/^\//, '');
      const k = PILLAR_I18N_KEY[p.id] || '';
      return `<a class="pillar-card pillar-card--${p.colorKey}" href="${pageHref}">
        <div class="pillar-card__top">
          <span class="pillar-card__icon">${icon}</span>
          <span class="pillar-card__meaning" data-i18n="${k}.meaning">${escapeHtml(p.meaning)}</span>
        </div>
        <h3 class="pillar-card__title"><span data-i18n="${k}">${escapeHtml(p.name)}</span> <span class="pillar-card__hi" data-i18n="${k}.tag">${escapeHtml(p.nameHi || '')}</span></h3>
        <p class="pillar-card__subtitle" data-i18n="${k}.sub">${escapeHtml(p.subtitle)}</p>
        <span class="pillar-card__link" data-i18n="${k}.cta">Explore ${escapeHtml(p.name)} &rarr;</span>
      </a>`;
    })
    .join('\n      ');
}

function renderStatsSection() {
  const cardsHtml = stats.cards
    .map(
      (c) => `<div class="stat-card" data-stat-id="${escapeHtml(c.id)}">
          <span class="stat-card__value" data-stat-en="${escapeHtml(c.value)}" data-stat-hi="${escapeHtml(c.valueHi)}">${escapeHtml(c.value)}</span>
          <span class="stat-card__label" data-stat-en="${escapeHtml(c.label)}" data-stat-hi="${escapeHtml(c.labelHi)}">${escapeHtml(c.label)}</span>
          <span class="stat-card__note" data-stat-en="${escapeHtml(c.note)}" data-stat-hi="${escapeHtml(c.noteHi)}">${escapeHtml(c.note)}</span>
        </div>`
    )
    .join('\n        ');

  return `<p class="stats-as-of" data-stats-asof data-asof-en="Verified reach as of ${escapeHtml(stats.asOf)}" data-asof-hi="सत्यापित पहुँच (${escapeHtml(stats.asOfHi)} तक)">Verified reach as of ${escapeHtml(stats.asOf)}</p>
      <div class="grid-4" data-stats-grid>
        ${cardsHtml}
      </div>`;
}

function renderStoriesGrid() {
  return stories
    .map(
      (s) => `<article class="story-card card--accent-${escapeHtml(s.colorKey)}" data-story-rang="${escapeHtml(s.rang)}">
          <div>
            <span class="eyebrow" data-story-field="tag" data-en="${escapeHtml(s.rangLabel)} · ${escapeHtml(s.tag)}" data-hi="${escapeHtml(s.rangLabelHi)} · ${escapeHtml(s.tagHi)}">${escapeHtml(s.rangLabel)} &middot; ${escapeHtml(s.tag)}</span>
            <h3 data-story-field="title" data-en="${escapeHtml(s.title)}" data-hi="${escapeHtml(s.titleHi)}">${escapeHtml(s.title)}</h3>
            <p data-story-field="summary" data-en="${escapeHtml(s.summary)}" data-hi="${escapeHtml(s.summaryHi)}">${escapeHtml(s.summary)}</p>
          </div>
          <a class="rr-cta btn btn--outline btn--sm" href="${escapeHtml(s.href)}" data-story-field="cta" data-en="${escapeHtml(s.cta)}" data-hi="${escapeHtml(s.ctaHi)}">${escapeHtml(s.cta)} &rarr;</a>
        </article>`
    )
    .join('\n        ');
}

function collectPages(dir, prefix = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      results.push(...collectPages(path.join(dir, entry.name), prefix + entry.name + '/'));
    } else if (entry.name.endsWith('.html')) {
      results.push({ relPath: prefix + entry.name, absPath: path.join(dir, entry.name) });
    }
  }
  return results;
}

function build() {
  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST, { recursive: true });

  copyDir(path.join(SRC, 'assets'), path.join(DIST, 'assets'));

  // Copy JSON data sources so client-side JS can inspect/refresh them
  const distDataDir = path.join(DIST, 'assets', 'data');
  fs.mkdirSync(distDataDir, { recursive: true });
  fs.copyFileSync(path.join(SRC, 'data', 'stats.json'), path.join(distDataDir, 'stats.json'));
  fs.copyFileSync(path.join(SRC, 'data', 'stories.json'), path.join(distDataDir, 'stories.json'));

  const tokensHash = fileHash(path.join(DIST, 'assets', 'css', 'tokens.css'));
  const cssHash = fileHash(path.join(DIST, 'assets', 'css', 'style.css'));
  const compHash = fileHash(path.join(DIST, 'assets', 'css', 'components.css'));
  const i18nHash = fileHash(path.join(DIST, 'assets', 'js', 'i18n.js'));
  const jsHash = fileHash(path.join(DIST, 'assets', 'js', 'main.js'));

  const headTpl = fs.readFileSync(path.join(SRC, 'partials', 'head.html'), 'utf8')
    .replace('assets/css/tokens.css', `assets/css/tokens.css?v=${tokensHash}`)
    .replace('assets/css/style.css', `assets/css/style.css?v=${cssHash}`)
    .replace('assets/css/components.css', `assets/css/components.css?v=${compHash}`);
  const headerTpl = fs.readFileSync(path.join(SRC, 'partials', 'header.html'), 'utf8');
  const footerTpl = fs.readFileSync(path.join(SRC, 'partials', 'footer.html'), 'utf8')
    .replace('assets/js/i18n.js', `assets/js/i18n.js?v=${i18nHash}`)
    .replace('assets/js/main.js', `assets/js/main.js?v=${jsHash}`);

  const pages = collectPages(path.join(SRC, 'pages'));
  const builtUrls = [];

  for (const { relPath, absPath } of pages) {
    const raw = fs.readFileSync(absPath, 'utf8');
    const metaMatch = raw.match(/^<!--\s*META\s*(\{[\s\S]*?\})\s*-->\s*/);
    if (!metaMatch) {
      throw new Error(`Missing <!-- META {...} --> block in src/pages/${relPath}`);
    }
    const meta = JSON.parse(metaMatch[1]);
    const body = raw.slice(metaMatch[0].length);

    const isHindiPage = relPath.startsWith('hi/');
    const rootPrefix = isHindiPage ? '../' : '';
    const htmlLang = meta.lang || (isHindiPage ? 'hi' : 'en');

    const canonicalUrl = relPath === 'index.html' ? `${site.baseUrl}/` : `${site.baseUrl}/${relPath}`;
    builtUrls.push({ relPath, canonicalUrl, priority: relPath === 'index.html' ? '1.0' : '0.8' });

    let hreflangLinks = '';
    if (meta.hreflangEn && meta.hreflangHi) {
      hreflangLinks =
        `<link rel="alternate" hreflang="en" href="${escapeHtml(site.baseUrl + '/' + meta.hreflangEn)}">\n  ` +
        `<link rel="alternate" hreflang="hi" href="${escapeHtml(site.baseUrl + '/' + meta.hreflangHi)}">`;
    }

    let headHtml = headTpl
      .replaceAll('{{ROOT_PREFIX}}', rootPrefix)
      .replaceAll('{{HTML_LANG}}', isHindiPage ? `${htmlLang}" data-page-lang="hi" data-alt-en="../${escapeHtml(meta.hreflangEn || 'resources.html')}` : htmlLang)
      .replaceAll('{{PAGE_TITLE}}', escapeHtml(meta.title))
      .replaceAll('{{PAGE_DESCRIPTION}}', escapeHtml(meta.description))
      .replaceAll('{{CANONICAL_URL}}', escapeHtml(canonicalUrl))
      .replaceAll('{{HREFLANG_LINKS}}', hreflangLinks)
      .replaceAll('{{SITE_NAME}}', escapeHtml(site.siteName))
      .replaceAll('{{THEME_ACCENT}}', escapeHtml(meta.accent || '#173563'));

    const activeKey = meta.nav || '';
    const headerHtml = headerTpl
      .replaceAll('{{ROOT_PREFIX}}', rootPrefix)
      .replace(/<a\b[^>]*data-nav="([^"]+)"[^>]*>/g, (tag, key) => {
        if (key !== activeKey) return tag;
        if (/\bclass="([^"]*)"/.test(tag)) {
          return tag.replace(/\bclass="([^"]*)"/, 'class="$1 is-active" aria-current="page"');
        }
        return tag.replace(`data-nav="${key}"`, `data-nav="${key}" aria-current="page" class="is-active"`);
      });

    const footerHtml = footerTpl
      .replaceAll('{{ROOT_PREFIX}}', rootPrefix)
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
      .replaceAll('{{ROOT_PREFIX}}', rootPrefix)
      .replaceAll('{{PILLAR_CARDS}}', renderPillarCards(rootPrefix))
      .replaceAll('{{STATS_SECTION}}', renderStatsSection())
      .replaceAll('{{STORIES_GRID}}', renderStoriesGrid())
      .replaceAll('{{SOCIAL_LIST_FULL}}', renderSocialList(false))
      .replaceAll('{{SITE_EMAIL}}', escapeHtml(site.contact.email))
      .replaceAll('{{SITE_PHONE}}', escapeHtml(site.contact.phone))
      .replaceAll('{{SITE_LOCATION}}', escapeHtml(site.contact.location))
      .replaceAll('{{LEGAL_STATUS}}', escapeHtml(site.legalStatus))
      .replaceAll('{{FORM_ENDPOINT}}', escapeHtml(site.forms.endpoint));

    for (const [iconKey, svg] of Object.entries(ICONS)) {
      fullHtml = fullHtml.replaceAll(`{{ICON:${iconKey}}}`, svg);
    }

    const outPath = path.join(DIST, relPath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullHtml, 'utf8');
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
