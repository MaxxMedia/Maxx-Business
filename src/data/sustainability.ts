import type { CommitmentBlockProps, HeroBannerProps } from '@/lib/block-types';

export const SUSTAINABILITY_HERO: HeroBannerProps = {
  id: 'block-698358d4dbdb1',
  aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
  image: {
    src: '/wp-content/uploads/2026/02/image-10.png',
    alt: 'A green forest scene',
    width: '844',
    height: '606',
    srcSet: '/wp-content/uploads/2026/02/image-10.png 844w',
    sizes: '100vw',
  },
  wideCol: true,
  heading: { level: 2, text: 'Our Commitment' },
  cta: { label: 'Explore our work', href: '/our-work' },
};

export const SUSTAINABILITY_COMMITMENTS: CommitmentBlockProps['commitments'] = [
  {
    iconSrc: '/wp-content/uploads/2026/03/Process.png',
    iconAlt: 'Process icon',
    content: [
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Process'] }],
      },
      {
        type: 'p',
        children: [
          'Embed sustainability into Maxx Business Media ’s business operations and processes',
        ],
      },
    ],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Engagement.png',
    iconAlt: 'Engagement icon',
    content: [
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Engagement'] }],
      },
      {
        type: 'p',
        children: [
          'Maxx Business Media  will prioritise true engagement – two-way conversations, education and collaboration with the Maxx Business Media  ecosystem',
        ],
      },
    ],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Suppliers.png',
    iconAlt: 'Supplier icon',
    content: [
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Suppliers'] }],
      },
      {
        type: 'p',
        children: [
          'Diversify our supply chain to include those suppliers meeting the criteria for quality, value, and services, while prioritising sustainability, diversity, and ethical sourcing',
        ],
      },
    ],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Circular-economy.png',
    iconAlt: 'Circular economy icon',
    content: [
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Circular Economy'] }],
      },
      {
        type: 'p',
        children: [
          'Integrate Circular Economy thinking from the design phase all the way through to waste disposal',
        ],
      },
    ],
  },
  {
    iconSrc: '/wp-content/uploads/2026/03/Reporting.png',
    iconAlt: 'Reporting icon',
    content: [
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Reporting'] }],
      },
      {
        type: 'p',
        children: [
          'Embed measurement and reporting into projects and company operations, with measurable results guaranteed',
        ],
      },
    ],
  },
];

export const SUSTAINABILITY_GLOBAL_CAPABILITIES: string[] = [
  'Exhibition build',
  'Audio Visual (AV)',
  'Hospitality staff',
  'Graphic production',
  'Event technology',
  'Event services – furniture hire, floral, catering, etc.',
  'Transportation and freighting',
  'Destination Management Companies',
  'Storage',
];
