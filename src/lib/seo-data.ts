export const SITE_URL = 'https://chrommystudios.in';
export const SITE_NAME = 'CHROMMY STUDIOS';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT = 'CHROMMY STUDIOS — Custom Web Development and Creative Digital Services';

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  canonical: string;
}

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    path: '/',
    title: 'CHROMMY STUDIOS — Custom Web Development & Creative Digital Services',
    description:
      'CHROMMY STUDIOS in Coimbatore, Tamil Nadu, India builds custom websites, poster designs, and AI ad campaigns that help businesses stand out.',
    canonical: `${SITE_URL}/`,
  },
  '/services': {
    path: '/services',
    title: 'Services — CHROMMY STUDIOS | Web Development, Poster Design & AI Ads',
    description:
      'Explore custom Web Development, Poster Design, and AI Ad Generation services by CHROMMY STUDIOS in Coimbatore, Tamil Nadu, India.',
    canonical: `${SITE_URL}/services`,
  },
  '/services/web-development': {
    path: '/services/web-development',
    title: 'Web Development Services — CHROMMY STUDIOS | Custom Websites',
    description:
      'Custom website development in Coimbatore, India from ₹4,999. Responsive layouts, smooth animations, WhatsApp integration, and fast launch by CHROMMY STUDIOS.',
    canonical: `${SITE_URL}/services/web-development`,
  },
  '/services/poster-design': {
    path: '/services/poster-design',
    title: 'Poster Design Services — CHROMMY STUDIOS | Print & Digital Posters',
    description:
      'High-impact poster design starting at ₹199 per poster and monthly packages from ₹1,499. Event, brand, and social posters crafted by CHROMMY STUDIOS.',
    canonical: `${SITE_URL}/services/poster-design`,
  },
  '/services/ai-ad-generation': {
    path: '/services/ai-ad-generation',
    title: 'AI Ad Generation Services — CHROMMY STUDIOS | Commercial Video Ads',
    description:
      'Cinematic 10s, 20s, and 30s AI video ads starting at ₹299. Scroll-stopping social reels and brand commercials by CHROMMY STUDIOS.',
    canonical: `${SITE_URL}/services/ai-ad-generation`,
  },
};

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CHROMMY STUDIOS',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.webp`,
  image: OG_IMAGE_URL,
  description: 'Custom Web Development and Creative Digital Services.',
  email: 'chrommystudios@gmail.com',
  telephone: '+91-80724-82840',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
} as const;

export function getPageSeo(path: string): PageSeo {
  return PAGE_SEO[path] ?? PAGE_SEO['/']!;
}
