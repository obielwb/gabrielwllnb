import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

const origin = 'https://gabrielwllnb.dev';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  alternates: { canonical: '/' },
  title: 'Gabriel Bartmanovicz — Newsletter',
  description: 'Technical depth for junior developers in the age of AI. Fundamentals, real systems and the decisions behind them, by Gabriel Bartmanovicz.',
  icons: { icon: { url: '/assets/ink-drop.svg', type: 'image/svg+xml' } },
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
  return <html lang="en" className={`${geist.variable} ${geistMono.variable}`} data-type="software" data-radius="sharp" data-buttons="pill" data-motion="quiet">
    <body>{children}</body>
  </html>;
}
