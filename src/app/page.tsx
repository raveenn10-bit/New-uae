import type { Metadata } from 'next';
import { CinematicStoryHome } from '@/components/sections/CinematicStoryHome';
import { companyConfig } from '@/config/company';
import { faqData } from '@/config/faq';
import { confirmedServices } from '@/config/services';

export const metadata: Metadata = {
  title: {
    absolute: 'PETROCON Technical Works LLC | Oil & Gas Manpower Supply in Abu Dhabi, UAE',
  },
  description:
    'Abu Dhabi based oil & gas manpower supply and technical services: skilled engineers, welders, riggers, E&I technicians, HSE officers, mechanical works and shutdown & turnaround crews across the UAE.',
  alternates: {
    canonical: companyConfig.siteUrl,
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'PETROCON Technical Works LLC services',
  itemListElement: confirmedServices.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.title,
      description: s.shortDescription,
      url: `${companyConfig.siteUrl}/services#${s.slug}`,
      areaServed: 'United Arab Emirates',
      provider: { '@id': `${companyConfig.siteUrl}/#organization` },
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <CinematicStoryHome />
    </>
  );
}
