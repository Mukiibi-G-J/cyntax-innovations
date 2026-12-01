import type { Metadata, Viewport } from 'next';
import { DM_Sans, Instrument_Sans, JetBrains_Mono, Playfair_Display } from 'next/font/google';
import SiteHeader from '@/components/SiteHeader';
import UtilityBar from '@/components/UtilityBar';
import BackToTop from '@/components/BackToTop';
import SiteFooter from '@/components/SiteFooter';
import JsonLd from '@/components/JsonLd';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollEffects from '@/components/motion/ScrollEffects';
import { products } from '@/lib/products';
import { sameAs, site } from '@/lib/site';
import './globals.css';

// Variable fonts: no explicit weights (a multi-weight list breaks Vercel's Turbopack font loader).
const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  // Variable font: no explicit weights. A multi-weight list breaks Vercel's Turbopack font loader.
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Cyntax Innovations | Software, Cybersecurity & ERP in Uganda',
    template: '%s | Cyntax Innovations',
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_UG',
    url: '/',
    siteName: site.name,
    title: 'Cyntax Innovations | Software, Cybersecurity & ERP in Uganda',
    description: site.tagline,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@cyntaxinnovate',
    title: 'Cyntax Innovations',
    description: site.tagline,
  },
  // Set GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION in Vercel to verify Search Console / Bing.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: '#0F2B5B',
  width: 'device-width',
  initialScale: 1,
};

const organizationLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      alternateName: site.alternateNames,
      url: site.url,
      logo: { '@type': 'ImageObject', url: `${site.url}/brand/icon-512.png`, width: 512, height: 512 },
      image: `${site.url}/brand/cyntax-social-avatar-800.png`,
      description: site.description,
      founder: { '@type': 'Person', name: 'Joseph Mukiibi', jobTitle: 'Co-Founder & CTO', url: `${site.url}/team#joseph-mukiibi` },
      slogan: 'Secure software that runs your business. Built in Uganda.',
      brand: products.map((p) => ({ '@type': 'Brand', name: p.name, url: p.website ?? `${site.url}/products/${p.slug}` })),
      ...(sameAs.length ? { sameAs } : {}),
      knowsAbout: [
        'Software development',
        'Cybersecurity',
        'Penetration testing',
        'Digital forensics',
        'Network security',
        'ERP',
        'Microsoft Dynamics 365 Business Central',
        'URA EFRIS',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kampala',
        addressCountry: 'UG',
      },
      areaServed: ['Uganda', 'Africa'],
      email: site.email,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: site.email,
        areaServed: 'UG',
        availableLanguage: ['en'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      // Google uses these for the site name shown above search results.
      name: site.name,
      alternateName: ['Cyntax', 'cyntaxinnovations.com'],
      publisher: { '@id': `${site.url}/#organization` },
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${dmSans.variable} ${playfair.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        {/* Mark JS as available before first paint so scroll-reveal never flashes content. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <UtilityBar />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppButton />
        <BackToTop />
        <ScrollEffects />
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
