export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: 'web' | 'ads';
  number: string;
  title: string;
  href: string;
  ctaLabel: string;
  description: string;
  deliverables: readonly string[];
  variant: 'indigo' | 'warm';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceDetailBlock {
  title: string;
  description: string;
  points: readonly string[];
}

export const siteContent = {
  companyName: 'Chrommy Studios',
  siteUrl: 'https://chrommystudios.vercel.app',
  logo: {
    src: '/logo.webp',
    alt: 'Chrommy Studios logo',
  },
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Web Dev', href: '/web-development/' },
    { label: 'Ad Gen', href: '/ad-generation/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavLink[],
  navCta: {
    label: 'Get started',
    href: '/contact/',
  },
  hero: {
    lines: ['Digital Experiences', 'Built for Ambitious', 'Businesses.'] as const,
    fullHeading: 'Digital Experiences Built for Ambitious Businesses.',
    sideCaption:
      'From modern business websites and custom web applications to AI-powered advertising creatives, Chrommy Studios helps businesses build a stronger digital presence.',
    pillPrompt: 'Have an idea?',
    ctaLabel: 'Contact us',
    ctaHref: '/contact/',
  },
  about: {
    heading: 'About Us',
    headline:
      'Based in Coimbatore, Tamil Nadu, Chrommy Studios partners remotely with small businesses and startups across Tamil Nadu and India to craft modern websites and AI-powered advertising creatives.',
    ctaLabel: 'Learn About Us',
    ctaHref: '/about/',
    secondaryCtaLabel: 'Start a Project',
    secondaryCtaHref: '/contact/',
  },
  services: {
    heading: 'Our Services',
    intro:
      'Professional website design, web development, and AI-powered ad generation built for clarity, speed, and measurable business growth across Coimbatore, Tamil Nadu, and India.',
    items: [
      {
        id: 'web',
        number: '01',
        title: 'Web Development',
        href: '/web-development/',
        ctaLabel: 'Explore Web Development',
        description:
          'We design and build fast, responsive business websites, focused landing pages, and custom web applications tailored to convert visitors into inquiries.',
        deliverables: [
          'Business Websites',
          'Landing Pages',
          'Custom Web Applications',
          'Responsive Development',
          'Website Maintenance & Support',
        ],
        variant: 'indigo',
      },
      {
        id: 'ads',
        number: '02',
        title: 'Ad Generation',
        href: '/ad-generation/',
        ctaLabel: 'Explore Ad Generation',
        description:
          'We produce scroll-stopping, AI-powered advertising creatives, promotional videos, and multi-format campaign visuals that help brands stand out across digital channels.',
        deliverables: [
          'AI-Generated Product Advertisements',
          'Social Media Creatives',
          'Promotional Videos',
          'Marketing Campaign Visuals',
          'Multi-Format Ad Variations',
        ],
        variant: 'warm',
      },
    ] satisfies ServiceItem[],
  },
  process: {
    heading: 'Our Process',
    intro:
      'From the first conversation to final launch, we follow a structured remote workflow built for startups and businesses across Tamil Nadu and India.',
    steps: [
      {
        number: '01',
        title: 'Discover',
        description: 'We understand your business, audience, positioning, and concrete project requirements.',
      },
      {
        number: '02',
        title: 'Strategize',
        description: 'We define the site architecture or creative direction, scope deliverables, and set a clear roadmap.',
      },
      {
        number: '03',
        title: 'Create',
        description: 'We engineer your website or produce your AI-powered advertising creatives with clean craft.',
      },
      {
        number: '04',
        title: 'Refine',
        description: 'We test responsiveness, review creative details with you, and iterate until every detail is sharp.',
      },
      {
        number: '05',
        title: 'Deliver',
        description: 'We launch your website or hand over campaign-ready assets with ongoing support available.',
      },
    ] satisfies ProcessStep[],
  },
  contact: {
    heading: 'Get in touch.',
    intro:
      'Based in Coimbatore, Tamil Nadu and working remotely across India. Tell us about your website or advertising creative project.',
    details: {
      location: 'Coimbatore, Tamil Nadu · Remote across India',
      phone: '+91 80724 82840',
      email: 'chrommystudios@gmail.com',
    },
  },
  footer: {
    tagline:
      'Coimbatore-based remote web development and AI ad generation studio serving businesses across Tamil Nadu and India.',
    columns: [
      {
        heading: 'Services',
        links: [
          { label: 'Web Development', href: '/web-development/' },
          { label: 'Ad Generation', href: '/ad-generation/' },
        ],
      },
      {
        heading: 'Studio',
        links: [
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about/' },
          { label: 'Contact', href: '/contact/' },
        ],
      },
      {
        heading: 'Connect',
        links: [
          { label: 'Start a Project', href: '/contact/' },
          { label: 'Email Us', href: 'mailto:chrommystudios@gmail.com' },
          { label: '+91 80724 82840', href: 'tel:+918072482840' },
        ],
      },
    ],
  },
  webDevelopmentPage: {
    eyebrow: 'Service 01 · Web Development',
    h1: 'Website Development Services Built for Speed, Clarity, and Growth',
    intro:
      'Chrommy Studios helps small businesses, startups, and established brands in Coimbatore, across Tamil Nadu, and throughout India launch modern, search-ready websites and custom web applications.',
    audienceNote:
      'Whether you need a credibility-building company site, a campaign-specific landing page, or an interactive web application, every build is engineered for mobile usability, fast loading, and clean maintainability.',
    deliverables: [
      {
        title: 'Business Websites',
        description:
          'Multi-page company websites structured around your services, local market credibility, and direct lead conversion.',
        points: [
          'Clear service architecture and conversion-focused calls to action',
          'Semantic HTML, clean heading hierarchy, and search-ready metadata',
          'Fast static or pre-rendered delivery for reliable first-load speed',
        ],
      },
      {
        title: 'Landing Pages',
        description:
          'Focused single-purpose pages built to turn ad clicks and outreach traffic into phone calls, WhatsApp inquiries, or email leads.',
        points: [
          'Sharp value proposition and uncluttered above-the-fold layout',
          'Aligned messaging for paid social and search campaigns',
          'Built to pair directly with our Ad Generation creatives',
        ],
      },
      {
        title: 'Custom Web Applications',
        description:
          'Tailored browser-based tools, interactive product experiences, and client-facing interfaces engineered with modern TypeScript.',
        points: [
          'Component-driven UI built for predictable state and responsiveness',
          'Accessible keyboard navigation and reduced-motion support',
          'Maintainable codebases without unnecessary bloat',
        ],
      },
      {
        title: 'Responsive Development',
        description:
          'Layouts crafted mobile-first so visitors browsing on budget Android phones or widescreen desktops get the same visual clarity.',
        points: [
          'Fluid typography and adaptive grid breakpoints',
          'Zero horizontal overflow and accessible tap targets',
          'Layout stability engineered to prevent cumulative layout shift',
        ],
      },
      {
        title: 'Website Maintenance & Support',
        description:
          'Ongoing updates, copy/asset refreshes, performance audits, and technical fixes so your site stays fast and accurate after launch.',
        points: [
          'Content, landing page, and metadata updates as your offers evolve',
          'Core Web Vitals, accessibility, and broken-link checks',
          'Direct remote support from Coimbatore without slow agency layers',
        ],
      },
    ] satisfies ServiceDetailBlock[],
    technologies: [
      {
        name: 'React & TypeScript',
        detail: 'Type-safe component architecture for maintainable interfaces and custom web applications.',
      },
      {
        name: 'Vite & Static Prerendering',
        detail: 'Modern build tooling with pre-rendered HTML so search engines and visitors get instant content.',
      },
      {
        name: 'Semantic HTML5 & Modern CSS',
        detail: 'Accessible document structure, responsive layouts, and fluid typography without heavy UI frameworks.',
      },
      {
        name: 'Technical SEO & Web Performance',
        detail: 'Structured JSON-LD data, clean canonical URLs, preloaded fonts, and optimized media delivery.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Scope',
        description:
          'We map your business goals, target audience in Coimbatore or Tamil Nadu, required pages, and key conversion actions.',
      },
      {
        number: '02',
        title: 'Structure & Copy Alignment',
        description:
          'We organize page hierarchy, internal links, and clear messaging before writing production code.',
      },
      {
        number: '03',
        title: 'Design & Engineering',
        description:
          'We build responsive interfaces, subtle motion where helpful, and clean semantic markup.',
      },
      {
        number: '04',
        title: 'Testing & SEO Validation',
        description:
          'We verify mobile layouts, heading structure, metadata, canonicals, and build performance.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We deploy your site cleanly and remain available for ongoing maintenance and future pages.',
      },
    ] satisfies ProcessStep[],
    faqs: [
      {
        question: 'What types of websites does Chrommy Studios build?',
        answer:
          'We specialize in business websites, dedicated campaign landing pages, custom web applications, responsive frontends, and ongoing website maintenance and support for small businesses, startups, and growing companies.',
      },
      {
        question: 'Do you work only with clients in Coimbatore?',
        answer:
          'Chrommy Studios is based in Coimbatore, Tamil Nadu and works remotely. Our primary focus is supporting small businesses and startups in Coimbatore and across Tamil Nadu, while also partnering remotely with clients across India.',
      },
      {
        question: 'Are your websites built to be mobile-friendly and SEO-ready?',
        answer:
          'Yes. Every website is developed with responsive mobile layouts, clean semantic HTML, unique page titles and descriptions, canonical URLs, structured data, and fast-loading assets.',
      },
      {
        question: 'Can you redesign or improve an existing slow website?',
        answer:
          'Yes. We can rebuild outdated sites or refine existing pages to improve layout clarity, mobile responsiveness, loading performance, and technical SEO foundations.',
      },
      {
        question: 'Do you provide website maintenance after launch?',
        answer:
          'Yes. We offer ongoing website maintenance and support for content updates, new landing pages, technical checks, and performance improvements.',
      },
    ] satisfies FaqItem[],
  },
  adGenerationPage: {
    eyebrow: 'Service 02 · Ad Generation',
    h1: 'AI-Powered Ad Generation and Campaign Creatives for Modern Brands',
    intro:
      'Chrommy Studios creates AI-generated product advertisements, social media creatives, promotional videos, and campaign visuals for startups and businesses in Coimbatore, Tamil Nadu, and across India.',
    audienceNote:
      'Designed for growing brands that need studio-grade visual variety for social feeds, launches, and paid campaigns without traditional multi-week production delays.',
    deliverables: [
      {
        title: 'AI-Generated Product Advertisements',
        description:
          'Clean, high-impact product visuals placed in curated studio or lifestyle contexts that highlight key product benefits.',
        points: [
          'Consistent lighting, framing, and brand color alignment',
          'Visual concepts tailored to your target audience',
          'Ready for product launches and seasonal offers',
        ],
      },
      {
        title: 'Social Media Creatives',
        description:
          'Scroll-stopping static and visual ad assets crafted for Instagram, Facebook, LinkedIn, and other digital feeds.',
        points: [
          'Clear visual hierarchy that communicates the offer in seconds',
          'Designed to complement your brand identity',
          'Built for both organic brand presence and paid campaigns',
        ],
      },
      {
        title: 'Promotional Videos',
        description:
          'Short-form promotional video creatives engineered to capture attention early and drive action.',
        points: [
          'Pacing structured for modern short-form social feeds',
          'Product showcases, motion visuals, and launch teasers',
          'Exported ready for social reels and video ad placements',
        ],
      },
      {
        title: 'Marketing Campaign Visuals',
        description:
          'Cohesive visual sets across a single campaign theme so your ads, banners, and landing pages speak one visual language.',
        points: [
          'Unified art direction across campaign touchpoints',
          'Concept variations for testing different hooks or angles',
          'Easy alignment with dedicated Chrommy Studios landing pages',
        ],
      },
      {
        title: 'Multi-Format Ad Variations',
        description:
          'Every approved creative concept adapted into the aspect ratios your placements require.',
        points: [
          'Square (1:1), vertical story/reel (9:16), and feed/landscape formats',
          'Multiple headline or visual hook variations for A/B creative testing',
          'Organized delivery ready for your media buyer or marketing team',
        ],
      },
    ] satisfies ServiceDetailBlock[],
    formats: [
      { label: 'Feed & Carousel', spec: '1:1 & 4:5', detail: 'Instagram, Facebook, and LinkedIn feed placements' },
      { label: 'Stories & Reels', spec: '9:16', detail: 'Full-screen vertical static and promotional video creatives' },
      { label: 'Web & Display', spec: '16:9 & Wide', detail: 'Hero banners, YouTube promos, and campaign headers' },
    ],
    workflowSteps: [
      {
        number: '01',
        title: 'Product & Offer Brief',
        description:
          'You share your product details, brand references, target audience, and campaign goal.',
      },
      {
        number: '02',
        title: 'Creative Direction',
        description:
          'We define visual angles, messaging hooks, and the ad formats needed for your channels.',
      },
      {
        number: '03',
        title: 'AI Generation & Art Direction',
        description:
          'We generate, compose, and polish product visuals, creatives, and promotional video sequences.',
      },
      {
        number: '04',
        title: 'Review & Refinement',
        description:
          'You review drafts and we refine framing, visual emphasis, and copy placement.',
      },
      {
        number: '05',
        title: 'Multi-Format Delivery',
        description:
          'We deliver clean, organized final creative variations ready to publish across platforms.',
      },
    ] satisfies ProcessStep[],
    faqs: [
      {
        question: 'What is included in Chrommy Studios Ad Generation services?',
        answer:
          'We produce AI-generated product advertisements, social media creatives, short promotional videos, marketing campaign visuals, and multi-format ad variations tailored to your brand.',
      },
      {
        question: 'Can you match our existing brand look and product details?',
        answer:
          'Yes. Before generating assets, we align on your brand colors, tone, product references, and campaign objective so the finished creatives fit your brand rather than looking generic.',
      },
      {
        question: 'Which ad dimensions and formats do you deliver?',
        answer:
          'We adapt creatives across common digital placements including square (1:1), portrait (4:5), vertical story/reel (9:16), and widescreen (16:9) formats depending on your campaign channels.',
      },
      {
        question: 'Can you also build a landing page to match our ad campaign?',
        answer:
          'Yes. Because Chrommy Studios handles both Web Development and Ad Generation, we can build a dedicated landing page that matches the exact visual direction and offer of your ads.',
      },
      {
        question: 'How do remote businesses in Tamil Nadu or India collaborate with you?',
        answer:
          'All briefs, previews, feedback rounds, and final asset deliveries happen remotely over email, phone, or shared links, making collaboration simple from Coimbatore or anywhere in India.',
      },
    ] satisfies FaqItem[],
  },
  aboutPage: {
    eyebrow: 'About Chrommy Studios',
    h1: 'Engineering and Creative Direction Built in Coimbatore',
    lead:
      'Chrommy Studios is a Coimbatore-based digital studio delivering professional website design, web development, and AI-powered ad generation remotely for small businesses and startups across Tamil Nadu and India.',
    paragraphs: [
      'Growing businesses often split their online presence between one vendor for their website and another for advertising visuals—leading to disconnected messaging, slow turnaround, and inconsistent quality.',
      'Chrommy Studios brings both disciplines together under one roof. We engineer fast, responsive websites and custom web applications while producing AI-powered product ads, social creatives, and promotional videos that match the same visual standard.',
      'Operating remotely from Coimbatore, Tamil Nadu allows us to stay responsive, keep communication direct, and focus on practical execution—clear scope, clean engineering, and thoughtful visual direction.',
    ],
    focusAreas: [
      {
        title: 'Rooted in Coimbatore & Tamil Nadu',
        description:
          'We prioritize partnering with small businesses, founders, and local brands in Coimbatore and across Tamil Nadu, while supporting remote clients across India.',
      },
      {
        title: 'Remote-First Collaboration',
        description:
          'Structured discovery, transparent milestones, and direct communication by phone or email without unnecessary meetings.',
      },
      {
        title: 'Clarity Over Clutter',
        description:
          'We avoid bloated templates and inflated promises—focusing on clean websites, accessible markup, and sharp creative visuals.',
      },
    ],
  },
  contactPage: {
    eyebrow: 'Contact Chrommy Studios',
    h1: 'Start Your Web Development or Ad Creative Project',
    intro:
      'Based in Coimbatore, Tamil Nadu and serving clients remotely across Tamil Nadu and India. Reach out directly by email, phone, or use the project brief builder below to prepare your inquiry.',
    expectations: [
      'Direct reply with clarifying questions or next steps',
      'Clear scope options based on your goals and timeline',
      'Remote collaboration across Coimbatore, Tamil Nadu, and India',
    ],
  },
} as const;
