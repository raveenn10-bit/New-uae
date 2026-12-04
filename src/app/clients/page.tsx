import type { Metadata } from 'next';
import { companyConfig } from '@/config/company';
import { PageBanner } from '@/components/sections/PageBanner';
import { ClientLogoGrid } from '@/components/sections/ClientsCarousel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CTABand } from '@/components/sections/CTABand';

export const metadata: Metadata = {
  title: 'Our Clients',
  description:
    'Oil & Gas, EPC, offshore and industrial companies served by PETROCON Technical Works LLC.',
  alternates: { canonical: `${companyConfig.siteUrl}/clients` },
};

export default function ClientsPage() {
  const count = companyConfig.clientsSection.clients.filter((c) => c.approved).length;
  return (
    <>
      <PageBanner
        eyebrow="Clients & Partners"
        title="Trusted Across Oil & Gas and Industry"
        description={`${count} operators, EPC contractors and industrial leaders we have supported with technical manpower and site works.`}
        image="/images/industrial-engineers.webp"
        imageAlt="Engineers reviewing an industrial project"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Our Clients', href: '/clients' },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <ClientLogoGrid variant="rows" />
      </section>

      <section className="bg-petro-light-grey py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 2xl:px-16">
          <SectionHeading
            eyebrow="All Clients"
            title={`${count} Companies, One Standard of Delivery`}
            description={companyConfig.clientsSection.subtitle}
          />
          <div className="mt-10">
            <ClientLogoGrid variant="wall" />
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
