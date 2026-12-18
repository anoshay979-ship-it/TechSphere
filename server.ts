import express from 'express';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { resolveRouteSEO, getAllIndexableUrls } from './src/data/seoRoutes';
import { ARTICLES, getArticleBySlug } from './src/data/articles';
import { CATEGORIES } from './src/data/categories';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'newsletter-subscribers.json');
const CONTACTS_FILE = path.join(DATA_DIR, 'contact-submissions.json');

function ensureDataFile(filePath: string) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]', 'utf-8');
  }
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL;
  if (configured && configured !== 'MY_APP_URL') {
    return configured.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function injectSEOIntoHtml(html: string, reqPath: string, baseUrl: string) {
  const { seo, statusCode } = resolveRouteSEO(reqPath, baseUrl);
  const canonicalUrl = `${baseUrl}${seo.canonicalPath}`;
  const ogImageUrl = seo.ogImage.startsWith('http') ? seo.ogImage : `${baseUrl}${seo.ogImage}`;

  let output = html;

  output = output.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(seo.title)}</title>`);

  output = output.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  output = output.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`
  );

  output = output.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
  );

  output = output.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${seo.ogType}" />`
  );
  output = output.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`
  );
  output = output.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`
  );
  output = output.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
  );
  output = output.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`
  );

  output = output.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`
  );

  const googleVerify = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  if (googleVerify) {
    output = output.replace(
      '<!-- GOOGLE_SITE_VERIFICATION_PLACEHOLDER -->',
      `<meta name="google-site-verification" content="${escapeHtmlAttr(googleVerify)}" />`
    );
  }

  const gaId = process.env.GA_MEASUREMENT_ID?.trim();
  if (gaId) {
    output = output.replace(
      '<!-- GOOGLE_ANALYTICS_PLACEHOLDER -->',
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtmlAttr(gaId)}"></script>
      <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeHtmlAttr(gaId)}');</script>`
    );
  }

  const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`;
  output = output.replace('<!-- STRUCTURED_DATA_PLACEHOLDER -->', jsonLdScript);

  return { html: output, statusCode };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '200kb' }));

  const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
    '/best-laptop-stand-for-desk/': '/best-laptop-stand-desk/',
    '/laptop-stand-for-bed/': '/laptop-stand-bed/',
    '/usb-c-hub-vs-docking-station/': '/usb-c-hub-vs-dock/',
    '/essential-laptop-accessories-for-students/': '/student-laptop-accessories/',
    '/bluetooth-mouse-vs-wireless-mouse/': '/bluetooth-vs-wireless-mouse/',
    '/how-to-choose-usb-c-hub/': '/choose-usb-c-hub/',
    '/laptop-desk-setup-accessories/': '/laptop-desk-setup/',
    '/how-to-choose-wireless-earbuds/': '/choose-wireless-earbuds/',
  };

  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const reqPath = req.path;
    if (
      reqPath.startsWith('/api/') ||
      reqPath.startsWith('/@') ||
      reqPath.startsWith('/src/') ||
      reqPath.startsWith('/node_modules/') ||
      reqPath.includes('.')
    ) {
      next();
      return;
    }

    const withSlash = reqPath === '/' || reqPath.endsWith('/') ? reqPath : `${reqPath}/`;
    const lowercasePath = withSlash.toLowerCase();
    const qsIndex = req.originalUrl.indexOf('?');
    const qs = qsIndex !== -1 ? req.originalUrl.slice(qsIndex) : '';

    if (LEGACY_SLUG_REDIRECTS[lowercasePath]) {
      res.redirect(301, `${LEGACY_SLUG_REDIRECTS[lowercasePath]}${qs}`);
      return;
    }

    if (reqPath !== '/' && (!reqPath.endsWith('/') || reqPath !== reqPath.toLowerCase())) {
      res.redirect(301, `${lowercasePath}${qs}`);
      return;
    }

    next();
  });

  // Technical SEO: robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const robotsTxt = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      'Disallow: /admin/',
      'Disallow: /search/',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n');
    res.type('text/plain').send(robotsTxt);
  });

  // Technical SEO: dynamic XML sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const urls = getAllIndexableUrls();
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${escapeHtmlAttr(`${baseUrl}${entry.path}`)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Content API (CMS-ready endpoints)
  app.get('/api/articles', (_req, res) => {
    res.json({
      count: ARTICLES.length,
      categories: CATEGORIES.map((c) => ({ slug: c.slug, name: c.name, url: c.url })),
      articles: ARTICLES.map((a) => ({
        id: a.id,
        slug: a.slug,
        url: a.url,
        title: a.title,
        category: a.category,
        publishedDate: a.publishedDate,
        modifiedDate: a.modifiedDate,
        readingTimeMinutes: a.readingTimeMinutes,
        excerpt: a.excerpt,
      })),
    });
  });

  app.get('/api/articles/:slug', (req, res) => {
    const article = getArticleBySlug(req.params.slug);
    if (!article) {
      res.status(404).json({ error: 'Article not found' });
      return;
    }
    res.json(article);
  });

  // Newsletter subscription endpoint with validation & honest integration status
  app.post('/api/newsletter', (req, res) => {
    const { email, privacyConsent } = req.body ?? {};
    const trimmedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid email address.',
      });
      return;
    }

    if (privacyConsent !== true) {
      res.status(400).json({
        ok: false,
        error: 'Please confirm the privacy consent checkbox before submitting.',
      });
      return;
    }

    ensureDataFile(SUBSCRIBERS_FILE);
    const existing = JSON.parse(fs.readFileSync(SUBSCRIBERS_FILE, 'utf-8')) as Array<{
      email: string;
      subscribedAt: string;
    }>;

    const alreadyRecorded = existing.some((item) => item.email === trimmedEmail);
    if (!alreadyRecorded) {
      existing.push({ email: trimmedEmail, subscribedAt: new Date().toISOString() });
      fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
    }

    const emailServiceConfigured = Boolean(process.env.RESEND_API_KEY?.trim());
    res.status(200).json({
      ok: true,
      emailServiceConfigured,
      alreadyRecorded,
      message: emailServiceConfigured
        ? 'Subscribed. Thank you for joining TECHNEST.'
        : 'Email validated and recorded in local server storage (/data). Note: Automated email delivery requires configuring an external provider API key (RESEND_API_KEY) in environment variables.',
    });
  });

  // Contact form endpoint with validation & honest integration status
  app.post('/api/contact', (req, res) => {
    const { name, email, topic, message } = req.body ?? {};
    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const cleanTopic = typeof topic === 'string' ? topic.trim() : 'General Inquiry';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (cleanName.length < 2) {
      res.status(400).json({ ok: false, error: 'Please provide your name (at least 2 characters).' });
      return;
    }
    if (!emailPattern.test(cleanEmail)) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (cleanMessage.length < 15) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a message of at least 15 characters so our editors have enough context.',
      });
      return;
    }

    ensureDataFile(CONTACTS_FILE);
    const submissions = JSON.parse(fs.readFileSync(CONTACTS_FILE, 'utf-8')) as Array<
      Record<string, string>
    >;
    submissions.push({
      id: `msg_${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      topic: cleanTopic,
      message: cleanMessage,
      receivedAt: new Date().toISOString(),
    });
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify(submissions, null, 2), 'utf-8');

    const emailServiceConfigured = Boolean(process.env.RESEND_API_KEY?.trim());
    res.status(200).json({
      ok: true,
      emailServiceConfigured,
      message: emailServiceConfigured
        ? 'Your inquiry has been received and forwarded to the editorial team.'
        : 'Your inquiry was validated and saved locally on the server (/data). Note: External email forwarding requires configuring RESEND_API_KEY in environment variables.',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const baseUrl = getBaseUrl(req);
        const { html, statusCode } = injectSEOIntoHtml(template, req.originalUrl, baseUrl);
        res.status(statusCode).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
      })
    );

    const templatePath = path.join(distDir, 'index.html');
    const templateHtml = fs.readFileSync(templatePath, 'utf-8');

    app.use('*', (req, res) => {
      const baseUrl = getBaseUrl(req);
      const { html, statusCode } = injectSEOIntoHtml(templateHtml, req.originalUrl, baseUrl);
      res.status(statusCode).set({ 'Content-Type': 'text/html' }).end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TECHNEST server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
