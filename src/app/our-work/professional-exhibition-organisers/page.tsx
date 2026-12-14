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
  title: 'UK based Professional Exhibition Organisers',
  description:
    'Professional Exhibition Management with a wealth of experience in managing corporate exhibitions with innovative design, seamless delivery and global expertise across major events.',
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
