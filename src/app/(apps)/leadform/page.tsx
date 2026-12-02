import type { Metadata } from 'next';

import { Hero } from '@/components/leadform/hero';
import { LogoStrip } from '@/components/leadform/logo-strip';
import { Pricing } from '@/components/leadform/pricing';
import {
  Callouts,
  Faq,
  Features,
  FinalCta,
  HowItWorks,
  Operations,
  Protection,
  Reviews,
} from '@/components/leadform/sections';
import { VideoDemo } from '@/components/leadform/video-demo';
import { leadform } from '@/data/leadform';
import { site } from '@/data/site';

const url = `/${leadform.slug}`;

// The social image is the `opengraph-image.jpg` file next to this page.
export const metadata: Metadata = {
  title: leadform.seo.title,
  description: leadform.seo.description,
  alternates: { canonical: url },
  openGraph: {
    type: 'website',
    title: leadform.seo.title,
    description: leadform.seo.description,
    url,
  },
  twitter: {
    card: 'summary_large_image',
    title: leadform.seo.title,
    description: leadform.seo.description,
  },
};

const [freePlan, ...paidPlans] = leadform.pricing.plans;

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: `${leadform.displayName} ‑ ${leadform.tag}`,
  description: leadform.seo.description,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Shopify',
  url: `${site.url}${url}`,
  installUrl: leadform.appStoreUrl,
  image: `${site.url}${leadform.icon}`,
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: freePlan.monthly.toFixed(2),
    highPrice: Math.max(...paidPlans.map((plan) => plan.monthly)).toFixed(2),
    offerCount: leadform.pricing.plans.length,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: leadform.listing.rating,
    reviewCount: leadform.listing.reviews,
  },
  publisher: { '@type': 'Organization', name: site.company, url: site.url },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: leadform.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export default function LeadformPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([softwareSchema, faqSchema]) }}
      />

      <Hero />
      <LogoStrip />
      <Features />
      <Protection />
      <Operations />
      <VideoDemo />
      <HowItWorks />
      <Reviews />
      <Pricing />
      <Callouts />
      <Faq />
      <FinalCta />
    </>
  );
}
