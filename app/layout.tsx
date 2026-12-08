import type { Metadata, Viewport } from 'next';
import './globals.css';

const origin = 'https://gabrielwllnb.dev';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  alternates: { canonical: '/' },
  title: 'Gabriel Bartmanovicz — Newsletter',
  description: 'Technical depth for junior developers in the age of AI. Fundamentals, real systems and the decisions behind them, by Gabriel Bartmanovicz.',
  icons: { icon: '/assets/favicon.svg' },
  openGraph: {
    title: 'Technical depth for developers just starting out',
    description: 'A newsletter for junior developers in the age of AI, by Gabriel Bartmanovicz.',
    url: origin,
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/assets/share.jpg', width: 1440, height: 900 }],
  },
  twitter: { card: 'summary_large_image' },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#e10600' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-type="software" data-radius="sharp" data-buttons="pill" data-motion="quiet">
    <body>{children}</body>
  </html>;
}
