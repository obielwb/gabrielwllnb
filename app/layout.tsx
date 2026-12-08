import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/site';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

const share = { url: '/assets/share.jpg', width: 1200, height: 630, alt: 'Technical depth for developers just starting out. A newsletter by Gabriel Bartmanovicz.' };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: '/' },
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author, url: site.url }],
  creator: site.author,
  publisher: site.author,
  category: 'technology',
  keywords: ['newsletter', 'junior developers', 'software engineering', 'programming fundamentals', 'system design', 'AI', 'learning to code', 'Gabriel Bartmanovicz'],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  icons: { icon: { url: '/assets/ink-drop.svg', type: 'image/svg+xml' }, apple: { url: '/assets/apple-touch-icon.png', sizes: '180x180' } },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    locale: 'en_US',
    title: site.headline,
    description: site.short,
    images: [share],
  },
  twitter: { card: 'summary_large_image', title: site.headline, description: site.short, images: [share] },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#fbfbfa' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${geist.variable} ${geistMono.variable}`} data-type="software" data-radius="sharp" data-buttons="pill" data-motion="quiet">
    <body>{children}</body>
  </html>;
}
