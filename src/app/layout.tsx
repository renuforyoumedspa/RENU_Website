import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConditionalStickyBar from '@/components/ConditionalStickyBar';
import SiteAnalytics from '@/components/SiteAnalytics';
import './fonts/fonts.css';
import './globals.css';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, siteJsonLd, jsonLdScript } from '@/lib/seo';

// Content comes from Sanity. Pages are pre-built and served from Netlify's
// cache. When something is published in the Studio, a Sanity webhook calls
// /api/revalidate/ and the site refreshes within seconds — no redeploy.
// This hourly re-check is only a safety net in case a webhook is missed
// (it was 60s, which re-rendered pages on the server every minute they
// were visited and burned Netlify compute credits).
export const revalidate = 3600;

// metadataBase resolves every page's canonical and social-share URLs.
// Titles: pages set the specific part; the template appends the brand.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Kept under ~60 characters so Google shows it in full.
    default: 'RENU Medical Aesthetics | Med Spa in Stuart & Tequesta, FL',
    template: `%s | ${SITE_NAME}`
  },
  // ~155 characters: Google cuts longer descriptions off mid-sentence.
  description: 'Physician-led med spa in Stuart & Tequesta, FL. Dr. Valerie Barrett, MD offers Botox, fillers, Sculptra®, Ultherapy® and laser treatments near Jupiter.',
  applicationName: SITE_NAME,
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US',
    images: [{ url: DEFAULT_OG_IMAGE, width: 1672, height: 941, alt: SITE_NAME }]
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  formatDetection: { telephone: true, address: true }
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>
        {/* Business, both clinics and Dr. Barrett — powers Google's local
            knowledge panel and rich results. See src/lib/seo.ts. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(siteJsonLd())} />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content">{children}</main>
        <ConditionalStickyBar />
        <Footer />
        <SiteAnalytics />
      </body>
    </html>
  );
}
