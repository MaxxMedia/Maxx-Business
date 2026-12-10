import type { CompanyHistoryCard } from '@/components/blocks/CompanyHistoryBlock';
import type { CoreValueItem } from '@/components/blocks/CoreValuesBlock';
import type {
  AwardSlide,
  CommitmentBlockProps,
  HeroBannerProps,
  ProcessStepItem,
  TestimonialItem,
} from '@/lib/block-types';
import { CORE_COMPANY_AWARDS, ECOVADIS_2026_AWARD } from '@/data/shared';

export const OUR_APPROACH_HERO: HeroBannerProps = {
  id: 'block-6970c47f6701a',
  aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
  image: {
    src: '/wp-content/uploads/2026/02/image-9.png',
    alt: 'Maxx Business Media  team at an event',
    width: '1728',
    height: '901',
    srcSet: '/wp-content/uploads/2026/02/image-9.png 1728w',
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
    borderClass: 'border-rapier-gradient-light',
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
              'Maxx Business Media  is dedicated to a sustainable future for the events and exhibition industry. We have worked with isla, an independent body founded by events professionals and industry leaders to implement our own sustainability strategy. isla brings together expertise from across the entire events sector and empowers agencies with the confidence, knowledge, and resources needed to confidently and consistently deliver sustainable events.',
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
              'Maxx Business Media  is using ',
              { type: 'strong', children: ['TRACE'] },
              ', the definitive carbon measurement platform for sustainable events, powered by isla, the industry body driving events to a net zero future.',
            ],
          },
        ],
      },
    ],
  },
  {
    borderClass: 'border-rapier-gradient-light',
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
              'Maxx Business Media  is committed to helping both our event and exhibitor clients as well as our suppliers comply with the regulations and ensure that processes are effective whilst not unnecessarily complicated.',
            ],
          },
        ],
      },
      {
        type: 'buttonLink',
        href: '/our-approach/quality-standards',
        label: 'Find out more about our ISO standards ›',
        variant: 'outline-purple',
        className: 'min-w-[200px]',
      },
    ],
  },
];

export const OUR_APPROACH_AWARDS: AwardSlide[] = [
  ECOVADIS_2026_AWARD,
  ...CORE_COMPANY_AWARDS,
];

export const OUR_APPROACH_TESTIMONIALS: TestimonialItem[] = [
  {
    photoSrc: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
    photoAlt: 'Exhibition stands at Cisco World of Solutions',
    quote:
      'The strength of the Maxx Business Media  team not only lies in their creativity but also on the work ethic and professionalism. I strongly recommend them to anyone who is looking to take their event to the next level.',
    clientName: 'Marketing Manager',
    clientCompany: 'Cisco Live World of Solutions\u200b',
  },
  {
    photoSrc: '/wp-content/uploads/2026/03/PRI-in-Person-3.jpg',
    photoAlt: 'PRI in Person',
    quote:
      'You really get a sense of being in safe hands when working with Maxx Business Media  and I would not hesitate in recommending them to any event planner.',
    clientName: 'Event Director',
    clientTitle: 'Principles for Responsible Investment',
  },
  {
    photoSrc: '/wp-content/uploads/2026/03/Motability-2.jpg',
    photoAlt: 'Motability Scheme Live',
    quote:
      'Working with Maxx Business Media  has elevated our programme through organised, engaging events, professional attention to detail, and proactive partnership that creates meaningful, accessible experiences.',
    clientName: 'Events and Marketing Manager',
    clientTitle: 'Motability Operations',
  },
];
