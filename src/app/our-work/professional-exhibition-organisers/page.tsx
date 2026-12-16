import type { Metadata } from 'next';
import {
  ExhibitionsCapabilitiesSection,
  ExhibitionsCaseStudiesSection,
  ExhibitionsFaqSection,
  ExhibitionsHeroSection,
  ExhibitionsHighlightsSection,
  ExhibitionsIntroSection,
  ExhibitionsLogoCarouselSection,
  ExhibitionsRelatedProjectsSection,
  ExhibitionsWhyChooseSection,
} from '@/components/our-work/professional-exhibition-organisers';

export const metadata: Metadata = {
  title: 'Professional Exhibition Organisers | Maxx Business Media',
  description:
    'Specialised B2B trade exhibitions and industrial shows in India including DIEMEX and IndiaMetExpo, connecting manufacturers, technology providers, and buyers.',
  openGraph: {
    title: 'Professional Exhibition Organisers | Maxx Business Media',
    description:
      'Specialised B2B trade exhibitions and industrial shows in India including DIEMEX and IndiaMetExpo.',
    url: '/our-work/professional-exhibition-organisers',
    images: [{ url: '/images/headder/Exhibition.jpg', alt: 'Maxx Business Media Exhibitions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Exhibition Organisers | Maxx Business Media',
    description:
      'B2B exhibitions and trade shows including DIEMEX and IndiaMetExpo organised by Maxx Business Media.',
    images: ['/images/headder/Exhibition.jpg'],
  },
};

export default function OurWorkProfessionalExhibitionOrganisersPage() {
  return (
    <main>
      <ExhibitionsHeroSection />
      <ExhibitionsIntroSection />
      <ExhibitionsCapabilitiesSection />
      <ExhibitionsCaseStudiesSection />
      <ExhibitionsWhyChooseSection />
      <ExhibitionsHighlightsSection />
      <ExhibitionsFaqSection />
      <ExhibitionsRelatedProjectsSection />
      <ExhibitionsLogoCarouselSection />
    </main>
  );
}
