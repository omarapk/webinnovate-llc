/**
 * Corporate homepage content.
 *
 * All copy lives in this one object so a second locale can be added as a
 * sibling export. Figures in `stats` are the studio's own; update them here.
 */

import { site } from './site';

const quoteHref = '/contact#quote';

export const home = {
  nav: {
    links: [
      { label: 'Solutions', section: 'solutions' },
      { label: 'How we work', section: 'process' },
      { label: 'About us', section: 'about-us' },
      { label: 'References', section: 'references' },
      { label: 'Contact', section: 'contact' },
    ],
    cta: { label: 'Request a quote', href: quoteHref },
    secondary: { label: 'WhatsApp', href: site.whatsapp.url },
  },

  hero: {
    badge: 'Custom SaaS studio',
    titleLine1: 'Custom SaaS built to',
    rotating: ['make you millions', 'convert visitors', 'stay secure', 'keep growing'],
    subtitle:
      'Trust an expert team for the full product lifecycle: development, security, SEO, support and maintenance. We design and ship SaaS that converts visitors into revenue.',
    ctaPrimary: { label: 'Request a quote', href: quoteHref },
    ctaSecondary: { label: 'Discuss your project', href: site.whatsapp.url },
    proof: ['End-to-end delivery', 'Production-grade security', 'SEO baked in', 'Long-term support'],
  },

  /** Labels of the hero scene: a product assembling itself, stage by stage. */
  scene: {
    alt: 'A SaaS dashboard assembling itself in four stages: develop, secure, optimize and launch, with code, security, performance and support cards around it',
    url: 'app.yourproduct.com',
    title: 'Dashboard',
    stages: ['Develop', 'Secure', 'Optimize', 'Launch'],
    kpis: ['Revenue', 'Customers', 'Conversion'],
    chart: 'Growth',
    rows: ['New subscription', 'Plan upgraded', 'Invoice paid'],
    live: 'Live',
    draft: 'Draft',
    code: { file: 'orders.ts', idle: 'Building', done: 'Build passing' },
    security: { label: 'Security review', idle: 'Running', done: 'Passed' },
    vitals: { label: 'Core Web Vitals', metrics: ['LCP', 'INP', 'CLS'], done: 'Good' },
    support: { label: 'Monitoring and support', idle: 'Standing by', done: 'Online' },
  },

  stats: site.trustStats,

  solutions: {
    eyebrow: 'What we deliver',
    title: 'Everything a serious SaaS needs, under one team',
    subtitle:
      'You do not juggle five vendors. We own development, security, SEO, support and maintenance so the product ships, ranks, stays secure and keeps growing.',
    items: [
      {
        visual: 'code',
        title: 'Development',
        text: 'Product architecture, clean codebases and integrations that ship to production, not prototypes that die in a deck.',
        points: ['Custom SaaS & platforms', 'APIs & third-party integrations', 'Modern stacks built to scale'],
      },
      {
        visual: 'shield',
        title: 'Security',
        text: 'Hardened auth, encryption and least-privilege access so your customers’ data, and your business, stay protected.',
        points: ['Secure auth & permissions', 'Encryption in transit & at rest', 'Review-ready delivery'],
      },
      {
        visual: 'search',
        title: 'SEO & performance',
        text: 'Technical SEO, Core Web Vitals and crawl-ready structure so the product you ship can actually be found and convert.',
        points: ['Technical SEO foundations', 'Speed & Core Web Vitals', 'Schema & indexability'],
      },
      {
        visual: 'support',
        title: 'Support & maintenance',
        text: 'Monitoring, fixes and continuous shipping after launch. An expert team that stays with the product, not a one-off delivery.',
        points: ['Priority support', 'Monitoring & incident response', 'Ongoing product evolution'],
      },
    ],
  },

  process: {
    eyebrow: 'How we work',
    title: 'From brief to revenue,',
    titleAccent: 'a clear path',
    subtitle: 'Four stages, no black box. You always know what is being built, why, and what lands next.',
    items: [
      {
        visual: 'discover',
        chip: 'Week 1',
        title: 'Discover',
        text: 'We map the business goal, users and constraints: what must generate revenue, what can wait.',
        points: ['Scope & goals', 'Success metrics'],
      },
      {
        visual: 'architect',
        chip: 'Week 2',
        title: 'Architect',
        text: 'Stack, security model, SEO baseline and delivery plan locked before a single feature is rushed.',
        points: ['Tech & security plan', 'SEO baseline'],
      },
      {
        visual: 'build',
        chip: 'Weeks 3+',
        title: 'Build',
        text: 'Iterative product delivery with demos you can click, not status reports you have to trust blindly.',
        points: ['Sprint demos', 'QA & reviews'],
      },
      {
        visual: 'launch',
        chip: 'Ongoing',
        title: 'Launch & operate',
        text: 'Go-live, monitoring, support and maintenance so the product keeps earning after day one.',
        points: ['Go-live & monitoring', 'Support & evolution'],
      },
    ],
    note: 'Most engagements go from first call to a scoped quote within 48 hours.',
    cta: { label: 'Start with a quote', href: quoteHref },
  },

  why: {
    eyebrow: `Why ${site.brand}`,
    title: 'Trust a team that ships products people pay for',
    subtitle:
      'We are not a body shop. We are a product studio: the same discipline behind software used by thousands of merchants, applied to your custom SaaS.',
    link: { label: 'About the studio', href: '/about' },
    items: [
      {
        icon: 'revenue',
        title: 'Revenue-first product design',
        text: 'Every flow is built around conversion, retention and monetization. Software that is meant to make money, not just look finished.',
      },
      {
        icon: 'team',
        title: 'An expert team end to end',
        text: 'Development, security, SEO, support and maintenance under one roof. One partner accountable for the whole product.',
      },
      {
        icon: 'production',
        title: 'Production, not prototypes',
        text: 'We ship systems merchants and teams already depend on daily. Battle-tested delivery, not slideware.',
      },
    ],
  },

  references: {
    eyebrow: 'References',
    title: 'Products we designed, built and operate',
    subtitle:
      'Selected SaaS products from our portfolio, live on the Shopify App Store and used by merchants in 20+ countries. Proof that we ship for real revenue.',
    live: 'Live product',
    internal: 'View reference',
    external: 'View on the App Store',
  },

  cta: {
    eyebrow: 'Start a project',
    title: 'Ready to build a SaaS that earns?',
    text: 'Tell us about your product. We will come back with a clear scope, timeline and quote, or an honest no if we are not the right fit.',
    bullets: ['A scoped quote, usually within 48 hours', 'One team for the whole product', 'Support after launch'],
    card: {
      title: 'Talk to the studio',
      text: 'Pick the channel that suits you.',
      primary: { label: 'Request a quote', href: quoteHref },
      whatsapp: { label: 'Discuss on WhatsApp', href: site.whatsapp.url },
    },
  },

  footer: {
    description: `${site.company} designs, builds and operates custom SaaS: development, security, SEO, support and maintenance.`,
    references: 'References',
    company: {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    legal: {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms & Conditions', href: '/terms-of-use' },
      ],
    },
    rights: 'All rights reserved.',
  },
} as const;
