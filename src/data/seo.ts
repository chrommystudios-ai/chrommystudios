import { siteContent, type FaqItem } from './content';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface RouteSeoConfig {
  path: string;
  title: string;
  description: string;
  canonical: string | null;
  robots: string;
  ogType: 'website';
  breadcrumbs: BreadcrumbItem[];
  jsonLd: Record<string, unknown> | null;
}

const SITE_URL = siteContent.siteUrl;
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const LOGO_URL = `${SITE_URL}/logo.webp`;

const AREA_SERVED = [
  { '@type': 'City', name: 'Coimbatore' },
  { '@type': 'State', name: 'Tamil Nadu' },
  { '@type': 'Country', name: 'India' },
];

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: siteContent.companyName,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: LOGO_URL,
    width: 114,
    height: 114,
  },
  image: OG_IMAGE,
  description:
    'Coimbatore-based remote web development and AI ad generation studio serving small businesses and startups across Tamil Nadu and India.',
  email: siteContent.contact.details.email,
  telephone: '+91-80724-82840',
  areaServed: AREA_SERVED,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: siteContent.contact.details.email,
    telephone: '+91-80724-82840',
    areaServed: 'IN',
    availableLanguage: ['English'],
  },
};

const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: siteContent.companyName,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-IN',
};

function buildBreadcrumbList(items: BreadcrumbItem[], pageUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function buildFaqSchema(faqs: readonly FaqItem[], pageUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

const WEB_DEV_SERVICE_SCHEMA = {
  '@type': 'Service',
  '@id': `${SITE_URL}/web-development/#service`,
  name: 'Web Development',
  serviceType: 'Website Design and Development',
  url: `${SITE_URL}/web-development/`,
  description:
    'Professional business websites, landing pages, custom web applications, responsive development, and website maintenance for businesses in Coimbatore, Tamil Nadu, and India.',
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: AREA_SERVED,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web Development Deliverables',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Business Websites' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Landing Pages' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Web Applications' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Responsive Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Maintenance & Support' } },
    ],
  },
};

const AD_GEN_SERVICE_SCHEMA = {
  '@type': 'Service',
  '@id': `${SITE_URL}/ad-generation/#service`,
  name: 'Ad Generation',
  serviceType: 'AI Advertising Creative Production',
  url: `${SITE_URL}/ad-generation/`,
  description:
    'AI-generated product advertisements, social media creatives, promotional videos, marketing campaign visuals, and multi-format ad variations for brands across Tamil Nadu and India.',
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: AREA_SERVED,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Ad Generation Deliverables',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI-Generated Product Advertisements' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Social Media Creatives' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Promotional Videos' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Marketing Campaign Visuals' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Multi-Format Ad Variations' } },
    ],
  },
};

