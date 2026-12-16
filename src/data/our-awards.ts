import type { TimelineYearBracket } from '@/components/blocks/AwardsTimelineBlock';
import type { HeroBannerProps } from '@/lib/block-types';

export const OUR_AWARDS_HERO: HeroBannerProps = {
  id: 'block-697a5095a2a9b',
  aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
  image: {
    src: '/images/headder/Ourapproach.jpg',
    alt: 'Maxx Business Media exhibitions and industry milestones',
    width: '1728',
    height: '901',
    srcSet: '/images/headder/Ourapproach.jpg 1728w',
    sizes: '100vw',
  },
  overlayOpacity: 0.6,
  wideCol: true,
  description:
    'Celebrating our flagship trade exhibitions, technical conferences, and B2B industrial media milestones across DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
};

export const OUR_AWARDS_LEFT_IMAGES: { src: string; alt: string }[] = [
  {
    src: '/images/casestudy/Exhibition/Casestudy1.jpg',
    alt: 'DIEMEX international die and mould exhibition showcase',
  },
  {
    src: '/images/casestudy/Conference/Casestudy1.jpg',
    alt: 'IndiaMetExpo precision metrology conference and summit',
  },
  {
    src: '/images/casestudy/sponsorship/Casestudy1.jpg',
    alt: 'Maxx Business Media sponsorship and partner pavilion',
  },
];

export const OUR_AWARDS_RIGHT_IMAGES: { src: string; alt: string }[] = [
  {
    src: '/images/casestudy/Events/Casestudy1.jpg',
    alt: 'Fitness Fest Expo live showcase and community engagement',
  },
  {
    src: '/images/casestudy/Exhibition/Casestudy4.jpg',
    alt: 'Tooling and precision engineering exhibitors at DIEMEX',
  },
];

export const OUR_AWARDS_BRACKETS: TimelineYearBracket[] = [
  {
    year: '2027',
    color: '#ce2fcb',
    side: 'right',
    hasYearConnection: true,
    cards: [
      {
        tierVariant: 'gold',
        tierLabel: 'FLAGSHIP',
        hasBadgeIcon: true,
        title: 'DIEMEX 2027',
        subtitle: 'International Die & Mould Exhibition',
        description: 'March 24–26, 2027 • Auto Cluster Exhibition Centre, Chinchwad, Pune',
      },
      {
        tierVariant: 'platinum',
        tierLabel: 'UPCOMING',
        hasBadgeIcon: true,
        title: 'IndiaMetExpo 2027',
        subtitle: 'International Precision Metrology & Testing Expo',
        description: 'May 13–15, 2027 • Auto Cluster Exhibition Centre, Pune',
      },
    ],
  },
  {
    year: '2026',
    color: '#c6d22d',
    side: 'left',
    hasYearConnection: true,
    cards: [
      {
        specialBadgeVariant: 'winner',
        specialBadgeText: 'MILESTONE',
        title: 'ToolingTrends.com & MetrologyUpdate.com',
        subtitle: 'Expanded B2B Digital Media & Editorial Network',
        description: 'Daily industry news, technical features, and exhibitor spotlights',
      },
      {
        tierVariant: 'gold',
        tierLabel: 'EXCELLENCE',
        hasBadgeIcon: true,
        title: 'Fitness Fest Expo',
        subtitle: 'Live Arenas, Functional Training & Brand Activations',
        description: 'Connecting fitness brands, athletes, and wellness communities',
      },
    ],
  },
  {
    year: '2025',
    color: '#f2c418',
    side: 'right',
    hasYearConnection: true,
    cards: [
      {
        specialLabelText: '36+ Exhibitor Partners',
        specialLabelColor: '#f2c418',
        title: 'DIEMEX Manufacturing Ecosystem',
        subtitle: 'Tool Steels, Hot Runners, CNC, EDM & CAD/CAM Leaders',
      },
      {
        tierVariant: 'silver',
        tierLabel: 'PUBLISHING',
        hasBadgeIcon: true,
        title: 'Maxx Industrial Magazines',
        subtitle: 'Print & Digital Trade Editions and Show Dailies',
        description: 'Targeted reach across OEMs, tier-1 suppliers, and toolrooms',
      },
    ],
  },
  {
    year: '2024',
    color: '#e28430',
    side: 'left',
    hasYearConnection: true,
    cards: [
      {
        tierVariant: 'platinum',
        tierLabel: 'FORUM',
        hasBadgeIcon: true,
        title: 'IndiaMet Technical Conferences',
        subtitle: 'CMM, 3D Laser Scanning & Calibration Leadership Summits',
        description: 'Bringing together metrology engineers and quality decision-makers',
      },
      {
        tierVariant: 'bronze',
        tierLabel: 'GROWTH',
        hasBadgeIcon: true,
        title: 'Multi-City Industrial Footprint',
        subtitle: 'Pune, Bengaluru & Chennai Exhibition Corridors',
        description: 'Serving India’s fastest-growing automotive, aerospace, and medical tooling hubs',
      },
    ],
  },
  {
    year: '2023',
    color: '#a97cca',
    side: 'right',
    hasEndMarker: true,
    cards: [
      {
        specialBadgeVariant: 'winner',
        specialBadgeText: 'FOUNDATION',
        title: 'Integrated B2B Exhibition & Media Platform',
        subtitle: 'Uniting Live Trade Shows, Summits, Sponsorships & Industrial Publishing',
        description: 'Built from Bengaluru to connect global technology providers with Indian industry',
      },
    ],
  },
];
