export interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}

export type ServiceId = 'web' | 'poster' | 'ai-ads';
export type ServiceSlug = 'web-development' | 'poster-design' | 'ai-ad-generation';

export interface ServiceDetailFeature {
  title: string;
  description: string;
}

export interface ServicePricingTier {
  id: string;
  badge: string;
  title: string;
  price: string;
  unit: string;
  description: string;
  features: readonly string[];
  featured?: boolean;
}

export interface ServicePricing {
  heading: string;
  intro: string;
  summary: string;
  tiers: readonly ServicePricingTier[];
}

export interface ServiceItem {
  id: ServiceId;
  slug: ServiceSlug;
  path: `/services/${ServiceSlug}`;
  number: string;
  title: string;
  tagline: string;
  description: string;
  overview: string;
  deliverables: readonly string[];
  highlights: readonly ServiceDetailFeature[];
  idealFor: readonly string[];
  pricing?: ServicePricing;
  processIntro: string;
  processSteps: readonly ProcessStep[];
  turnaround: string;
  variant: 'indigo' | 'warm';
}

export interface WebPricingTier {
  id: 'basic' | 'premium';
  number: string;
  label: string;
  title: string;
  price: string;
  priceNote?: string;
  billing: string;
  popular?: boolean;
  features: readonly string[];
  delivery: string;
  ctaLabel: string;
  whatsappMessage: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const siteContent = {
  companyName: 'Chrommy Studios',
  logo: {
    src: '/logo.webp',
    alt: 'CHROMMY STUDIOS logo',
  },
  navLinks: [
    { label: 'Home', href: '/#home', sectionId: 'home' },
    { label: 'About', href: '/#about', sectionId: 'about' },
    { label: 'Services', href: '/#services', sectionId: 'services' },
    { label: 'Contact', href: '/#contact', sectionId: 'contact' },
  ] satisfies NavLink[],
  navCta: {
    label: 'Get started',
    href: '#contact',
  },
  hero: {
    line1: 'MAKE YOUR',
    line2: 'DIGITAL WORLD',
    highlightWord: 'IMPOSSIBLE',
    line3End: 'TO IGNORE.',
    sideCaption:
      'We build distinctive websites and AI-powered visual campaigns for brands ready to stand apart.',
    ctaLabel: 'Explore our work',
    ctaHref: '#services',
    demoLabel: 'Request a Demo',
    demoWhatsappMessage:
      "Hi CHROMMY STUDIOS, I'd like to request a demo for my project. Please share available slots and next steps.",
    stickerText: 'WE CREATE WEBSITES, AI ADS & VISUAL STORIES.',
    sideLabel: 'CREATIVE TECHNOLOGY STUDIO / EST. 2026',
  },
  about: {
    heading: 'About Us',
    headline:
      'Built on creativity, clean engineering, and sharp visual direction, Chrommy Studios crafts modern websites and standout poster designs.',
    ctaLabel: 'Start a Project',
    ctaHref: '#contact',
  },
  services: {
    heading: 'Our Services',
    intro: 'Focused capabilities built for growth, speed, and visual impact.',
    allServicesPath: '/services',
    items: [
      {
        id: 'web',
        slug: 'web-development',
        path: '/services/web-development',
        number: '01',
        title: 'Web Development',
        tagline: 'Fast, responsive, engineered to convert.',
        description:
          'We build modern, high-performance websites and custom digital solutions that help businesses establish a powerful online presence.',
        overview:
          'From sharp marketing sites to tailored web applications, we combine clean front-end craft with fast load times, clear hierarchy, and responsive layouts across every screen size.',
        deliverables: [
          'Business Websites',
          'Landing Pages',
          'Custom Web Applications',
          'Responsive Development',
          'Website Maintenance & Support',
        ],
        highlights: [
          {
            title: 'Custom UI & Motion',
            description:
              'Bespoke interfaces crafted around your brand identity with smooth, accessible micro-interactions.',
          },
          {
            title: 'Performance-First Architecture',
            description:
              'Lean codebases, optimized assets, and clean semantics built for speed and search visibility.',
          },
          {
            title: 'Responsive Across Devices',
            description:
              'Every layout is tuned for desktop, tablet, and mobile viewports so visitors get a seamless experience.',
          },
          {
            title: 'Ongoing Support',
            description:
              'Reliable post-launch updates, refinements, and technical care as your business evolves.',
          },
        ],
        idealFor: [
          'Startups launching their flagship presence',
          'Growing brands upgrading outdated websites',
          'Product & campaign landing pages',
          'Teams needing custom web tools',
        ],
        processIntro:
          'A clear, engineering-led workflow from initial discovery to a fast, production-ready launch.',
        processSteps: [
          {
            number: '01',
            title: 'Discover',
            description: 'We map your business goals, target audience, content structure, and technical needs.',
          },
          {
            number: '02',
            title: 'Architect',
            description: 'We plan the site structure, wireframes, visual direction, and component system.',
          },
          {
            number: '03',
            title: 'Build',
            description: 'We engineer responsive pages, clean interactions, and fast front-end performance.',
          },
          {
            number: '04',
            title: 'Refine',
            description: 'We test across devices and browsers, gather your feedback, and polish every detail.',
          },
          {
            number: '05',
            title: 'Launch',
            description: 'We deploy your website live with clean SEO metadata and ongoing support.',
          },
        ],
        turnaround: '2–5 weeks depending on scope',
        variant: 'indigo',
      },
      {
        id: 'poster',
        slug: 'poster-design',
        path: '/services/poster-design',
        number: '02',
        title: 'Poster Design',
        tagline: 'Bold visual storytelling built to command attention.',
        description:
          'We craft striking, high-impact posters with expressive typography, balanced composition, and unmistakable visual presence for print and digital spaces.',
        overview:
          'Whether promoting an upcoming event, launching a product, or building cultural buzz, our poster designs turn complex messages into instant visual clarity across walls, feeds, and screens.',
        deliverables: [
          'Event & Concert Posters',
          'Brand & Campaign Posters',
          'Promotional & Launch Visuals',
          'Social & Digital Poster Formats',
          'Print-Ready High-Resolution Files',
        ],
        highlights: [
          {
            title: 'Expressive Typography',
            description:
              'Custom typographic hierarchy and layout rhythm that guide the eye from headline to callout in seconds.',
          },
          {
            title: 'Art-Directed Composition',
            description:
              'Cohesive color grading, lighting, and visual balance tailored to your audience and venue.',
          },
          {
            title: 'Print & Digital Ready',
            description:
              'Delivered in CMYK print-ready PDFs with bleed alongside crisp RGB exports sized for social platforms.',
          },
          {
            title: 'Fast Iteration Cycles',
            description:
              'Clear concept direction and focused revision rounds so your campaign hits its launch window on time.',
          },
        ],
        idealFor: [
          'Events, festivals, exhibitions, and gigs',
          'Product drops and seasonal launches',
          'Creators, studios, and local businesses',
          'Brands building cohesive campaign visuals',
        ],
        pricing: {
          heading: 'Poster Design Pricing',
          intro: 'Simple single-poster pricing or monthly packages built for consistent brand visuals.',
          summary: 'From ₹199 / poster · Monthly packages from ₹1,499',
          tiers: [
            {
              id: 'single-poster',
              badge: 'Per Poster',
              title: 'Single Poster',
              price: '₹199',
              unit: 'per poster',
              description: 'Ideal for one-off announcements, events, or quick promotional drops.',
              features: [
                '1 custom poster design',
                '1-day turnaround',
                'Print & social-ready exports',
                'Revision round included',
              ],
            },
            {
              id: 'monthly-8',
              badge: 'Monthly Package',
              title: '8 Posters',
              price: '₹1,499',
              unit: 'per month',
              description: 'Consistent weekly visuals for creators and growing local brands.',
              features: [
                '8 custom posters / month',
                'Cohesive visual direction',
                'Print & social-ready formats',
                'Priority 1-day turnaround',
              ],
            },
            {
              id: 'monthly-15',
              badge: 'Popular · Monthly',
              title: '15 Posters',
              price: '₹2,599',
              unit: 'per month',
              description: 'Best value for active brands running frequent campaigns and launches.',
              features: [
                '15 custom posters / month',
                'Campaign-ready visual system',
                'CMYK print + RGB social sizes',
                'Fast iteration & priority queue',
              ],
              featured: true,
            },
            {
              id: 'monthly-25',
              badge: 'Monthly Package',
              title: '25 Posters',
              price: '₹4,499',
              unit: 'per month',
              description: 'High-volume creative output for agencies, events, and daily feeds.',
              features: [
                '25 custom posters / month',
                'Dedicated art direction',
                'All print & digital formats',
                'Fastest delivery & revisions',
              ],
            },
          ],
        },
        processIntro:
          'From visual brief to press-ready artwork, every poster follows a focused creative workflow.',
        processSteps: [
          {
            number: '01',
            title: 'Brief',
            description: 'We align on your event or campaign message, audience, sizes, and print/digital needs.',
          },
          {
            number: '02',
            title: 'Direction',
            description: 'We establish the mood, color palette, typography style, and visual focal point.',
          },
          {
            number: '03',
            title: 'Design',
            description: 'We craft the full poster composition with bold hierarchy and balanced visual rhythm.',
          },
          {
            number: '04',
            title: 'Refine',
            description: 'We review the layout with you, fine-tuning copy placement, contrast, and details.',
          },
          {
            number: '05',
            title: 'Deliver',
            description: 'We export CMYK print-ready files with bleed plus crisp digital and social formats.',
          },
        ],
        turnaround: '1 day per poster',
        variant: 'warm',
      },
      {
        id: 'ai-ads',
        slug: 'ai-ad-generation',
        path: '/services/ai-ad-generation',
        number: '03',
        title: 'AI Ad Generation',
        tagline: 'Cinematic AI-powered video ads built to stop the scroll.',
        description:
          'We create high-impact, brand-focused AI video commercials and promotional reels designed to capture attention across social feeds and launches.',
        overview:
          'From punchy 10-second hooks to 30-second brand narratives, our AI ad production transforms your product brief into studio-grade video creatives ready to run across platforms.',
        deliverables: [
          '10s, 20s & 30s AI Video Ads',
          'Product & Brand Commercials',
          'Social Reels & Short-Form Ads',
          'AI Voiceover & Sound Design',
          'Multi-Ratio Exports (9:16, 1:1, 16:9)',
        ],
        highlights: [
          {
            title: 'Scroll-Stopping Hooks',
            description:
              'Opening frames paced to grab attention in the first two seconds across mobile feeds and reels.',
          },
          {
            title: 'Brand-Consistent Visuals',
            description:
              'Scenes, lighting, and color direction tailored to match your product identity and campaign tone.',
          },
          {
            title: 'Sound & Motion Polish',
            description:
              'Crisp transitions, background score, sound effects, and voiceover layered for commercial impact.',
          },
          {
            title: 'Platform-Ready Formats',
            description:
              'Delivered in vertical, square, and widescreen ratios ready for Instagram, YouTube, and ad campaigns.',
          },
        ],
        idealFor: [
          'D2C brands launching new products',
          'Businesses running social ad campaigns',
          'Events, drops, and seasonal promotions',
          'Creators and studios scaling video ads',
        ],
        pricing: {
          heading: 'AI Ad Generation Pricing',
          intro: 'Simple per-video pricing based on duration, delivered ready for social and ad campaigns.',
          summary: 'From ₹299 · 10s, 20s & 30s AI video ads',
          tiers: [
            {
              id: 'ai-ad-10s',
              badge: '10 Seconds',
              title: '10 Sec Video Ad',
              price: '₹299',
              unit: 'per video',
              description: 'Punchy, fast-paced hook ideal for product teasers, offers, and stories.',
              features: [
                '10-second AI video ad',
                'Brand-matched visuals & pacing',
                'Music & sound design',
                'Ready for Reels & Shorts',
              ],
            },
            {
              id: 'ai-ad-20s',
              badge: 'Popular · 20 Seconds',
              title: '20 Sec Video Ad',
              price: '₹599',
              unit: 'per video',
              description: 'Balanced storytelling format for product highlights and paid social ads.',
              features: [
                '20-second AI video ad',
                'Product story & smooth transitions',
                'Voiceover / SFX & score',
                'Multi-ratio ad exports',
              ],
              featured: true,
            },
            {
              id: 'ai-ad-30s',
              badge: '30 Seconds',
              title: '30 Sec Video Ad',
              price: '₹899',
              unit: 'per video',
              description: 'Full-length commercial spot for brand launches and complete narratives.',
              features: [
                '30-second AI video ad',
                'Full narrative & cinematic pacing',
                'Custom voiceover, captions & SFX',
                'All social & campaign formats',
              ],
            },
          ],
        },
        processIntro:
          'A fast, art-directed workflow from brief to final rendered commercial video.',
        processSteps: [
          {
            number: '01',
            title: 'Brief & Hook',
            description: 'We align on your product, target audience, ad duration, and core message.',
          },
          {
            number: '02',
            title: 'Storyboard',
            description: 'We plan the visual scenes, script beats, voiceover tone, and pacing.',
          },
          {
            number: '03',
            title: 'Generate',
            description: 'We produce custom AI scenes and product shots with cohesive visual style.',
          },
          {
            number: '04',
            title: 'Edit & Sound',
            description: 'We cut the sequence with motion polish, captions, sound effects, and music.',
          },
          {
            number: '05',
            title: 'Deliver',
            description: 'We export crisp platform-ready videos sized for feeds, reels, and campaigns.',
          },
        ],
        turnaround: '1–2 days per video',
        variant: 'warm',
      },
    ] satisfies ServiceItem[],
  },
  webPricing: {
    heading: 'WE BUILD. YOU GROW.',
    subtitle: 'Custom websites designed to make your business stand out.',
    summary: 'Packages from ₹4,999 · 3–10 working days',
    customNote: 'Need a customized website?',
    customCtaLabel: 'Contact us',
    whatsappNumber: '918072482840',
    tiers: [
      {
        id: 'basic',
        number: '01',
        label: 'Package 01',
        title: 'BASIC WEBSITE',
        price: '₹4,999',
        priceNote: 'onwards',
        billing: 'one-time',
        features: [
          'Custom website design',
          'Up to 5 sections',
          'Mobile responsive layout',
          'WhatsApp integration',
          'Social media integration',
          'Deployment and launch',
        ],
        delivery: 'Estimated delivery: 3–5 working days.',
        ctaLabel: 'GET STARTED',
        whatsappMessage:
          "Hi CHROMMY STUDIOS, I'm interested in Package 01 — BASIC WEBSITE (₹4,999 onwards, one-time). Please share the next steps.",
      },
      {
        id: 'premium',
        number: '02',
        label: 'Package 02',
        title: 'PREMIUM WEBSITE',
        price: '₹9,999',
        priceNote: 'onwards',
        billing: 'one-time',
        popular: true,
        features: [
          'Fully custom UI/UX design',
          'Advanced scroll animations',
          'Smooth page transitions',
          'Interactive elements',
          'Premium hover effects',
          'Mobile responsive layout',
          'WhatsApp integration',
          'Social media integration',
          'Deployment and launch',
        ],
        delivery: 'Estimated delivery: 5–10 working days.',
        ctaLabel: 'GET PREMIUM',
        whatsappMessage:
          "Hi CHROMMY STUDIOS, I'm interested in Package 02 — PREMIUM WEBSITE (₹9,999 onwards, one-time). Please share the next steps.",
      },
    ] satisfies WebPricingTier[],
  },
  process: {
    heading: 'Our Process',
    intro:
      'From the first conversation to the final delivery, we follow a clear process to turn ideas into impactful digital experiences.',
    steps: [
      {
        number: '01',
        title: 'Discover',
        description: 'We understand your business, goals, audience and project requirements.',
      },
      {
        number: '02',
        title: 'Strategize',
        description: 'We define the project direction, plan the solution and establish a clear roadmap.',
      },
      {
        number: '03',
        title: 'Create',
        description: 'Our team develops your website or crafts your custom poster designs.',
      },
      {
        number: '04',
        title: 'Refine',
        description: 'We review the work, gather your feedback and make the necessary improvements.',
      },
      {
        number: '05',
        title: 'Deliver',
        description: 'We launch your website or deliver the final print-ready and digital assets.',
      },
    ] satisfies ProcessStep[],
  },
  contact: {
    heading: 'Get in touch.',
    intro: 'Tell us about your project, timeline, or idea.',
    details: {
      location: 'Remote · Worldwide',
      phone: '+91 80724 82840',
      email: 'hello@chrommystudios.in',
      instagram: 'https://www.instagram.com/chrommystudios.in',
    },
  },
  footer: {
    tagline: 'Modern web development and standout poster design.',
    columns: [
      {
        heading: 'Services',
        links: [
          { label: 'All Services', href: '/services' },
          { label: 'Web Development', href: '/services/web-development' },
          { label: 'Poster Design', href: '/services/poster-design' },
          { label: 'AI Ad Generation', href: '/services/ai-ad-generation' },
        ],
      },
      {
        heading: 'Studio',
        links: [
          { label: 'Home', href: '/#home' },
          { label: 'About', href: '/#about' },
          { label: 'Services', href: '/#services' },
          { label: 'Contact', href: '/#contact' },
        ],
      },
      {
        heading: 'Connect',
        links: [
          { label: 'Start a Project', href: '/#contact' },
          { label: 'Email Us', href: 'mailto:hello@chrommystudios.in' },
        ],
      },
    ],
  },
} as const;
