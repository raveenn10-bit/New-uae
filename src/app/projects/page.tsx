import type { Metadata } from 'next';
import { companyConfig } from '@/config/company';
import { projects } from '@/config/projects';
import { PageBanner } from '@/components/sections/PageBanner';
import { ProjectsExplorer } from '@/components/sections/ProjectsExplorer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CTABand } from '@/components/sections/CTABand';

export const metadata: Metadata = {
  title: 'Projects',
  description: `${projects.length} completed projects across Abu Dhabi, Dubai, Sharjah, Al Ain and Fujairah: chilled water piping, pipe fabrication & welding, crane installation and skilled manpower supply.`,
  alternates: { canonical: `${companyConfig.siteUrl}/projects` },
};

export default function ProjectsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'PETROCON Technical Works LLC project references',
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${p.scope} – ${p.client} (${p.location})`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner
        eyebrow="Project References"
        title="Proven Delivery Across the UAE"
        description="Electromechanical installation, pipe fabrication, chilled water systems and skilled manpower supply, delivered for contractors and facility owners since 2020."
        image="/images/profile/welding.webp"
        mobileImage="/images/profile/welding-mobile.webp"
        imageAlt="Welder working on steel fabrication with sparks"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
        ]}
      />
      <section className="bg-petro-light-grey py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 2xl:px-16">
          <SectionHeading
            eyebrow="Projects Detail"
            title="Our Project Record"
            description="A selection of completed scopes with the contractors and main clients we supported."
          />
          <div className="mt-10">
            <ProjectsExplorer />
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
