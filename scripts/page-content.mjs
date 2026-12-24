// The content of one SEO page as the browser needs it (SeoLanding). The prerender puts it into
// the page's HTML and writes it to dist/page-content/<path>.json for navigation inside the app;
// `npm run dev` serves the same files through pageContentDev(). This way a visitor downloads
// the text of the open page, not of all pages. Never import this file (or seoPages.js) in src/.
import { getServiceNavigation } from '../src/data/serviceContent.js';
import { getSeoPage, LOCATIONS, SEO_PAGES } from '../src/data/seoPages.js';

const FIELDS = ['path', 'lang', 'kind', 'serviceArea', 'location', 'parent', 'eyebrow', 'title', 'intro', 'cta', 'highlights', 'sections', 'faqs', 'sectionsBelowPanel'];

const withSlash = (path) => `${path.replace(/\/+$/, '')}/`;

// Side column: an office or city page links to the services, every other page to the offices.
function relatedLinks(page) {
  if (page.kind === 'location') {
    return getServiceNavigation(page.lang)
      .map((service) => SEO_PAGES.find((item) => item.kind === 'service' && item.lang === page.lang && item.serviceNavId === service.id))
      .filter(Boolean)
      .map((item) => ({ href: withSlash(item.path), label: item.serviceType || item.eyebrow }));
  }
  return LOCATIONS.map(({ slug, city }) => ({
    href: withSlash(SEO_PAGES.find((item) => item.kind === 'location' && item.lang === page.lang && item.location?.slug === slug)?.path || `/de/standorte/${slug}`),
    label: city,
  }));
}

// The specialist pages show the illustrated panel of this service (Services.jsx).
export function specialistServiceId(page) {
  if (page.kind === 'location' || page.serviceGroup !== 'specialist') return undefined;
  return getServiceNavigation(page.lang).find((item) => item.id === page.serviceNavId)?.id;
}

export function getPageContent(page) {
  return {
    ...Object.fromEntries(FIELDS.map((field) => [field, page[field]])),
    specialistServiceId: specialistServiceId(page),
    relatedLinks: relatedLinks(page),
  };
}

export function getPageContentByPath(path) {
  const page = getSeoPage(path);
  return page ? getPageContent(page) : null;
}

export function pageContentDev() {
  return {
    name: 'noon-page-content',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/page-content', async (req, res, next) => {
        try {
          // Loaded through Vite, so edited page texts are used without a restart.
          const { getPageContentByPath: load } = await server.ssrLoadModule('/scripts/page-content.mjs');
          const content = load(new URL(req.url, 'http://localhost').pathname.replace(/\.json$/, ''));
          res.statusCode = content ? 200 : 404;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(content));
        } catch (error) {
          next(error);
        }
      });
    },
    // The page texts are not part of the browser's modules any more, so reload by hand.
    handleHotUpdate({ file, modules, server }) {
      if (file.includes('/src/data/') && !modules.length) server.ws.send({ type: 'full-reload' });
    },
  };
}
