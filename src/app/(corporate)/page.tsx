import type { Metadata } from 'next';

import { Hero } from '@/components/home/hero';
import { FinalCta, Process, References, Solutions, Stats, Why } from '@/components/home/sections';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'WebInnovate — Custom SaaS Solutions Built by Experts',
  description:
    'WebInnovate LLC designs, builds and operates custom SaaS products. Development, security, SEO, support and maintenance — so your software drives real revenue. Request a quote.',
  alternates: { canonical: '/' },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.company,
  alternateName: site.brand,
  url: site.url,
  email: site.email,
  telephone: site.phone.display,
  description: site.description,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    telephone: site.phone.display,
    email: site.email,
    areaServed: 'Worldwide',
    availableLanguage: ['English', 'French'],
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: 'US',
  },
  sameAs: site.socials.map((social) => social.url),
  makesOffer: {
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: 'Custom SaaS development',
      description:
        'End-to-end design, development, security, SEO, support and maintenance of custom SaaS products.',
    },
  },
};

/* The homepage wears the `lf` design system; the anchors are the ones the
   header menu points at. */
export default function HomePage() {
  return (
    <div className="lf">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Hero />
      <Stats />
      <Solutions />
      <Process />
      <Why />
      <References />
      <FinalCta />
    </div>
  );
}
