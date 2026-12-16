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
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'B2B Trade Exhibitions (DIEMEX & IndiaMetExpo) | Maxx Business Media',
  description:
    'Specialised B2B trade exhibitions and industrial shows in India including DIEMEX and IndiaMetExpo, connecting manufacturers, technology providers, and buyers.',
  path: '/our-work/professional-exhibition-organisers',
  image: '/images/headder/Exhibition.jpg',
  imageAlt: 'Maxx Business Media Exhibitions',
});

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
