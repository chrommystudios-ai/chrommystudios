export interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}

export type ServiceId = 'web' | 'poster';
export type ServiceSlug = 'web-development' | 'poster-design';

export interface ServiceDetailFeature {
  title: string;
  description: string;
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
  processIntro: string;
  processSteps: readonly ProcessStep[];
  turnaround: string;
  variant: 'indigo' | 'warm';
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
    alt: 'Chrommy Studios logo',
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
    secondaryLabel: 'What we do',
    secondaryHref: '#services',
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
    ] satisfies ServiceItem[],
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
      email: 'chrommystudios@gmail.com',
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
        ],
      },
      {
        heading: 'Studio',
        links: [
          { label: 'Home', href: '/#home' },
          { label: 'About', href: '/#about' },
          { label: 'Services', href: '/services' },
          { label: 'Contact', href: '/#contact' },
        ],
      },
      {
        heading: 'Connect',
        links: [
          { label: 'Start a Project', href: '/#contact' },
          { label: 'Email Us', href: 'mailto:chrommystudios@gmail.com' },
        ],
      },
    ],
  },
} as const;
