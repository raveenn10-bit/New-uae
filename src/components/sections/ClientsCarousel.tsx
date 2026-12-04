import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { companyConfig, type ClientPartner } from '@/config/company';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/ui/motion/Reveal';

const approved = () =>
  companyConfig.clientsSection.clients.filter((c) => c.approved && c.logoPath);

function Logo({ client, decorative = false, fluid = false }: { client: ClientPartner; decorative?: boolean; fluid?: boolean }) {
  return (
    <div
      className={`relative shrink-0 transition-transform duration-300 ease-out hover:scale-[1.06] ${
        fluid ? 'h-16 w-full max-w-[13rem] sm:h-20' : 'h-14 w-36 sm:h-20 sm:w-48 lg:h-24 lg:w-56'
      }`}
    >
      <Image
        src={client.logoPath}
        alt={decorative ? '' : `${client.name} logo`}
        aria-hidden={decorative || undefined}
        fill
        quality={85}
        sizes="(max-width: 640px) 144px, (max-width: 1024px) 192px, 224px"
        className="object-contain"
      />
    </div>
  );
}

/** One seamless auto-scrolling row: logos rendered twice, track slides by half its width. */
function MarqueeRow({ clients, reverse = false }: { clients: ClientPartner[]; reverse?: boolean }) {
  return (
    <div className="client-marquee group relative w-full overflow-hidden py-2 sm:py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-28" />
      <ul
        className={`client-marquee-track flex w-max items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] ${
          reverse ? 'client-marquee-reverse' : ''
        }`}
        style={{ animationDuration: `${Math.max(24, clients.length * 2.4)}s` }}
      >
        {clients.map((c) => (
          <li key={c.id} className="pr-10 sm:pr-16">
            <Logo client={c} />
          </li>
        ))}
        {clients.map((c) => (
          <li key={`${c.id}-dup`} className="client-marquee-dup pr-10 sm:pr-16" aria-hidden="true">
            <Logo client={c} decorative />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Logo marquee ("marquee" | "rows") or static wall ("wall"). */
export function ClientLogoGrid({ variant = 'marquee' }: { variant?: 'marquee' | 'rows' | 'wall' }) {
  const clients = approved();
  if (variant === 'wall') {
    return (
      <Stagger as="ul" className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {clients.map((c) => (
          <StaggerItem
            as="li"
            key={c.id}
            className="group flex flex-col items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-petro-steel-blue/50 hover:shadow-industrial"
          >
            <Logo client={c} fluid />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-petro-steel">{c.sector}</span>
          </StaggerItem>
        ))}
      </Stagger>
    );
  }
  const half = Math.ceil(clients.length / 2);
  const rows = variant === 'rows' ? [clients.slice(0, half), clients.slice(half)] : [clients];
  return (
    <div className="space-y-6 sm:space-y-8" role="region" aria-label="Client logos">
      {rows.map((row, i) => (
        <MarqueeRow key={i} clients={row} reverse={i === 1} />
      ))}
    </div>
  );
}

/** Home page clients section. */
export function ClientsCarousel() {
  const { enabled, title, subtitle } = companyConfig.clientsSection;
  const clients = approved();
  if (!enabled || clients.length === 0) return null;

  return (
    <section id="clients" className="border-y border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 2xl:px-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Our Clients" title={title} description={subtitle} />
          <Link
            href="/clients"
            className="group inline-flex shrink-0 items-center gap-2 rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-petro-navy transition-colors hover:border-petro-navy hover:bg-petro-navy hover:text-white"
          >
            View All {clients.length} Clients
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="mt-10 sm:mt-14">
        <ClientLogoGrid />
      </div>
    </section>
  );
}