const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': {
    path: '/',
    title: 'Web Development & AI Ad Creatives in Coimbatore | Chrommy Studios',
    description:
      'Chrommy Studios in Coimbatore builds modern websites, custom web applications, and AI-powered advertising creatives for businesses across Tamil Nadu and India.',
    canonical: `${SITE_URL}/`,
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', url: `${SITE_URL}/` }],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        WEBSITE_SCHEMA,
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: 'Web Development & AI Ad Creatives in Coimbatore | Chrommy Studios',
          description:
            'Chrommy Studios in Coimbatore builds modern websites, custom web applications, and AI-powered advertising creatives for businesses across Tamil Nadu and India.',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` },
          inLanguage: 'en-IN',
        },
        WEB_DEV_SERVICE_SCHEMA,
        AD_GEN_SERVICE_SCHEMA,
      ],
    },
  },
  '/web-development/': {
    path: '/web-development/',
    title: 'Website Development in Coimbatore & Tamil Nadu | Chrommy Studios',
    description:
      'Custom business websites, landing pages, responsive web applications, and ongoing maintenance by Chrommy Studios in Coimbatore for Tamil Nadu and India.',
    canonical: `${SITE_URL}/web-development/`,
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Web Development', url: `${SITE_URL}/web-development/` },
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        WEBSITE_SCHEMA,
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/web-development/#webpage`,
          url: `${SITE_URL}/web-development/`,
          name: 'Website Development in Coimbatore & Tamil Nadu | Chrommy Studios',
          description:
            'Custom business websites, landing pages, responsive web applications, and ongoing maintenance by Chrommy Studios in Coimbatore for Tamil Nadu and India.',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/web-development/#service` },
          breadcrumb: { '@id': `${SITE_URL}/web-development/#breadcrumb` },
          inLanguage: 'en-IN',
        },
        buildBreadcrumbList(
          [
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Web Development', url: `${SITE_URL}/web-development/` },
          ],
          `${SITE_URL}/web-development/`,
        ),
        WEB_DEV_SERVICE_SCHEMA,
        buildFaqSchema(siteContent.webDevelopmentPage.faqs, `${SITE_URL}/web-development/`),
      ],
    },
  },
  '/ad-generation/': {
    path: '/ad-generation/',
    title: 'AI Ad Generation & Creatives in Coimbatore | Chrommy Studios',
    description:
      'AI-generated product advertisements, social media creatives, promotional videos, and multi-format campaign visuals from Chrommy Studios in Coimbatore.',
    canonical: `${SITE_URL}/ad-generation/`,
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Ad Generation', url: `${SITE_URL}/ad-generation/` },
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        WEBSITE_SCHEMA,
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/ad-generation/#webpage`,
          url: `${SITE_URL}/ad-generation/`,
          name: 'AI Ad Generation & Creatives in Coimbatore | Chrommy Studios',
          description:
            'AI-generated product advertisements, social media creatives, promotional videos, and multi-format campaign visuals from Chrommy Studios in Coimbatore.',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/ad-generation/#service` },
          breadcrumb: { '@id': `${SITE_URL}/ad-generation/#breadcrumb` },
          inLanguage: 'en-IN',
        },
        buildBreadcrumbList(
          [
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Ad Generation', url: `${SITE_URL}/ad-generation/` },
          ],
          `${SITE_URL}/ad-generation/`,
        ),
        AD_GEN_SERVICE_SCHEMA,
        buildFaqSchema(siteContent.adGenerationPage.faqs, `${SITE_URL}/ad-generation/`),
      ],
    },
  },
  '/about/': {
    path: '/about/',
    title: 'About Chrommy Studios | Coimbatore Web & Ad Creative Studio',
    description:
      'Based in Coimbatore, Tamil Nadu, Chrommy Studios works remotely with startups and businesses across Tamil Nadu and India on web development and ad creatives.',
    canonical: `${SITE_URL}/about/`,
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'About', url: `${SITE_URL}/about/` },
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        WEBSITE_SCHEMA,
        {
          '@type': 'AboutPage',
          '@id': `${SITE_URL}/about/#webpage`,
          url: `${SITE_URL}/about/`,
          name: 'About Chrommy Studios | Coimbatore Web & Ad Creative Studio',
          description:
            'Based in Coimbatore, Tamil Nadu, Chrommy Studios works remotely with startups and businesses across Tamil Nadu and India on web development and ad creatives.',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` },
          breadcrumb: { '@id': `${SITE_URL}/about/#breadcrumb` },
          inLanguage: 'en-IN',
        },
        buildBreadcrumbList(
          [
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'About', url: `${SITE_URL}/about/` },
          ],
          `${SITE_URL}/about/`,
        ),
      ],
    },
  },
  '/contact/': {
    path: '/contact/',
    title: 'Contact Chrommy Studios | Web & Ad Inquiries in Coimbatore',
    description:
      'Start your website or ad creative project with Chrommy Studios in Coimbatore. Remote service across Tamil Nadu and India. Call +91 80724 82840 or email us.',
    canonical: `${SITE_URL}/contact/`,
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Contact', url: `${SITE_URL}/contact/` },
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        WEBSITE_SCHEMA,
        {
          '@type': 'ContactPage',
          '@id': `${SITE_URL}/contact/#webpage`,
          url: `${SITE_URL}/contact/`,
          name: 'Contact Chrommy Studios | Web & Ad Inquiries in Coimbatore',
          description:
            'Start your website or ad creative project with Chrommy Studios in Coimbatore. Remote service across Tamil Nadu and India. Call +91 80724 82840 or email us.',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` },
          breadcrumb: { '@id': `${SITE_URL}/contact/#breadcrumb` },
          inLanguage: 'en-IN',
        },
        buildBreadcrumbList(
          [
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Contact', url: `${SITE_URL}/contact/` },
          ],
          `${SITE_URL}/contact/`,
        ),
      ],
    },
  },
};

export const NOT_FOUND_SEO: RouteSeoConfig = {
  path: '/404',
  title: 'Page Not Found | Chrommy Studios',
  description: 'The requested page could not be found on Chrommy Studios.',
  canonical: null,
  robots: 'noindex, nofollow',
  ogType: 'website',
  breadcrumbs: [],
  jsonLd: null,
};

export function getRouteSeo(path: string): RouteSeoConfig {
  return ROUTE_SEO[path] ?? NOT_FOUND_SEO;
}

function setMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function syncDocumentSeo(path: string) {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeo(path);

  document.title = seo.title;
  setMetaTag('name', 'description', seo.description);
  setMetaTag('name', 'robots', seo.robots);

  const canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (seo.canonical) {
    if (canonicalEl) {
      canonicalEl.href = seo.canonical;
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = seo.canonical;
      document.head.appendChild(link);
    }
  } else if (canonicalEl) {
    canonicalEl.remove();
  }

  setMetaTag('property', 'og:url', seo.canonical ?? `${SITE_URL}/`);
  setMetaTag('property', 'og:title', seo.title);
  setMetaTag('property', 'og:description', seo.description);
  setMetaTag('name', 'twitter:title', seo.title);
  setMetaTag('name', 'twitter:description', seo.description);

  const existingSchema = document.getElementById('page-jsonld');
  if (seo.jsonLd) {
    const serialized = JSON.stringify(seo.jsonLd);
    if (existingSchema) {
      existingSchema.textContent = serialized;
    } else {
      const script = document.createElement('script');
      script.id = 'page-jsonld';
      script.type = 'application/ld+json';
      script.textContent = serialized;
      document.head.appendChild(script);
    }
  } else if (existingSchema) {
    existingSchema.remove();
  }
}
