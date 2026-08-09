import '@fontsource/bebas-neue/400.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './globals.css';
import site from '@/config/site';

export const metadata = {
  metadataBase: new URL(site.SITE_URL),
  title: {
    default: `${site.name} | ${site.trade} in ${site.baseCity}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'mobile detailing',
    'car detailing',
    'ceramic coating',
    'Myrtle Beach',
    'boat detailing',
    'RV detailing',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site.SITE_URL,
    title: `${site.name} | ${site.trade} in ${site.baseCity}`,
    description: site.description,
    siteName: site.name,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.trade} in ${site.baseCity}`,
    description: site.description,
    images: ['/og.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#0B0F14',
};

function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'AutoDetailing',
    name: site.name,
    url: site.SITE_URL,
    telephone: site.phone,
    image: `${site.SITE_URL}/og.jpg`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Myrtle Beach',
      addressRegion: 'SC',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    areaServed: site.serviceArea.map((town) => ({ '@type': 'City', name: town })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
      bestRating: '5',
    },
    review: site.reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
      reviewBody: r.text,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="font-body">
      <body>
        {children}
        <JsonLd />
      </body>
    </html>
  );
}
