import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import { WORK_CATEGORY_FILTERS } from '@/data/shared';

const AUTOMOTIVE_CASE_STUDIES = [
  {
    slug: 'fitness-fest-strength-endurance-showcase',
    title: 'Fitness Fest Live – Strength, Endurance & Brand Showcase',
    cardImage: '/images/casestudy/Events/Casestudy2.jpg',
    cardAlt: 'Fitness Fest Live strength, endurance and sponsor brand activation showcase',
  },
  {
    slug: 'maxx-digital-event-ecosystem-visitor-platform',
    title: 'Maxx Business Media – Digital Event Ecosystem & Visitor Platform',
    cardImage: '/images/casestudy/Events/Casestudy4.jpg',
    cardAlt: 'Maxx Business Media unified digital registration and visitor platform',
  },
  {
    slug: 'fitness-fest-conference-wellness-forum',
    title: 'Fitness Fest Conference – Wellness, Strength & Industry Forum',
    cardImage: '/images/casestudy/Conference/Casestudy1.jpg',
    cardAlt: 'Fitness Fest Conference stage and audience',
  },
  {
    slug: 'diemex-automotive-tooling-casting-pavilion',
    title: 'DIEMEX Automotive Tooling & Casting Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy4.jpg',
    cardAlt: 'DIEMEX automotive die-casting, stamping and EV component tooling pavilion',
  },
  {
    slug: 'diemex-title-sponsorship',
    title: 'DIEMEX Title & Presenting Exhibition Sponsorship',
    cardImage: '/images/casestudy/sponsorship/Casestudy1.jpg',
    cardAlt: 'DIEMEX Title and Presenting Sponsorship',
  },
  {
    slug: 'fitness-fest-challenge-competitions-activation',
    title: 'Fitness Fest Challenge – Live Competitions & Brand Activation',
    cardImage: '/images/casestudy/Events/Casestudy7.jpg',
    cardAlt: 'Fitness Fest live competitions and interactive sponsor challenges',
  },
  {
    slug: 'fitness-fest-expo',
    title: 'Fitness Fest Expo – Community & Brand Festival',
    cardImage: '/images/casestudy/Events/Casestudy1.jpg',
    cardAlt: 'Athletes competing in the Fitness Fest functional fitness arena',
  },
  {
    slug: 'diemex-industry-summit-oems-toolmakers-buyer-meet',
    title: 'DIEMEX Industry Summit – OEMs, Toolmakers & Buyer Meet',
    cardImage: '/images/casestudy/Conference/Casestudy3.jpg',
    cardAlt: 'DIEMEX Industry Summit keynote and OEM buyer-supplier forum',
  },
  {
    slug: 'indiametexpo-product-launch-technical-live-demo',
    title: 'IndiaMetExpo Product Launch & Technical Live Demo',
    cardImage: '/images/casestudy/Events/Casestudy8.jpg',
    cardAlt: 'IndiaMetExpo product unveiling, media briefing and live technical demo',
  },
];

/** Filterable automotive case studies grid section for `/our-work/automotive`. */
export default function AutomotiveCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-696e663bd202b"
      backgroundColor="#05010f"
      heading="Automotive & Mobility Event Programmes"
      description={
        <p>
          Our work across automotive tooling, EV component manufacturing and active lifestyle
          events spans B2B trade exhibitions, technical summits, product demonstrations and brand
          activations. Explore how Maxx Business Media connects industry suppliers, engineers and
          audiences across DIEMEX, IndiaMetExpo and Fitness Fest.
        </p>
      }
      initialCategory="all"
      filterSectors={['38']}
      filters={WORK_CATEGORY_FILTERS}
      initialItems={AUTOMOTIVE_CASE_STUDIES}
    />
  );
}
