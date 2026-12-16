import type { CompanyHistoryCard } from '@/components/blocks/CompanyHistoryBlock';
import type { WorkHereCardItem } from '@/components/blocks/WorkHereBlock';
import type { HeroBannerProps, ServiceGridItem } from '@/lib/block-types';

export const WORK_WITH_US_HERO: HeroBannerProps = {
  id: 'block-6980d106d2c83',
  aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
  image: {
    src: '/images/team/teamwork.jpeg',
    alt: 'Maxx Business Media team members',
    width: '2048',
    height: '745',
    srcSet: '/images/team/teamwork.jpeg 2048w',
    sizes: '100vw',
  },
  overlayOpacity: 0.5,
  wideCol: true,
  heading: { level: 2, text: 'Working at Maxx Business Media' },
  cta: { label: 'View our current vacancies', href: '#vacancies' },
};

export const VACANCY_FILTER_OPTIONS: { value: string; label: string }[] = [
  { value: '', label: 'All employment types' },
  { value: 'FULL_TIME', label: 'Full-time' },
  { value: 'PART_TIME', label: 'Part-time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'FREELANCE', label: 'Freelance' },
  { value: 'INTERNSHIP', label: 'Internship' },
];

export const WORK_WITH_US_TALENT_SECTIONS: CompanyHistoryCard[] = [
  {
    borderClass: 'border-maxx-sepia',
    bgSecondary: true,
    flexWithBtn: true,
    content: [
      {
        type: 'heading',
        level: 4,
        align: 'left',
        children: [{ type: 'span', color: '#f2c418', children: ['Future talent'] }],
      },
      {
        type: 'p',
        children: [
          'If there are no roles above that are quite right for you, explore our careers portal or share your profile with us and we’ll be in touch when a suitable opportunity opens.',
        ],
      },
      {
        type: 'buttonLink',
        href: '/careers',
        label: 'Give us your details',
        variant: 'outline-gold',
        className: 'min-w-[200px]',
      },
    ],
  },
  {
    borderClass: 'border-maxx-sepia',
    bgSecondary: true,
    flexWithBtn: true,
    content: [
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Are you a freelancer?'] }],
      },
      {
        type: 'p',
        children: [
          'We’d love to work with you! Reach out to our team with your portfolio and expertise and we’ll connect when the right exhibition or event project comes along.',
        ],
      },
      {
        type: 'buttonLink',
        href: '/contact#footer-contact',
        label: 'Join Our Freelance Network',
        variant: 'outline-gold',
        className: 'min-w-[200px]',
      },
    ],
  },
];

export const WORK_WITH_US_TEAM_CARDS: WorkHereCardItem[] = [
  {
    slideDirection: 'left',
    photoSrc: '/images/team/teamwork.jpeg',
    photoAlt: 'Mullai Santhya, Graphic Designer at Maxx Business Media',
    quote: [
      {
        type: 'p',
        children: [
          '“I enjoy bringing ideas to life through creative communication, engaging content and meaningful industry connections. Every project is an opportunity to inform, inspire and create value.”',
        ],
      },
    ],
    name: 'Mullai Santhya',
    role: 'Graphic Designer',
  },
  {
    slideDirection: 'left',
    photoSrc: '/images/team/team-2.jpeg',
    photoAlt: 'Sathish Andra, Senior Sales Manager at Maxx Business Media',
    quote: [
      {
        type: 'p',
        children: [
          '“I believe in building strong business relationships through trust, clear communication and a customer-focused approach. Every connection is an opportunity to create value and grow together.”',
        ],
      },
    ],
    name: 'Sathish Andra',
    role: 'Senior Sales Manager',
  },
  {
    slideDirection: 'right',
    photoSrc: '/images/team/team3.jpeg',
    photoAlt: 'Abhishek P, Sales Manager at Maxx Business Media',
    quote: [
      {
        type: 'p',
        children: [
          '“My first year at Maxx Business Media has been a valuable learning experience. I enjoy connecting with clients, building relationships and contributing to the growth of our exhibitions and business opportunities.”',
        ],
      },
    ],
    name: 'Abhishek P',
    role: 'Sales Manager',
  },
  {
    slideDirection: 'right',
    photoSrc: '/images/who-we-are/ourpromise.png',
    photoAlt: 'Ashwini Arumugam, Digital Marketing Specialist at Maxx Business Media',
    quote: [
      {
        type: 'p',
        children: [
          '“At Maxx Business Media, I enjoy creating digital campaigns that connect businesses with the right audiences, strengthen brand visibility and promote our exhibitions and industry platforms.”',
        ],
      },
    ],
    name: 'Ashwini Arumugam',
    role: 'Digital Marketing Specialist',
  },
];

