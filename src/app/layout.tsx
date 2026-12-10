import type { Metadata } from 'next';
import Script from 'next/script';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SiteRuntime from '@/components/SiteRuntime';
import 'swiper/css/bundle';
import './globals.css';

export const metadata: Metadata = {
  title: 'Maxx Business Media  | Creating Powerful Business Connections',
  description:
    'Maxx Business Media  Creating Powerful Business Connections by connecting industries and brands. We deliver events, exhibitions, virtual events and more.',
  icons: {
    icon: [
      { url: '/wp-content/uploads/2026/02/cropped-Maxx Business Media -favicon-150x150.jpg', sizes: '32x32' },
      { url: '/wp-content/uploads/2026/02/cropped-Maxx Business Media -favicon-300x300.jpg', sizes: '192x192' },
    ],
    apple: '/wp-content/uploads/2026/02/cropped-Maxx Business Media -favicon-300x300.jpg',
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
