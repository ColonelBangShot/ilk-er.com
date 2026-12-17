import { Fraunces, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['300', '400', '500'],
});

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const SITE_URL = 'https://www.ilk-er.com';
const TITLE = 'İlker Dege (Ilker Dege) | Sales Manager, Siam Elegance & TUI BLUE Maviss';
const DESCRIPTION =
  'İlker Dege is Sales Manager for Siam Elegance Hotels & Spa and TUI BLUE Maviss in Antalya, Turkey, with 20+ years in luxury and resort hospitality, including front office management at Radisson Blu and Crowne Plaza.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'İlker Dege',
    locale: 'en_US',
    type: 'profile',
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'İlker Dege',
  alternateName: 'Ilker Dege',
  url: SITE_URL,
  email: 'mailto:ilker@ilk-er.com',
  jobTitle: 'Sales Manager',
  worksFor: [
    { '@type': 'Hotel', name: 'Siam Elegance Hotels & Spa', url: 'https://www.siamelegancehotels.com' },
    { '@type': 'Hotel', name: 'TUI BLUE Maviss' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Antalya', addressCountry: 'TR' },
  knowsLanguage: ['tr', 'en', 'de', 'ru'],
  knowsAbout: ['Hotel front office management', 'Hotel sales', 'Revenue management', 'Opera PMS', 'Elektraweb'],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