export const WORK_WITH_US_VALUES: ServiceGridItem[] = [
  {
    content: [
      {
        type: 'p',
        children: [
          {
            type: 'img',
            src: '/wp-content/uploads/2026/03/DoTheRightThing.png',
            alt: '',
            width: '120',
            height: '120',
            className: 'h-auto max-w-full',
          },
        ],
      },
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Do the right thing'] }],
      },
      {
        type: 'p',
        children: [
          'We do what we say we are going to do and what is expected of us in our roles. We know in our hearts the right thing to do, whatever the situation, and we do it without being asked.',
        ],
      },
    ],
  },
  {
    content: [
      {
        type: 'p',
        children: [
          {
            type: 'img',
            src: '/wp-content/uploads/2026/03/OpenMinded.png',
            alt: '',
            width: '120',
            height: '120',
            className: 'h-auto max-w-full',
          },
        ],
      },
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Open minded'] }],
      },
      {
        type: 'p',
        children: ['We welcome each other’s ideas and embrace change.'],
      },
    ],
  },
  {
    content: [
      {
        type: 'p',
        children: [
          {
            type: 'img',
            src: '/wp-content/uploads/2026/03/TeamPlayer.png',
            alt: '',
            width: '120',
            height: '120',
            className: 'h-auto max-w-full',
          },
        ],
      },
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Team player'] }],
      },
      {
        type: 'p',
        children: [
          'We help each other and have each other’s backs. We act as a team and do not leave anyone behind.',
        ],
      },
      { type: 'p', children: ['\u00A0'] },
    ],
  },
  {
    content: [
      {
        type: 'p',
        children: [
          {
            type: 'img',
            src: '/wp-content/uploads/2026/03/HumblyConfident.png',
            alt: '',
            width: '120',
            height: '120',
            className: 'h-auto max-w-full',
          },
        ],
      },
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Humbly confident'] }],
      },
      {
        type: 'p',
        children: [
          'We act for the greater good of the company, so everything we say and do is for that purpose and no other. We are no-nonsense, straight talking, no fuss, no ego.',
        ],
      },
    ],
  },
  {
    content: [
      {
        type: 'p',
        children: [
          {
            type: 'img',
            src: '/wp-content/uploads/2026/03/Positive.png',
            alt: '',
            width: '120',
            height: '120',
            className: 'h-auto max-w-full',
          },
        ],
      },
      {
        type: 'heading',
        level: 4,
        children: [{ type: 'span', color: '#f2c418', children: ['Positive'] }],
      },
      {
        type: 'p',
        children: [
          'We approach our days with ‘can do’ attitudes and do our utmost to bring our best self to work every day.',
        ],
      },
    ],
  },
  {
    content: [
      { type: 'p', children: ['\u00A0'] },
      {
        type: 'heading',
        level: 3,
        align: 'center',
        children: [{ type: 'span', color: '#f2c418', children: ['Like what you see?'] }],
      },
      {
        type: 'p',
        align: 'center',
        children: [
          'If this sounds like a culture you’d enjoy being part of, explore our current opportunities and see where you might fit.',
        ],
      },
      {
        type: 'buttonLink',
        href: '#vacancies',
        label: 'Current vacancies',
        variant: 'gradient',
      },
    ],
  },
];
