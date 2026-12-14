import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SiteRuntime from '@/components/SiteRuntime';
import 'swiper/css/bundle';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://maxx-business.vercel.app';

export const viewport: Viewport = {
  themeColor: '#05010f',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Maxx Business Media  | Creating Powerful Business Connections',
  description:
    'Maxx Business Media  Creating Powerful Business Connections by connecting industries and brands. We deliver events, exhibitions, virtual events and more.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { url: '/apple-touch-icon-152x152.png', sizes: '152x152', type: 'image/png' },
      { url: '/apple-touch-icon-120x120.png', sizes: '120x120', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    title: 'Maxx Business Media | Creating Powerful Business Connections',
    description:
      'Maxx Business Media creates powerful human experiences by connecting people and brands. We deliver events, exhibitions, virtual events and more.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Maxx Business Media',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maxx Business Media | Creating Powerful Business Connections',
    description:
      'Maxx Business Media creates powerful human experiences by connecting people and brands.',
    images: ['/og-image.png'],
  },
  other: {
    'msapplication-TileColor': '#05010f',
    'msapplication-config': '/browserconfig.xml',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-gb">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="wp-theme-rapier-theme">
        <div id="body-container" className="bg-rapier-primary">
          <SiteHeader />
          <div id="smooth-wrapper">
            <div id="smooth-content">
              {children}
              <SiteFooter />
            </div>
          </div>
          <SiteRuntime />
        </div>
        <Script
          src="https://js.hsforms.net/forms/embed/developer/19610804.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
