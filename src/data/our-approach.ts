import type { CompanyHistoryCard } from '@/components/blocks/CompanyHistoryBlock';
import type { CoreValueItem } from '@/components/blocks/CoreValuesBlock';
import type {
  AwardSlide,
  CommitmentBlockProps,
  HeroBannerProps,
  ProcessStepItem,
  TestimonialItem,
} from '@/lib/block-types';
import { CORE_COMPANY_AWARDS, FLAGSHIP_EXHIBITION_MILESTONE } from '@/data/shared';

export const OUR_APPROACH_HERO: HeroBannerProps = {
  id: 'block-6970c47f6701a',
  aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
  image: {
    src: '/images/headder/Ourapproach.jpg',
    alt: 'Maxx Business Media team at an industry exhibition',
    width: '1728',
    height: '901',
    srcSet: '/images/headder/Ourapproach.jpg 1728w',
    sizes: '100vw',
  },
  overlayOpacity: 0.7,
  wideCol: true,
  heading: { level: 2, text: 'Measurable results guaranteed' },
  cta: { label: 'Explore our work', href: '/our-work' },
};

export const OUR_APPROACH_COMMITMENTS: CommitmentBlockProps['commitments'] = [
  {
    iconSrc: '/wp-content/uploads/2026/03/Do-the-Right-Thing-Thumb.png',
    iconAlt: 'Do-the-Right-Thing Thumb',
    content: [{ type: 'p', children: ['Ensure you do the right thing'] }],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Honest-Trusted-Authentic.png',
    iconAlt: 'Honest-Trusted-Authentic',
    content: [{ type: 'p', children: ['Honest, trusted and authentic'] }],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Agile-Aligned-skills-1.png',
    iconAlt: 'Agile icon',
    content: [{ type: 'p', children: ['Agile, aligned skills'] }],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Measurable-Results.png',
    iconAlt: 'Measurable Results icon',
    content: [
      {
        type: 'p',
        children: [
          {
            type: 'span',
            color: '#f2c418',
            children: ['Measurable results guaranteed'],
          },
        ],
      },
    ],
  },
];

export const OUR_APPROACH_PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '1.',
    title: 'Discovery',
    iconSrc: '/wp-content/uploads/2026/03/Discover_HD.png',
    iconAlt: 'Discover icon',
    bullets: [
      'Aims',
      'Objectives',
      'Sustainability goals',
      'Strategy',
      'Pleasure and pain points',
      'What is the problem we are solving?',
    ],
  },
  {
    number: '2.',
    title: 'Analysis',
    iconSrc: '/wp-content/uploads/2026/03/Analytics_HD.png',
    iconAlt: 'Analytics icon',
    bullets: [
      'Measurable results',
      'Audience personas',
      'Skills required',
      'Success factors',
      'Sustainability targets',
      'Insights',
    ],
  },
  {
    number: '3.',
    title: 'Ideation',
    iconSrc: '/wp-content/uploads/2026/03/Ideation_HD.png',
    iconAlt: 'Ideation icon',
    bullets: [
      'Framestorming',
      'Brainstorming',
      'Journey mapping',
      'Sustainability review',
      'Concept development',
      'Prototyping and testing',
    ],
  },
  {
    number: '4.',
    title: 'Delivery',
    iconSrc: '/wp-content/uploads/2026/03/Delivery_HD.png',
    iconAlt: 'Delivery icon',
    bullets: [
      'Quality assurance',
      'Project Management',
      'Supplier management',
      'Compliance management',
      'Financial control',
      'Sustainability data',
    ],
  },
  {
    number: '5.',
    title: 'Review',
    iconSrc: '/wp-content/uploads/2026/03/Review_HD.png',
    iconAlt: 'Review icon',
    bullets: [
      'Qualitative research',
      'Social listening',
      'Impact and measurement',
      'Competitor analysis',
      'Sustainability measurement',
    ],
  },
  {
    number: '6.',
    title: 'Learnings',
    iconSrc: '/wp-content/uploads/2026/03/Learnings_HD.png',
    iconAlt: 'Learnings icon',
    bullets: ['Debrief reporting', 'Spend analysis', 'Sustainability report', 'KPIs'],
  },
  {
    number: '',
    title: '',
    iconSrc: '',
    iconAlt: '',
    bullets: [],
  },
];

