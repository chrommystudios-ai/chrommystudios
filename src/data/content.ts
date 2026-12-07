export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: 'web' | 'ads';
  number: string;
  title: string;
  description: string;
  deliverables: readonly string[];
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
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavLink[],
  navCta: {
    label: 'Get started',
    href: '#contact',
  },
  hero: {
    lines: ['Design', 'Your', 'Vision'] as const,
    sideCaption: 'We build digital experiences and create visuals that inspire.',
    pillPrompt: 'Have an idea?',
    ctaLabel: 'Contact us',
    ctaHref: '#contact',
  },
  about: {
    heading: 'About Us',
    headline:
      'Built on creativity, clean engineering, and sharp visual direction, Chrommy Studios crafts modern websites and high-converting ad assets.',
    ctaLabel: 'Start a Project',
    ctaHref: '#contact',
  },
  services: {
    heading: 'Our Services',
    intro: 'Focused capabilities built for growth, speed, and visual impact.',
    items: [
      {
        id: 'web',
        number: '01',
        title: 'Web Development',
        description:
          'We build modern, high-performance websites and custom digital solutions that help businesses establish a powerful online presence.',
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
        description:
          'We create attention-grabbing, AI-powered advertising creatives that help brands communicate their message and stand out across digital platforms.',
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
        description: 'Our team develops your website or produces your advertising creatives.',
      },
      {
        number: '04',
        title: 'Refine',
        description: 'We review the work, gather your feedback and make the necessary improvements.',
      },
      {
        number: '05',
        title: 'Deliver',
        description: 'We launch your website or deliver the final creative assets, ready for use.',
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
    tagline: 'Modern web development and high-converting ad generation.',
    columns: [
      {
        heading: 'Services',
        links: [
          { label: 'Web Development', href: '#services' },
          { label: 'Ad Generation', href: '#services' },
        ],
      },
      {
        heading: 'Studio',
        links: [
          { label: 'Home', href: '#home' },
          { label: 'About', href: '#about' },
          { label: 'Services', href: '#services' },
          { label: 'Process', href: '#process' },
          { label: 'Contact', href: '#contact' },
        ],
      },
      {
        heading: 'Connect',
        links: [
          { label: 'Start a Project', href: '#contact' },
          { label: 'Email Us', href: 'mailto:chrommystudios@gmail.com' },
        ],
      },
    ],
  },
} as const;
