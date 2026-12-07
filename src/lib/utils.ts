import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { companyConfig } from '@/config/company';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildWhatsAppUrl(message: string): string | null {
  const { verified, numberE164 }: { verified: boolean; numberE164: string } =
    companyConfig.contact.whatsapp;
  if (!verified || !numberE164) return null;
  const cleanNumber = numberE164.replace(/[^0-9]/g, '');
  if (!cleanNumber) return null;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string, toEmail?: string): string | null {
  const email = toEmail || companyConfig.contact.email.general;
  if (!companyConfig.contact.email.verified || !email) return null;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getOrganizationJsonLd() {
  const c = companyConfig;
  const url = c.siteUrl;
  const sameAs = c.socialLinks.filter((s) => s.verified && s.url).map((s) => s.url);
  const phone = c.contact.telephone.verified
    ? c.contact.telephone.href.replace('tel:', '')
    : c.contact.whatsapp.verified
      ? `+${c.contact.whatsapp.numberE164}`
      : undefined;
  const email = c.contact.email.verified ? c.contact.email.general : undefined;
  const address = c.contact.address.verified
    ? {
        '@type': 'PostalAddress',
        streetAddress: c.contact.address.line1,
        addressLocality: 'Mussafah, Abu Dhabi',
        addressRegion: 'Abu Dhabi',
        postOfficeBoxNumber: '133046',
        addressCountry: c.contact.address.country,
      }
    : undefined;

  const org: Record<string, unknown> = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${url}/#organization`,
    name: c.legalName,
    alternateName: ['PETROCON', 'Petrocon Technical Works', 'Petrocon UAE', 'بتروكون للأعمال الفنية ذ.م.م'],
    foundingDate: String(c.about.foundedYear),
    slogan: 'Your Workforce. Your Projects. Our Commitment.',
    hasCredential: c.certifications.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cert.name,
      credentialCategory: cert.label,
    })),
    url,
    logo: `${url}${c.brand.logoLightBg}`,
    image: `${url}${c.brand.ogImage}`,
    description:
      'PETROCON Technical Works LLC is an Abu Dhabi, UAE based provider of oil & gas manpower supply, skilled technical workforce, mechanical, electrical & instrumentation, pipeline & fabrication, industrial maintenance and shutdown & turnaround support.',
    areaServed: [
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'City', name: 'Abu Dhabi' },
    ],
    knowsAbout: [
      'Oil and gas manpower supply',
      'Skilled technical workforce',
      'Mechanical works',
      'Electrical and instrumentation',
      'Pipeline welding and fabrication',
      'Industrial maintenance',
      'Shutdown and turnaround support',
      'HSE safety officers',
    ],
    ...(address && { address }),
    ...(phone && { telephone: phone }),
    ...(email && { email }),
    ...(sameAs.length > 0 && { sameAs }),
    ...((phone || email) && {
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          areaServed: 'AE',
          availableLanguage: ['English', 'Arabic'],
          ...(phone && { telephone: phone }),
          ...(email && { email }),
        },
      ],
    }),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebSite',
        '@id': `${url}/#website`,
        url,
        name: c.legalName,
        inLanguage: ['en', 'ar'],
        publisher: { '@id': `${url}/#organization` },
      },
    ],
  };
}
