import { about, seo, site, solutions } from '../data/content.js';

/* Cabeçalho de cada página, robots.txt e sitemap, gerados no build.
   Uma página é { path, title, description, updated, type?, crumb?, service? }. */

const abs = (path) => site.url + (path === '/' ? '/' : path);
const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const orgId = `${site.url}/#empresa`;
const siteId = `${site.url}/#site`;
const areaServed = [
  { '@type': 'City', name: 'São Paulo' },
  { '@type': 'State', name: 'São Paulo' },
  { '@type': 'Country', name: 'Brasil' },
];

/* Organization, e não LocalBusiness: o Google exige endereço para a segunda
   e a Veritus ainda não divulga um. Só entram dados que estão no site. */
const organization = {
  '@type': 'Organization',
  '@id': orgId,
  name: site.name,
  url: abs('/'),
  slogan: site.tagline,
  description: seo.description,
  logo: { '@type': 'ImageObject', url: `${site.url}/icone-veritus-tech.png`, width: 1024, height: 1024 },
  image: `${site.url}/og-image.png`,
  email: site.email,
  telephone: `+${site.whatsappNumber}`,
  founder: { '@type': 'Person', name: about.founder.name, jobTitle: about.founder.role },
  areaServed,
  sameAs: [`https://www.instagram.com/${site.instagram}/`],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: `+${site.whatsappNumber}`,
    email: site.email,
    areaServed: 'BR',
    availableLanguage: 'pt-BR',
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  },
};

const website = {
  '@type': 'WebSite',
  '@id': siteId,
  name: site.name,
  url: abs('/'),
  inLanguage: 'pt-BR',
  publisher: { '@id': orgId },
};

export function buildSchema(page) {
  const url = abs(page.path);
  const isHome = page.path === '/';
  const graph = [organization, website];

  graph.push({
    '@type': 'WebPage',
    '@id': `${url}#pagina`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'pt-BR',
    dateModified: page.updated,
    isPartOf: { '@id': siteId },
    about: { '@id': page.service ? `${url}#servico` : orgId },
    ...(!isHome && { breadcrumb: { '@id': `${url}#trilha` } }),
  });

  if (!isHome) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#trilha`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: abs('/') },
        { '@type': 'ListItem', position: 2, name: page.crumb, item: url },
      ],
    });
  }

  if (page.service) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#servico`,
      name: page.service,
      serviceType: page.service,
      description: page.description,
      url,
      provider: { '@id': orgId },
      areaServed,
      audience: { '@type': 'BusinessAudience', audienceType: 'Pequenas e médias empresas' },
    });
  }

  if (page.type === 'guide') {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#artigo`,
      headline: page.h1,
      description: page.description,
      image: site.url + page.image.src,
      datePublished: page.published,
      dateModified: page.updated,
      inLanguage: 'pt-BR',
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      mainEntityOfPage: { '@id': `${url}#pagina` },
    });
  }

  if (isHome) {
    graph.push(
      ...solutions.items
        .filter((item) => item.page)
        .map((item) => ({
          '@type': 'Service',
          '@id': `${abs(item.page)}#servico`,
          name: item.name,
          url: abs(item.page),
          provider: { '@id': orgId },
        }))
    );
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function renderHead(page) {
  const title = escape(page.title);
  const description = escape(page.description);
  const head = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`];

  if (page.noindex) return [...head, '<meta name="robots" content="noindex" />'].join('\n    ');

  const url = abs(page.path);
  const image = `${site.url}/og-image.png`;
  const verification = process.env.GOOGLE_SITE_VERIFICATION;

  if (verification) head.push(`<meta name="google-site-verification" content="${escape(verification)}" />`);
  head.push(
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${page.type === 'guide' ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    '<meta property="og:locale" content="pt_BR" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${site.name}: ${escape(site.tagline)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    // "<" escapado: nenhum texto consegue fechar a tag <script>
    `<script type="application/ld+json">${JSON.stringify(buildSchema(page)).replaceAll('<', '\\u003c')}</script>`
  );
  return head.join('\n    ');
}

export const renderRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`;

export const renderSitemap = (pages) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map((page) => `  <url><loc>${abs(page.path)}</loc><lastmod>${page.updated}</lastmod></url>`),
    '</urlset>',
    '',
  ].join('\n');