export const OUR_APPROACH_CORE_VALUES: CoreValueItem[] = [
  {
    iconSrc: '/wp-content/uploads/2026/03/Inquisitive-by-nature.png',
    iconAlt: 'Inquisitive icon',
    title: 'Inquisitive by nature',
    description: [{ type: 'p', children: ['We ask the right questions before proposing solutions.'] }],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Clear-Accountability.png',
    iconAlt: 'Accountability icon',
    title: 'Clear accountability',
    description: [
      { type: 'p', children: ['Transparent teams and defined ownership at every stage.'] },
    ],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Built-In-Quality.png',
    iconAlt: 'Quality icon',
    title: 'Built-in quality',
    description: [
      { type: 'p', children: ['Senior oversight and proven processes as standard.'] },
    ],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Delivery-As-A-Given.png',
    iconAlt: 'Award icon',
    title: 'Delivery as a given',
    description: [
      { type: 'p', children: ['Logistics and execution are expected – not a differentiator.'] },
    ],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Respectful-Partnership.png',
    iconAlt: 'Partnership icon',
    title: 'Respectful partnership',
    description: [{ type: 'p', children: ['Honest, professional and committed collaboration.'] }],
  },
];

export const OUR_APPROACH_STANDARDS_SECTIONS: CompanyHistoryCard[] = [
  {
    isGradientBorder: true,
    bgSecondary: true,
    flexWithBtn: true,
    content: [
      { type: 'heading', level: 3, children: ['Sustainability'] },
      {
        type: 'p',
        children: [
          {
            type: 'span',
            color: '#cdcccf',
            children: [
              'At Maxx Business Media, we are committed to making the events and exhibition industry more sustainable. Through responsible planning, efficient resource use and waste reduction, we strive to minimise our environmental impact.',
            ],
          },
        ],
      },
      {
        type: 'p',
        children: [
          {
            type: 'span',
            color: '#cdcccf',
            children: [
              'We believe business growth and environmental responsibility go hand in hand. Our goal is to create impactful events while contributing to a greener, more sustainable future.',
            ],
          },
        ],
      },
    ],
  },
  {
    isGradientBorder: true,
    bgSecondary: true,
    flexWithBtn: true,
    content: [
      { type: 'heading', level: 3, align: 'left', children: ['Quality standards'] },
      {
        type: 'p',
        align: 'left',
        children: [
          {
            type: 'span',
            color: '#cdcccf',
            children: [
              'Maxx Business Media is committed to helping both our event and exhibitor clients as well as our suppliers comply with industry regulations and ensure that processes are effective whilst remaining practical and clear.',
            ],
          },
        ],
      },
    ],
  },
];

export const OUR_APPROACH_AWARDS: AwardSlide[] = [
  FLAGSHIP_EXHIBITION_MILESTONE,
  ...CORE_COMPANY_AWARDS,
];

export const OUR_APPROACH_TESTIMONIALS: TestimonialItem[] = [
  {
    photoSrc: '/wp-content/uploads/2026/our-work/Outside1.webp',
    photoAlt: 'DIEMEX international die and mould exhibition stands',
    quote:
      'The strength of the Maxx Business Media team lies in their industry insight, work ethic and professionalism. Exhibiting at DIEMEX consistently connects us with serious toolmakers and OEM decision-makers.',
    clientName: 'Head of Sales & Tooling',
    clientCompany: 'DIEMEX Exhibitor Partner',
  },
  {
    photoSrc: '/wp-content/uploads/2026/our-work/Outside4.webp',
    photoAlt: 'Fitness Fest Expo live event showcase',
    quote:
      'You truly feel in capable hands when working with Maxx Business Media. From sponsorship activation to audience engagement, Fitness Fest delivered high-energy brand visibility and measurable enquiries.',
    clientName: 'Brand & Partnerships Lead',
    clientTitle: 'Fitness Fest Expo Sponsor',
  },
  {
    photoSrc: '/wp-content/uploads/2026/our-work/Outside5.webp',
    photoAlt: 'IndiaMetExpo precision metrology exhibition',
    quote:
      'Partnering with Maxx Business Media at IndiaMetExpo elevated our precision metrology showcase through organised technical forums, targeted buyer footfall, and proactive on-ground support.',
    clientName: 'Director of Metrology Solutions',
    clientTitle: 'IndiaMetExpo Exhibitor',
  },
];
