import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import ContactPageView from '@/components/contact/ContactPageView';

export const metadata: Metadata = {
  title: 'Contact Us | Maxx Business Media',
  description:
    'Get in touch with Maxx Business Media in Bengaluru to discuss DIEMEX, IndiaMetExpo, Fitness Fest, sponsorships, conferences, and B2B media partnerships.',
  openGraph: {
    title: 'Contact Us | Maxx Business Media',
    description:
      'Get in touch with Maxx Business Media in Bengaluru to discuss DIEMEX, IndiaMetExpo, Fitness Fest, sponsorships, conferences, and B2B media partnerships.',
    url: '/contact',
  },
  twitter: {
    title: 'Contact Us | Maxx Business Media',
    description:
      'Connect with Maxx Business Media to discuss exhibitions, conferences, sponsorships, and industrial media partnerships.',
  },
};

export default function ContactPage() {
  return (
    <main>
      <HeroBanner
        id="contact-hero"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/images/team/teamwork.jpeg',
          alt: 'Maxx Business Media team',
          width: '2048',
          height: '745',
          sizes: '100vw',
        }}
        overlayOpacity={0.68}
        wideCol
        heading={{ level: 1, text: 'Contact Us' }}
        description="Looking to exhibit, sponsor, or partner with us? Connect with our team to discuss your next exhibition, conference, or live experience."
      />
      <ContactPageView />
    </main>
  );
}
