import type { Metadata, Viewport } from 'next';
import { Inter, Manrope, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { companyConfig } from '@/config/company';
import { getOrganizationJsonLd } from '@/lib/utils';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider';
import { LanguageProvider } from '@/components/ui/LanguageContext';
import { ScrollProgress } from '@/components/ui/motion/ScrollProgress';
import { CursorFollower } from '@/components/ui/motion/CursorFollower';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#101820',
};

export const metadata: Metadata = {
  metadataBase: new URL(companyConfig.siteUrl),
  title: {
    default: `${companyConfig.legalName} | Oil & Gas Manpower Supply & Technical Services`,
    template: `%s | ${companyConfig.legalName}`,
  },
  description:
    'PETROCON Technical Works LLC, Abu Dhabi (UAE): oil & gas manpower supply, skilled technical workforce, mechanical, electrical & instrumentation, welding, rigging, pipeline fabrication and shutdown & turnaround crews.',
  keywords: [
    'PETROCON Technical Works LLC',
    'Oil and Gas Technical Services',
    'Industrial Manpower Supply',
    'Oil and Gas Workforce Solutions',
    'Technical Workforce Services',
    'Industrial Maintenance Services',
    'Manpower Supply Abu Dhabi',
    'Oil and Gas Manpower UAE',
    'Technical Services Company Abu Dhabi',
    'Manpower Supply Mussafah',
    'Shutdown and Turnaround Manpower UAE',
    'Welders and Riggers Supply UAE',
    'Electrical and Instrumentation Technicians UAE',
    'Petrocon UAE',
  ],
  applicationName: 'PETROCON Technical Works LLC',
  category: 'Oil & Gas Services',
  authors: [{ name: 'PETROCON Technical Works LLC', url: companyConfig.siteUrl }],
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    alternateLocale: ['ar_AE'],
    url: companyConfig.siteUrl,
    siteName: companyConfig.legalName,
    title: `${companyConfig.legalName} | Powering the Oil & Gas Industry with Skilled Manpower.`,
    description: 'Your Workforce. Your Projects. Our Commitment.',
    images: [
      {
        url: companyConfig.brand.ogImage,
        width: 1200,
        height: 630,
        alt: `${companyConfig.legalName} Industrial Refinery Operations`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${companyConfig.legalName} | Powering the Oil & Gas Industry with Skilled Manpower.`,
    description: 'Your Workforce. Your Projects. Our Commitment.',
    images: [companyConfig.brand.ogImage],
  },
  alternates: {
    canonical: companyConfig.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = getOrganizationJsonLd();

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${spaceGrotesk.variable} ${manrope.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white font-sans text-petro-black antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LanguageProvider>
          <SmoothScrollProvider>
            <ScrollProgress />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
            <CursorFollower />
          </SmoothScrollProvider>
        </LanguageProvider>
        {/* New Year 2027 fireworks: 1 Jan 2027, 00:00 to 18:00 only. */}
        <script async src="/newyear-2027.js" data-tz="+04:00" data-colors="#ffd166,#ff5d73,#ff9f45,#4cc9f0,#5ee6a8" />
      </body>
    </html>
  );
}
