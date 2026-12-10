import type { DisplayTextProps } from '@/components/blocks/DisplayText';
import type { FaqAccordionBlockProps, FaqItem } from '@/components/blocks/FaqAccordionBlock';
import type { LogoCarouselBlockProps } from '@/components/blocks/LogoCarouselBlock';
import type { ProjectGridBlockProps } from '@/components/blocks/ProjectGridBlock';
import type { StackedCardPanel, StackedCardsBlockProps } from '@/components/blocks/StackedCardsBlock';
import type { WorkGridBlockProps } from '@/components/blocks/WorkGridBlock';
import type { ButtonBlockProps } from '@/components/blocks/ButtonBlock';
import type {
  HeroBannerProps,
  InlineNode,
  RichNode,
  SingleColumnBlockProps,
  ThreeColumnsBlockProps,
  TwoColumnContentMediaProps,
  TwoColumnsBlockProps,
} from '@/lib/block-types';
import { GLOBAL_EXHIBITOR_LOGOS } from '@/data/shared';
import { pickWorkFilters } from '@/data/our-work';

export type WorkServiceSlug =
  | 'events'
  | 'conferences'
  | 'integrated-live-experiences'
  | 'professional-exhibition-organisers'
  | 'sponsorship-activation';

export interface WorkServicePageData {
  hero: HeroBannerProps;
  displayText: DisplayTextProps;
  introColumns: TwoColumnsBlockProps;
  stackedCards: StackedCardsBlockProps;
  workGrid: WorkGridBlockProps;
  whyChooseHeading: SingleColumnBlockProps;
  whyChooseColumns: ThreeColumnsBlockProps;
  whyChooseCta: ButtonBlockProps;
  highlights: TwoColumnContentMediaProps;
  faq: FaqAccordionBlockProps;
  relatedProjects: ProjectGridBlockProps;
  logoCarousel: LogoCarouselBlockProps;
}

function buildIntroColumns(
  leftHeading: string,
  rightContent: RichNode[],
): TwoColumnsBlockProps {
  return {
    id: 'block-696a6f1c11e3e',
    backgroundColor: '#05010f',
    leftContent: [
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'span', color: '#ffffff', children: [leftHeading] }],
      },
    ],
    rightContent,
  };
}

function buildWhyChooseHeading(heading: string): SingleColumnBlockProps {
  return {
    id: 'block-6989aee90018d',
    backgroundColor: '#1e1a27',
    content: [
      {
        type: 'heading',
        level: 2,
        align: 'center',
        children: [{ type: 'span', color: '#ffffff', children: [heading] }],
      },
    ],
  };
}

function buildWhyChooseColumns(
  pillars: [
    { title: string; body: string },
    { title: string; body: string },
    { title: string; body: string },
  ],
): ThreeColumnsBlockProps {
  return {
    id: 'block-6967cd52f073c',
    backgroundColor: '#1e1a27',
    columns: pillars.map((pillar) => [
      {
        type: 'heading',
        level: 4,
        align: 'center',
        children: [{ type: 'span', color: '#f2c418', children: [pillar.title] }],
      },
      {
        type: 'p',
        align: 'center',
        children: [pillar.body],
      },
    ]),
  };
}

function buildWhyChooseCta(id: string, paddingBottom: string): ButtonBlockProps {
  return {
    id,
    backgroundColor: '#1e1a27',
    paddingTop: '0px',
    paddingBottom,
    buttons: [
      {
        href: '#main-footer',
        label: 'Contact us',
        variant: 'light',
        className: 'min-w-[200px]',
      },
    ],
  };
}

function buildHighlights(
  media: TwoColumnContentMediaProps['media'],
  items: string[],
): TwoColumnContentMediaProps {
  return {
    id: 'block-696f960594e01',
    contentBackgroundColor: '#262154',
    media,
    content: [
      {
        type: 'heading',
        level: 3,
        children: [{ type: 'span', color: '#ffffff', children: ['Service highlights'] }],
      },
      {
        type: 'list',
        items: items.map((text) => [{ type: 'p', children: [text] }]),
      },
    ],
  };
}

function buildRelatedProjects(cards: ProjectGridBlockProps['cards']): ProjectGridBlockProps {
  return {
    id: 'block-696a1708e55fc',
    backgroundColor: '#1e1a27',
    introTitle: 'Related case studies',
    introDescription:
      'It’s our simple passion and purpose and along with our niche, connecting people and brands, it keeps us focused on what we are all about.',
    cards,
  };
}

function buildLogoCarousel(title?: string): LogoCarouselBlockProps {
  return {
    id: 'block-696666e05458f',
    topBorderWhite: true,
    ...(title ? { title } : {}),
    logos: GLOBAL_EXHIBITOR_LOGOS,
  };
}

function faqItem(question: string, answer: string): FaqItem {
  return {
    question,
    answer: [{ type: 'p', children: [answer] }],
  };
}

function panel(
  title: string,
  image: {
    src: string;
    alt: string;
    width: string;
    height: string;
    srcSet: string;
  },
  contentChildren: InlineNode[],
): StackedCardPanel {
  return {
    title,
    imageSrc: image.src,
    imageAlt: image.alt,
    imageWidth: image.width,
    imageHeight: image.height,
    imageSrcSet: image.srcSet,
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: [{ type: 'p', children: contentChildren }],
  };
}

export const WORK_SERVICES: Record<WorkServiceSlug, WorkServicePageData> = {
  events: {
    hero: {
      id: 'block-696a6f1c11873',
      aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
      image: {
        src: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5.jpg',
        alt: 'Audi Pro Track and Graduation',
        width: '2072',
        height: '1596',
        srcSet:
          '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5.jpg 2072w, /wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5-1024x789.jpg 1024w',
        sizes: '100vw',
      },
      overlayOpacity: 0.7,
      wideCol: true,
      heading: { level: 2, text: 'Events' },
    },
    displayText: {
      id: 'block-6a68c7b26d550',
      content: [{ type: 'p', children: [' Professional Event Management'] }],
    },
    introColumns: buildIntroColumns('End-to-end excellence in experience creation.', [
      {
        type: 'p',
        children: [
          {
            type: 'strong',
            children: [
              'Events are opportunities to create meaningful human experiences, moments that connect, celebrate and communicate.',
            ],
          },
        ],
      },
      {
        type: 'p',
        children: [
          'With decades of experience, Maxx Business Media  designs and delivers events that are clear, engaging and strategically aligned.',
        ],
      },
    ]),
    stackedCards: {
      id: 'block-69cce629d1452',
      backgroundColor: '#05010f',
      panels: [
        panel(
          'Turnkey event solutions',
          {
            src: '/wp-content/uploads/2026/03/Sibos_Food_Hall_4-1024x676.jpg',
            alt: 'Sibos Restaurant',
            width: '1024',
            height: '676',
            srcSet:
              '/wp-content/uploads/2026/03/Sibos_Food_Hall_4-1024x676.jpg 1024w, /wp-content/uploads/2026/03/Sibos_Food_Hall_4.jpg 2048w',
          },
          [
            'Our Events service covers every stage: strategy, concept development, creative, production, logistics and post‑event analysis. From gala dinners and product launches to awards ceremonies, media events, hospitality programmes and hybrid experiences, we manage every detail.',
          ],
        ),
        panel(
          'Strategic, creative, and operational excellence',
          {
            src: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5-1024x789.jpg',
            alt: 'Audi Pro Track and Graduation',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Strategic Planning:'] },
            ' We build event strategies aligned with your objectives, audience and brand.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Creative & Design:'] },
            ' Our creative team develops themes, environments, staging and content that present your story simply and effectively.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Production & Technology:'] },
            ' We manage technical direction, staging, multimedia, digital platforms and hybrid solutions to extend reach and support engagement.',
          ],
        ),
        panel(
          'Seamless logistics and guest experience',
          {
            src: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-6-1024x789.jpg',
            alt: 'Cisco Live World of Solutions',
            width: '1024',
            height: '789',
            srcSet:
              '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-6-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Event Logistics:'] },
            ' We coordinate venues, travel, accommodation, catering, registration and suppliers for a smooth guest journey.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Onsite Management:'] },
            ' We manage every element onsite, build, live delivery, safety and guest services, ensuring accessibility and ease.',
          ],
        ),
        panel(
          'Data, measurement and ROI',
          {
            src: '/wp-content/uploads/2026/03/Motability-3-1024x789.jpg',
            alt: 'Motability Scheme Live',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/Motability-3-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Data & Analytics:'] },
            ' We track engagement, impact and sustainability using industry tools.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Continuous Improvement:'] },
            ' We review each event to understand outcomes and identify future opportunities.',
          ],
        ),
        panel(
          'Sustainability at the core',
          {
            src: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-1-1024x789.jpg',
            alt: 'Audi Pro Track and Graduation',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-1-1024x789.jpg 1024w',
          },
          [
            'We use circular design principles, prioritise local sourcing and track measurable carbon reduction. TRACE provides real‑time sustainability data, supported by ISO processes and our EcoVadis Silver rating.',
          ],
        ),
      ],
    },
    workGrid: {
      id: 'block-69c527cf9e83c',
      backgroundColor: '#05010f',
      initialCategory: 'events',
      filterSectors: [],
      filters: pickWorkFilters(['events']),
      initialItems: [
        {
          slug: 'mid-year-executive-seminar',
          title: 'Mid-Year Executive Seminar',
          cardImage: '/wp-content/uploads/2026/08/Executive-summit-2-1024x676.jpg',
          cardAlt: '',
        },
        {
          slug: 'denza-flash-charging-showcase',
          title: 'DENZA Flash Charging Showcase',
          cardImage:
            '/wp-content/uploads/2026/07/DENZA-Maxx Business Media -Flash-Charging-4-1024x676.jpg',
          cardAlt: 'DENZA cars and a FLASH charger outside',
        },
        {
          slug: 'bae-systems-agm',
          title: 'BAE Systems AGM',
          cardImage: '/wp-content/uploads/2026/08/BAE-AGM-2-1024x676.jpg',
          cardAlt: '',
        },
        {
          slug: 'motability-scheme-live-digital-event-ecosystem',
          title: 'Motability Scheme Live – Digital Event Ecosystem',
          cardImage:
            '/wp-content/uploads/2026/06/Motability-Scheme-Live-Digital-Event-Ecosystem-1-1024x676.jpg',
          cardAlt: 'Someone using a laptop to register for event tickets for Motability Scheme Live',
        },
        {
          slug: 'motability-scheme-live',
          title: 'Motability Scheme Live',
          cardImage: '/wp-content/uploads/2025/09/MotabilitySchemeLive-1024x576.jpg',
          cardAlt: 'Motability Scheme Live event',
        },
        {
          slug: 'sibos-food-hall-closing-event',
          title: 'Sibos Food Hall & Closing Event',
          cardImage: '/wp-content/uploads/2026/03/Party-1024x789.jpg',
          cardAlt: 'Sibos closing event',
        },
        {
          slug: 'austral-uk-press-launch',
          title: 'Renault Group Press Launch',
          cardImage: '/wp-content/uploads/2023/07/Renault-Group-Press-Launch-7-1024x789.jpg',
          cardAlt: 'Renault Group Press Launch',
        },
        {
          slug: 'audi-pro-track-and-graduation',
          title: 'Audi Pro Track and Graduation',
          cardImage: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-3-1024x789.jpg',
          cardAlt: 'Audi Pro Track and Graduation',
        },
      ],
    },
    whyChooseHeading: buildWhyChooseHeading('Why choose Maxx Business Media ?'),
    whyChooseColumns: buildWhyChooseColumns([
      {
        title: 'Agility & Scale',
        body: 'Our core team of UK-based event specialists is supported by a global network of associates, enabling us to scale and adapt to any brief, anywhere in the world.',
      },
      {
        title: 'Trusted Partnership',
        body: 'We are honest, authentic, and committed to doing the right thing. Our clients benefit from transparent processes, open-book pricing, and a relentless focus on measurable results.',
      },
      {
        title: 'Innovation & Impact',
        body: 'We harness the latest technology, creative thinking, and sustainability practices to ensure your event stands out and delivers lasting value.',
      },
    ]),
    whyChooseCta: buildWhyChooseCta('block-69ba992cd5203', '100px'),
    highlights: buildHighlights(
      {
        type: 'image',
        src: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg',
        alt: 'Renault Dealer Conference',
        srcSet: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
      },
      [
        'Strategic event consultancy and programme design',
        'Creative direction, content development, experiential design',
        'Full production management (technical, staging, AV, hybrid/digital)',
        'Delegate logistics, registration, and guest management',
        'Sponsorship and income generation',
        'Data analytics, reporting, sustainability measurement',
        'End-to-end project management, ISO-accredited quality and safety',
      ],
    ),
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What event management services does Maxx Business Media  provide?',
          'We provide end-to-end event management services including strategy, creative development, venue sourcing, production, registration, logistics, delegate communications and on-site delivery.',
        ),
        faqItem(
          'What types of corporate events can Maxx Business Media  organise?',
          'We deliver conferences, product launches, awards ceremonies, hospitality programmes, employee engagement events, leadership meetings, customer events and experiential activations.',
        ),
        faqItem(
          'Can Maxx Business Media  manage events across the UK and internationally?',
          'Yes. We manage events throughout the UK and globally, coordinating venues, suppliers, production teams and delegate experiences.',
        ),
        faqItem(
          'How do you ensure events are delivered successfully?',
          'Every project follows a proven delivery process supported by experienced event professionals, detailed planning, risk management and ISO-accredited quality systems.',
        ),
        faqItem(
          'How far in advance should I appoint an event management agency?',
          'The ideal lead time depends on the scale, location and complexity of the event. Appointing an agency early creates more time for venue sourcing, creative development, production planning, delegate communications and supplier coordination, although we can also support projects with shorter timelines where feasible.',
        ),
        faqItem(
          'Do you provide event technology and registration platforms?',
          'Yes. We provide registration systems, event apps, audience engagement tools, lead capture solutions and data reporting platforms.',
        ),
        faqItem(
          'How does Maxx Business Media  support more sustainable events?',
          'We consider sustainability across venue selection, travel, production, materials, catering, waste and supplier choices. Where required, we can also support measurement and reporting to help clients understand performance and identify opportunities for improvement.',
        ),
        faqItem(
          'How do you measure event success?',
          'Success is measured through attendance, audience engagement, satisfaction scores, sustainability performance and achievement of business objectives.',
        ),
        faqItem(
          'Why work with Maxx Business Media  for event management?',
          'Our combination of creative thinking, specialist delivery and measurable outcomes helps organisations create events that deliver clear value.',
        ),
        faqItem(
          'How does Maxx Business Media  make events more accessible and inclusive?',
          'Accessibility is considered throughout planning, from venue selection and registration to communications, content, production and the on-site experience. We work with clients to understand audience requirements and identify appropriate adjustments for each event.',
        ),
        faqItem(
          'What information should I provide when briefing Maxx Business Media  about an event?',
          'A useful initial brief includes the event objectives, target audience, preferred location or format, approximate timings, anticipated attendance, available budget and any known creative, production, technology or reporting requirements. If some details are still undecided, we can help shape the brief and identify the questions that need to be answered.',
        ),
        faqItem(
          'What does Maxx Business Media ’s Human First approach mean for event management?',
          'It means designing every event around the people who will experience it. We consider audience needs, accessibility, communications, content and every practical touchpoint from the outset, using insight, creativity and technology to remove friction and create experiences that feel relevant, inclusive and worthwhile.',
        ),
      ],
    },
    relatedProjects: buildRelatedProjects([
      {
        slug: '',
        title: 'Mid-Year Executive Seminar',
        image: '/wp-content/uploads/2026/08/Executive-summit-2.jpg',
        alt: '',
      },
      {
        slug: '',
        title: 'DENZA Flash Charging Showcase',
        image: '/wp-content/uploads/2026/07/DENZA-Maxx Business Media -Flash-Charging-4.jpg',
        alt: 'DENZA cars and a FLASH charger outside',
      },
      {
        slug: '',
        title: 'BAE Systems AGM',
        image: '/wp-content/uploads/2026/08/BAE-AGM-2.jpg',
        alt: '',
      },
    ]),
    logoCarousel: buildLogoCarousel(),
  },

  conferences: {
    hero: {
      id: 'block-696a6f1c11873',
      aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
      image: {
        src: '/wp-content/uploads/2025/08/RCOG-World-Congress-3.jpg',
        alt: 'RCOG World Congress Event',
        width: '2072',
        height: '1596',
        srcSet: '/wp-content/uploads/2025/08/RCOG-World-Congress-3.jpg 2072w',
        sizes: '100vw',
      },
      overlayOpacity: 0.7,
      wideCol: true,
      heading: { level: 2, text: 'Conferences' },
    },
    displayText: {
      id: 'block-6a68c5d3c5a45',
      content: [{ type: 'p', children: [' Professional Conference Organisers'] }],
    },
    introColumns: buildIntroColumns('Turning pivotal moments into high-performance outcomes.', [
      {
        type: 'p',
        children: [
          {
            type: 'span',
            color: '#e6e6e7',
            children: [
              {
                type: 'strong',
                children: ['Conferences shape strategy, build alignment and inspire action.'],
              },
            ],
          },
        ],
      },
      {
        type: 'p',
        children: [
          'With more than three decades of experience, Maxx Business Media  delivers conferences that combine creative clarity, operational expertise and measurable impact.',
        ],
      },
    ]),
    stackedCards: {
      id: 'block-69cce47f0f1aa',
      backgroundColor: '#05010f',
      panels: [
        panel(
          'End-to-end conference management',
          {
            src: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-1024x789.jpg',
            alt: 'PRI-in-Person Conference',
            width: '1024',
            height: '789',
            srcSet:
              '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-1024x789.jpg 1024w, /wp-content/uploads/2026/03/PRI-in-Person-Conference7-768x592.jpg 768w, /wp-content/uploads/2026/03/PRI-in-Person-Conference7-2048x1578.jpg 2048w',
          },
          [
            'Our Conference organisation service covers strategy, content development, creative, production, logistics and post‑event analysis. Whether an AGM, leadership forum, product launch or global summit, we manage every detail with care.',
          ],
        ),
        panel(
          'Strategic, creative, and operational excellence',
          {
            src: '/wp-content/uploads/2026/03/PRI-in-Person-6-1024x789.jpg',
            alt: 'PRI in Person',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/PRI-in-Person-6-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Strategic Planning:'] },
            ' We build a conference strategy around your objectives, audience and brand, informed by insight and responsible practice.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Content & Programme Design:'] },
            ' We craft clear stories, build logical agendas and prepare speakers. Our programmes support engagement across both in‑person and hybrid formats.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Creative & Design:'] },
            ' Our creative team shapes themes, environments and digital elements that deliver your message with clarity and consistency.',
          ],
        ),
        panel(
          'Seamless logistics and guest experience',
          {
            src: '/wp-content/uploads/2026/03/Cisco-Theatres-4-1024x789.jpg',
            alt: 'Cisco Event Theatres',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/Cisco-Theatres-4-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Event Logistics:'] },
            ' We manage venues, travel, accommodation, catering, registration and suppliers, ensuring a smooth, supported guest experience from start to finish.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Onsite Management:'] },
            ' Our team manages build, live show delivery, health and safety and guest services, ensuring accessibility and ease for all participants.',
          ],
        ),
        panel(
          'Data, measurement and ROI',
          {
            src: '/wp-content/uploads/2026/03/PRI-in-Person-4-1024x789.jpg',
            alt: 'PRI in Person',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/PRI-in-Person-4-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Data & Analytics:'] },
            ' We track engagement, impact and sustainability using established tools. Reports provide clear insight and help shape future planning.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Continuous Improvement:'] },
            ' We review every project with you to identify strengths and opportunities for evolution.',
          ],
        ),
        panel(
          'Sustainability at the core',
          {
            src: '/wp-content/uploads/2026/03/Cisco-Theatres-3-1024x789.jpg',
            alt: 'Cisco Event Theatres',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/Cisco-Theatres-3-1024x789.jpg 1024w',
          },
          [
            'We prioritise local suppliers, circular design, and measurable carbon reduction. TRACE supports real‑time sustainability reporting, and our ISO standards and EcoVadis Silver rating reinforce our commitment to responsible practice.',
          ],
        ),
      ],
    },
    workGrid: {
      id: 'block-69c13664a184d',
      backgroundColor: '#05010f',
      description: [
        {
          type: 'heading',
          level: 2,
          align: 'center',
          children: [
            {
              type: 'strong',
              children: [{ type: 'span', color: '#f2c418', children: ['Case studies'] }],
            },
          ],
        },
      ],
      initialCategory: 'conferences',
      filterSectors: [],
      filters: pickWorkFilters(['conferences']),
      initialItems: [
        {
          slug: 'renault-pro-conference',
          title: 'Renault Pro+ Conference',
          cardImage: '/wp-content/uploads/2026/06/Renault-Pro-Conference1-1024x676.jpg',
          cardAlt: 'Renault Pro Conference',
        },
        {
          slug: 'pri-in-person-conference',
          title: 'PRI in Person – Conference',
          cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-1024x789.jpg',
          cardAlt: 'PRI-in-Person Conference',
        },
        {
          slug: 'renault-group-uk-dealer-conference',
          title: 'Renault Group Dealer Conference',
          cardImage: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-6-1024x789.jpg',
          cardAlt: 'Renault Group Dealer Conference',
        },
        {
          slug: 'cisco-world-of-solutions-live-theatres',
          title: 'Cisco World of Solutions – Live Theatres',
          cardImage: '/wp-content/uploads/2026/03/Cisco-Theatres-6-1024x789.jpg',
          cardAlt: 'Cisco Event Theatres',
        },
        {
          slug: 'later-life-lending-summit',
          title: 'Later Life Lending Summit',
          cardImage: '/wp-content/uploads/2026/03/LLLS-Sheffield-1024x789.jpg',
          cardAlt: 'Later Life Lending Summit stage',
        },
      ],
    },
    whyChooseHeading: buildWhyChooseHeading('Why choose Maxx Business Media ?'),
    whyChooseColumns: buildWhyChooseColumns([
      {
        title: 'Agility & Scale',
        body: 'Our core team of UK-based conference specialists is supported by a global network of associates, enabling us to scale and adapt to any brief, anywhere in the world.',
      },
      {
        title: 'Trusted Partnership',
        body: 'We are honest, authentic, and committed to doing the right thing. Our clients benefit from transparent processes, open-book pricing, and a relentless focus on measurable results.',
      },
      {
        title: 'Innovation & Impact',
        body: 'We harness the latest technology, creative thinking, and sustainability practices to ensure your conference stands out and delivers lasting value.',
      },
    ]),
    whyChooseCta: buildWhyChooseCta('block-69ba850ee019e', '100px'),
    highlights: buildHighlights(
      {
        type: 'image',
        src: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg',
        alt: 'Renault Dealer Conference',
        srcSet: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
      },
      [
        'Strategic conference organisation, consultancy and programme design',
        'Content development, speaker coaching, and agenda curation',
        'Creative direction, environment and stage design, digital experiences',
        'Full production management (technical, staging, AV, hybrid)',
        'Delegate logistics, registration, guest management',
        'Data analytics, reporting, sustainability measurement',
        'End-to-end project management, ISO-accredited quality and safety',
      ],
    ),
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What does a Professional Conference Organiser (PCO) do?',
          'A professional conference organiser manages every aspect of conference planning and delivery, including strategy, venue sourcing, delegate registration, speaker management, production, logistics and post-event reporting.',
        ),
        faqItem(
          'Can Maxx Business Media  organise international conferences?',
          'Yes. We deliver conferences across the UK, Europe and internationally, managing logistics, suppliers, speakers, delegates and production teams worldwide.',
        ),
        faqItem(
          'What types of conferences does Maxx Business Media  deliver?',
          'We organise leadership conferences, association congresses, annual meetings, dealer conferences, product launches, customer conferences and global summits.',
        ),
        faqItem(
          'How far in advance should a conference be planned?',
          'Most conferences benefit from six to twelve months of planning, although larger international conferences may require a longer lead time.',
        ),
        faqItem(
          'Can Maxx Business Media  manage hybrid and virtual conferences?',
          'Yes. We integrate virtual and hybrid event solutions including live streaming, audience interaction, on-demand content and event platforms.',
        ),
        faqItem(
          'What factors affect the cost of organising a conference?',
          'Conference costs depend on the number of delegates, location, venue, duration, production requirements, content programme, event technology, accommodation and level of support required. We develop tailored recommendations around the objectives, audience and available budget rather than offering a fixed package.',
        ),
        faqItem(
          'Can Maxx Business Media  support conference content and speaker management?',
          'Yes. We can support agenda development, speaker liaison, presentation management, rehearsals, production planning and content delivery, helping create a coherent programme that keeps delegates informed and engaged.',
        ),
        faqItem(
          'How do you measure conference ROI?',
          'We measure attendance, engagement, learning outcomes, delegate satisfaction, sustainability metrics, lead generation and overall business impact.',
        ),
        faqItem(
          'Why choose Maxx Business Media  as your conference organiser?',
          'With more than three decades of experience, ISO-accredited processes and specialist delivery, we help organisations deliver conferences that support engagement and measurable outcomes.',
        ),
        faqItem(
          'How does Maxx Business Media ’s Human First approach improve conferences?',
          'Our Human First approach begins with the people attending, speaking and contributing. We shape content, communications, technology and the delegate journey around their needs, removing unnecessary friction and creating opportunities for meaningful participation, connection and learning throughout the conference.',
        ),
      ],
    },
    relatedProjects: buildRelatedProjects([
      {
        slug: '',
        title: 'Renault Pro+ Conference',
        image: '/wp-content/uploads/2026/06/Renault-Pro-Conference1.jpg',
        alt: 'Renault Pro Conference',
      },
      {
        slug: '',
        title: 'PRI in Person – Conference',
        image: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-2048x1578.jpg',
        alt: 'PRI-in-Person Conference',
      },
      {
        slug: '',
        title: 'Renault Group Dealer Conference',
        image: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-6-2048x1578.jpg',
        alt: 'Renault Group Dealer Conference',
      },
    ]),
    logoCarousel: buildLogoCarousel(),
  },

  'integrated-live-experiences': {
    hero: {
      id: 'block-696a6f1c11873',
      aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
      image: {
        src: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
        alt: 'Exhibition stands at Cisco World of Solutions',
        width: '2072',
        height: '1596',
        srcSet:
          '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg 2072w, /wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg 1024w, /wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-2048x1578.jpg 2048w',
        sizes: '100vw',
      },
      overlayOpacity: 0.7,
      wideCol: true,
      heading: { level: 2, text: 'Integrated Live Experiences' },
    },
    displayText: {
      id: 'block-6a68c8b54a0d0',
      content: [{ type: 'p', children: [' Integrated Live Experiences'] }],
    },
    introColumns: buildIntroColumns('Where multi-disciplinary thinking drives flawless execution.', [
      {
        type: 'p',
        children: [
          {
            type: 'strong',
            children: [
              'Integrated Live Experiences are where creative ambition meets operational rigour.',
            ],
          },
        ],
      },
      {
        type: 'p',
        children: [
          'Maxx Business Media  specialises in turning complex, multi‑venue, multi‑day and global briefs into connected, high‑impact experiences that engage audiences and deliver measurable results.',
        ],
      },
    ]),
    stackedCards: {
      id: 'block-69cce372b50b9',
      backgroundColor: '#05010f',
      panels: [
        panel(
          'Holistic, attendee‑led journeys',
          {
            src: '/wp-content/uploads/2025/08/RCOG-World-Congress-7-1024x789.jpg',
            alt: 'RCOG World Congress',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2025/08/RCOG-World-Congress-7-1024x789.jpg 1024w',
          },
          [
            'Our approach is fully end-to-end. We work with you from the first strategic conversation through creative thinking, technical planning, onsite delivery and post‑event review. Every project follows a proven process, supported by ISO‑accredited quality standards and a clear focus on your objectives.',
          ],
        ),
        panel(
          'Creative strategy and experience design',
          {
            src: '/wp-content/uploads/2026/03/Swift-2-1024x789.jpg',
            alt: 'Swift Stand at Sibos',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/Swift-2-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Concept to Reality:'] },
            ' Our creative team develops compelling narratives, intelligently designed environments and clear staging that bring your brand to life. We combine architectural, set and spatial design with digital and multimedia elements to create experiences that resonate.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Content & Messaging:'] },
            ' We craft simple, effective messaging so every touchpoint, physical or digital, supports your objectives and encourages engagement.',
          ],
        ),
        panel(
          'Technical production and show management',
          {
            src: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg',
            alt: 'Exhibition stands at Cisco World of Solutions',
            width: '1024',
            height: '789',
            srcSet:
              '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg 1024w, /wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-2048x1578.jpg 2048w',
          },
          [
            { type: 'strong', children: ['Production Expertise:'] },
            ' Our technical directors, stage managers and production specialists manage every detail; AV, lighting, multimedia, broadcast and talent. We deliver a smooth production environment built on creative clarity and operational discipline.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Hybrid & Digital Integration:'] },
            ' We connect digital platforms, apps and interactive tools to extend reach and support participation online and onsite.',
          ],
        ),
        panel(
          'Seamless logistics and project management',
          {
            src: '/wp-content/uploads/2026/03/Sibos_Sibos_08-1024x789.jpg',
            alt: 'Theatre at Sibos event',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/Sibos_Sibos_08-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Global Delivery:'] },
            ' With a UK‑based core team and a global network, we scale to deliver anywhere. We coordinate venues, travel, accommodation, catering and suppliers to ensure every detail is planned and delivered with care.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Risk & Safety:'] },
            ' Safety and compliance underpin every project. We work to robust risk management frameworks and ISO standards (20121/14001/45001). Our IOSH and NEBOSH‑trained team applies these standards across our supply chain.',
          ],
        ),
        panel(
          'Data, measurement and continuous improvement',
          {
            src: '/wp-content/uploads/2026/03/PRI-in-Person-5-1024x789.jpg',
            alt: 'PRI in Person',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/PRI-in-Person-5-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Analytics & Reporting:'] },
            ' We embed measurement into every project, including real‑time sustainability reporting through TRACE. Post‑event reviews provide clear insights and shape future strategy.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Sustainability by Design:'] },
            ' Sustainability is built in from the start. We use circular design principles, prioritise local sourcing, and track carbon reduction.',
          ],
        ),
        panel(
          'Partnership, agility and innovation',
          {
            src: '/wp-content/uploads/2026/03/Sibos-Foodhall-1024x576.jpg',
            alt: 'Sibos foodhall',
            width: '1024',
            height: '576',
            srcSet: '/wp-content/uploads/2026/03/Sibos-Foodhall-1024x576.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Agile Collaboration:'] },
            ' We work as part of your team, adapting quickly and scaling as needed. Transparent processes and open‑book pricing build trust throughout delivery.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Award‑Winning Delivery:'] },
            ' Our work includes major international conferences, exhibitions and experiences in the technology, finance, automotive, and not-for-profit sectors, and is recognised for creativity, innovation, and responsible delivery.',
          ],
        ),
      ],
    },
    workGrid: {
      id: 'block-69c5273eaa30a',
      backgroundColor: '#05010f',
      initialCategory: 'integrated-live-experiences',
      filterSectors: [],
      filters: pickWorkFilters(['integrated-live-experiences']),
      initialItems: [
        {
          slug: 'sibos',
          title: 'Sibos',
          cardImage: '/wp-content/uploads/2026/11/Sibos26_7-1024x789.jpg',
          cardAlt: '',
        },
        {
          slug: 'swift-stand-at-sibos',
          title: 'Swift Stand at Sibos',
          cardImage: '/wp-content/uploads/2026/03/SS03-1024x789.jpg',
          cardAlt: 'Swift stand at Sibos',
        },
        {
          slug: 'sibos-frankfurt',
          title: 'Sibos',
          cardImage: '/wp-content/uploads/2026/03/EXStage-1024x789.jpg',
          cardAlt: 'Sibos exhibitor stage',
        },
        {
          slug: 'cisco-live-world-of-solutions',
          title: 'Cisco Live World of Solutions',
          cardImage: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg',
          cardAlt: 'Exhibition stands at Cisco World of Solutions',
        },
        {
          slug: 'motability-scheme-live',
          title: 'Motability Scheme Live',
          cardImage: '/wp-content/uploads/2025/09/MotabilitySchemeLive-1024x576.jpg',
          cardAlt: 'Motability Scheme Live event',
        },
        {
          slug: 'pri-in-person',
          title: 'PRI in Person',
          cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-1-1024x789.jpg',
          cardAlt: 'PRI in Person',
        },
        {
          slug: 'rcog-world-congress-2025',
          title: 'RCOG World Congress 2025',
          cardImage: '/wp-content/uploads/2025/08/RCOG-World-Congress-2025-1-1-1024x576.jpg',
          cardAlt: 'RCOG World Congress',
        },
      ],
    },
    whyChooseHeading: buildWhyChooseHeading('Why choose Maxx Business Media ?'),
    whyChooseColumns: buildWhyChooseColumns([
      {
        title: 'Agility & Scale',
        body: 'Our core team of UK-based specialists is supported by a global network of associates, enabling us to scale and adapt to complex, multi-stream programmes anywhere in the world.',
      },
      {
        title: 'Trusted Partnership',
        body: 'We work as an extension of your team with transparent processes, open-book pricing options, and governance aligned to ISO/GDPR standards so you have confidence at every stage.',
      },
      {
        title: 'Innovation & Impact',
        body: 'We combine creative leadership with technical delivery, digital integration, and measurement (including sustainability reporting) to create joined-up attendee journeys and prove value against your KPIs.',
      },
    ]),
    whyChooseCta: buildWhyChooseCta('block-69ba98eba317c', '50px'),
    highlights: buildHighlights(
      {
        type: 'image',
        src: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg',
        alt: 'Renault Dealer Conference',
        srcSet: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
        parallaxSpeed: '.8',
      },
      [
        'Strategic event consultancy and programme design',
        'Creative direction, environment and set design, content development',
        'Full technical production (AV, staging, multimedia, hybrid/digital)',
        'Exhibition management, health & safety, supply chain management',
        'Delegate logistics, registration and guest management',
        'Data analytics, sustainability measurement, post‑event reporting',
        'End‑to‑end project management, ISO‑accredited quality and safety',
      ],
    ),
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What is an integrated live experience?',
          'An integrated live experience combines strategy, creative, production, technology and event delivery into a single connected programme. By bringing these disciplines together, organisations can create seamless attendee journeys that deliver stronger engagement and measurable business outcomes.',
        ),
        faqItem(
          'What services are included in integrated live experience delivery?',
          'Our integrated live experience services include event strategy, creative design, production, registration, event technology, delegate communications, exhibition management, logistics, sustainability reporting and post-event analysis.',
        ),
        faqItem(
          'Can Maxx Business Media  manage large-scale international live experiences?',
          'Yes. We deliver complex multi-day, multi-venue and international programmes, supported by a global supplier network and experienced project teams.',
        ),
        faqItem(
          'How does Maxx Business Media  measure the success of a live experience?',
          'We measure attendee engagement, participation, lead generation, sustainability performance, audience satisfaction and business outcomes, providing detailed post-event reporting and recommendations.',
        ),
        faqItem(
          'Can integrated live experiences include digital and hybrid elements?',
          'Yes. We combine physical events with digital platforms, event apps, live streaming, audience engagement tools and data analytics to extend reach and support engagement.',
        ),
        faqItem(
          'Why choose Maxx Business Media  for integrated live experiences?',
          'Clients choose Maxx Business Media  because we bring strategy, creativity, technology and delivery together under one team, ensuring consistency, efficiency and measurable results.',
        ),
        faqItem(
          'How does Maxx Business Media  manage an integrated live experience from brief to delivery?',
          'We bring strategy, creative, production, technology and logistics together within one coordinated project team. This creates clear accountability, consistent decision-making and a connected attendee journey from initial planning through to post-event evaluation.',
        ),
        faqItem(
          'How do integrated live experiences improve audience engagement?',
          'Integrated live experiences create connected journeys across every touchpoint, helping audiences engage more deeply with content, brands and experiences before, during and after the event.',
        ),
        faqItem(
          'How does Maxx Business Media ’s Human First approach shape integrated live experiences?',
          'Our Human First approach starts with what audiences need to think, feel and do, then connects strategy, creative, production, technology and delivery around that journey. This ensures every touchpoint works together with purpose, creating experiences that feel coherent, intuitive and relevant rather than simply combining multiple services.',
        ),
      ],
    },
    relatedProjects: buildRelatedProjects([
      {
        slug: '',
        title: 'Sibos',
        image: '/wp-content/uploads/2026/11/Sibos26_7-2048x1578.jpg',
        alt: '',
      },
      {
        slug: '',
        title: 'Swift Stand at Sibos',
        image: '/wp-content/uploads/2026/03/SS03-2048x1578.jpg',
        alt: 'Swift stand at Sibos',
      },
      {
        slug: '',
        title: 'Sibos',
        image: '/wp-content/uploads/2026/03/EXStage-2048x1578.jpg',
        alt: 'Sibos exhibitor stage',
      },
    ]),
    logoCarousel: buildLogoCarousel(),
  },

  'professional-exhibition-organisers': {
    hero: {
      id: 'block-696a6f1c11873',
      aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
      image: {
        src: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg',
        alt: 'BCI exhibition stand',
        width: '2072',
        height: '1596',
        srcSet:
          '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg 2072w, /wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg 1024w',
        sizes: '100vw',
      },
      overlayOpacity: 0.7,
      wideCol: true,
      heading: { level: 2, text: 'Exhibitions' },
    },
    displayText: {
      id: 'block-6a68c70cde934',
      content: [{ type: 'p', children: [' Professional Exhibition Organisers'] }],
    },
    introColumns: buildIntroColumns('Transforming spaces, amplifying brands.', [
      {
        type: 'p',
        children: [
          {
            type: 'strong',
            children: [
              'Exhibitions are dynamic spaces where brands connect with audiences and achieve commercial objectives.',
            ],
          },
        ],
      },
      {
        type: 'p',
        children: [
          'With more than 30 years’ experience, Maxx Business Media  delivers exhibition solutions that attract, engage and convert.',
        ],
      },
    ]),
    stackedCards: {
      id: 'block-69cce565cf0dc',
      backgroundColor: '#05010f',
      panels: [
        panel(
          'End-to-end exhibition organisation and management',
          {
            src: '/wp-content/uploads/2025/10/Societe-Generale-5-1024x789.jpg',
            alt: 'Société Générale exhibition stand',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2025/10/Societe-Generale-5-1024x789.jpg 1024w',
          },
          [
            'We manage every part of your exhibition presence: strategy, design, build, logistics, live management, and post‑event insight. From single stands to global programmes and show features, we deliver with precision.',
          ],
        ),
        panel(
          'Strategic, creative, and operational excellence',
          {
            src: '/wp-content/uploads/2026/03/Swift-6-1024x789.jpg',
            alt: 'Swift Stand at Sibos',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/Swift-6-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Strategic Planning:'] },
            ' We shape exhibition strategies aligned with your objectives and audience.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Creative & Design:'] },
            ' Our creative team develops content, environments and experiential elements that draw people in and support meaningful interaction.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Design & Production:'] },
            ' We deliver modular and bespoke builds that are visually strong, functional and responsible.',
          ],
        ),
        panel(
          'Seamless logistics and live show management',
          {
            src: '/wp-content/uploads/2025/07/ALK-4-1024x789.jpg',
            alt: 'ALK exhibition stand',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2025/07/ALK-4-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Programme Management:'] },
            ' We oversee scheduling, logistics and supplier coordination across single or multi‑show calendars.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Live Show Management:'] },
            ' Our team manages build, breakdown, exhibitor support, floorplan management, safety, and visitor flow.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Staff Training & Engagement:'] },
            ' We train teams to improve engagement and ensure consistent audience experience.',
          ],
        ),
        panel(
          'Data, measurement and ROI',
          {
            src: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg',
            alt: 'BCI exhibition stand',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg 1024w',
          },
          [
            { type: 'strong', children: ['Data & Analytics:'] },
            ' We track engagement, impact and sustainability using industry tools.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Continuous Improvement:'] },
            ' Post‑event reviews provide insights and opportunities for refinement.',
          ],
        ),
        panel(
          'Sustainability at the core',
          {
            src: '/wp-content/uploads/2026/03/Swift-A-1024x789.jpg',
            alt: 'Swift stand render',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/03/Swift-A-1024x789.jpg 1024w',
          },
          [
            'We focus on local sourcing, circular design, and measurable carbon reduction, supported by TRACE and ISO‑accredited processes.',
          ],
        ),
      ],
    },
    workGrid: {
      id: 'block-69c5278b79a46',
      backgroundColor: '#05010f',
      initialCategory: 'exhibitions',
      filterSectors: [],
      filters: pickWorkFilters(['exhibitions']),
      initialItems: [
        {
          slug: 'bae-systems-at-dsei',
          title: 'BAE Systems at DSEI',
          cardImage: '/wp-content/uploads/2026/08/BAE-Systems-6-1024x676.jpg',
          cardAlt: '',
        },
        {
          slug: 'bae-systems-farnborough',
          title: 'BAE Systems Farnborough',
          cardImage: '/wp-content/uploads/2026/08/BAE-Systems-1-1024x676.jpg',
          cardAlt: '',
        },
        {
          slug: 'alk-at-eaaci-2026',
          title: 'ALK at EAACI',
          cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Maxx Business Media -6-1024x676.jpg',
          cardAlt: 'ALK Eaaci Rapier Group',
        },
        {
          slug: 'renault-at-commercial-vehicle-show',
          title: 'Renault at Commercial Vehicle Show',
          cardImage: '/wp-content/uploads/2026/05/Renault-CV-Show-1-1024x676.jpg',
          cardAlt: 'A van at the CV show in Birmigham',
        },
        {
          slug: 'wise',
          title: 'Wise',
          cardImage: '/wp-content/uploads/2026/11/Wise5-1024x676.jpg',
          cardAlt: 'Wise exhibition stand st Sibos Miami',
        },
        {
          slug: 'swift-stand-at-sibos',
          title: 'Swift Stand at Sibos',
          cardImage: '/wp-content/uploads/2026/03/SS03-1024x789.jpg',
          cardAlt: 'Swift stand at Sibos',
        },
        {
          slug: 'societe-generale',
          title: 'Société Générale',
          cardImage: '/wp-content/uploads/2025/10/Societe-Generale-3-1024x789.jpg',
          cardAlt: 'Société Générale exhibition stand',
        },
        {
          slug: 'jabra-at-integrated-systems-europe-ise',
          title: 'Jabra at Integrated Systems Europe (ISE)',
          cardImage: '/wp-content/uploads/2026/04/Jabra-3-1024x789.jpg',
          cardAlt: 'Jabra exhibition stand',
        },
        {
          slug: 'banco-keve-bci',
          title: 'Banco KEVE & BCI',
          cardImage: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg',
          cardAlt: 'BCI exhibition stand',
        },
        {
          slug: 'alk-at-eaaci-2025',
          title: 'ALK at EAACI',
          cardImage: '/wp-content/uploads/2025/07/ALK-4-1024x789.jpg',
          cardAlt: 'ALK exhibition stand',
        },
      ],
    },
    whyChooseHeading: buildWhyChooseHeading('Why choose Maxx Business Media ?'),
    whyChooseColumns: buildWhyChooseColumns([
      {
        title: 'Agility & Scale',
        body: 'Our core team of UK-based exhibition specialists is supported by a global network of associates, enabling us to scale and adapt to any brief, anywhere in the world.',
      },
      {
        title: 'Trusted Partnership',
        body: 'We are honest, authentic, and committed to doing the right thing. Our clients benefit from transparent processes, open-book pricing, and a relentless focus on measurable results.',
      },
      {
        title: 'Innovation & Impact',
        body: 'We harness the latest technology, creative thinking, and sustainability practices to ensure your exhibition stands out and delivers lasting value.',
      },
    ]),
    whyChooseCta: buildWhyChooseCta('block-69ba9971ad6f1', '100px'),
    highlights: buildHighlights(
      {
        type: 'image',
        src: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg',
        alt: 'Renault Dealer Conference',
        srcSet: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
      },
      [
        'Strategic exhibition consultancy and programme design',
        'Creative direction, content development, and experiential design',
        'Full design & build (modular, bespoke, global)',
        'Programme management, logistics, and supplier coordination',
        'Live show management and exhibitor support',
        'Data analytics, reporting, and sustainability measurement',
        'End-to-end project management, ISO-accredited quality and safety',
      ],
    ),
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What does a professional exhibition organiser do?',
          'A professional exhibition organiser manages every aspect of an exhibition programme, including planning, stand design, production, logistics, exhibitor management and live event delivery.',
        ),
        faqItem(
          'Does Maxx Business Media  provide exhibition stand design and build services?',
          'Yes. We provide complete exhibition design and build services, from creative concepts and project management to production, installation and on-site support.',
        ),
        faqItem(
          'Can Maxx Business Media  manage international exhibition programmes?',
          'Yes. We support organisations exhibiting at trade shows, exhibitions and industry events worldwide through our experienced delivery teams and global supplier network.',
        ),
        faqItem(
          'What types of exhibition projects do you deliver?',
          'We deliver exhibition stands, pavilions, show features, experiential activations and multi-event exhibition programmes across numerous sectors',
        ),
        faqItem(
          'Can Maxx Business Media  manage a programme of exhibition stands across multiple events?',
          'Yes. We can create scalable exhibition programmes for brands attending multiple shows, coordinating design, production, storage, logistics, installation and on-site delivery to maintain consistency and improve efficiency across the programme.',
        ),
        faqItem(
          'How do you help exhibitors generate more leads?',
          'We combine visitor engagement strategies, event technology, lead capture tools and exhibition staff training to support lead generation and commercial outcomes.',
        ),
        faqItem(
          'Does Maxx Business Media  offer sustainable exhibition solutions?',
          'Yes. We incorporate sustainable materials, modular design principles, carbon reduction initiatives and sustainability reporting into exhibition programmes.',
        ),
        faqItem(
          'How much does exhibition stand design and build cost?',
          'Costs vary depending on size, location, complexity and objectives. We provide tailored solutions designed to maximise value and business outcomes.',
        ),
        faqItem(
          'How does Maxx Business Media ’s Human First approach influence exhibition design?',
          'Our Human First approach considers how people will discover, enter, navigate and interact with an exhibition space. We combine audience insight, clear storytelling and purposeful design to create environments that are welcoming, intuitive and engaging, helping brands start more meaningful conversations with visitors.',
        ),
      ],
    },
    relatedProjects: buildRelatedProjects([
      {
        slug: '',
        title: 'BAE Systems at DSEI',
        image: '/wp-content/uploads/2026/08/BAE-Systems-6.jpg',
        alt: '',
      },
      {
        slug: '',
        title: 'BAE Systems Farnborough',
        image: '/wp-content/uploads/2026/08/BAE-Systems-1.jpg',
        alt: '',
      },
      {
        slug: '',
        title: 'ALK at EAACI',
        image: '/wp-content/uploads/2026/06/ALK-EAACI-Maxx Business Media -6.jpg',
        alt: 'ALK Eaaci Rapier Group',
      },
    ]),
    logoCarousel: buildLogoCarousel(),
  },

  'sponsorship-activation': {
    hero: {
      id: 'block-696a6f1c11873',
      aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
      image: {
        src: '/wp-content/uploads/2026/11/Visa1.jpg',
        alt: '',
        width: '2048',
        height: '1352',
        srcSet: '/wp-content/uploads/2026/11/Visa1.jpg 2048w',
        sizes: '100vw',
      },
      overlayOpacity: 0.7,
      wideCol: true,
      heading: { level: 2, text: 'Sponsorship & Activations' },
    },
    displayText: {
      id: 'block-6a68c9afea12a',
      content: [{ type: 'p', children: [' Sponsorship & Activations'] }],
    },
    introColumns: buildIntroColumns('Unlocking value, amplifying reach.', [
      {
        type: 'p',
        children: [
          {
            type: 'strong',
            children: [
              'Strategic sponsorships designed to deliver measurable impact, not just visibility.',
            ],
          },
        ],
      },
      {
        type: 'p',
        children: [
          'We help brands and rights holders create sponsorships that feel genuinely aligned, commercially robust and valuable to audiences. From strategy through to delivery, we turn partnership ambitions into meaningful, measurable outcomes.',
        ],
      },
      {
        type: 'p',
        children: [
          'Our approach is built around innovation, transparency and sustainability, shaping sponsorships that deliver long‑term value for brands, partners and audiences.',
        ],
      },
    ]),
    stackedCards: {
      id: 'block-69cce6f705fe7',
      backgroundColor: '#05010f',
      panels: [
        panel(
          'Strategic sponsorship planning aligned to brand, audience and growth goals',
          {
            src: '/wp-content/uploads/2026/11/PWC-Sponsorship.jpg',
            alt: '',
            width: '1024',
            height: '681',
            srcSet: '/wp-content/uploads/2026/11/PWC-Sponsorship.jpg 1024w',
          },
          [
            'We begin by understanding your brand, audience and commercial goals, shaping sponsorship strategies that are focused, aligned, and commercially robust. Stakeholder insight and market intelligence help identify genuine value, while realistic revenue modelling supports confident growth decisions and long-term impact.',
          ],
        ),
        panel(
          'End‑to‑end management to simplify delivery and maximise value',
          {
            src: '/wp-content/uploads/2026/03/Sponsorship3-1024x681.jpg',
            alt: 'Sibos sponsorship',
            width: '1024',
            height: '681',
            srcSet:
              '/wp-content/uploads/2026/03/Sponsorship3-1024x681.jpg 1024w, /wp-content/uploads/2026/03/Sponsorship3.jpg 1063w',
          },
          [
            'We manage the full sponsorship journey, ensuring commitments are delivered clearly, consistently, and as part of the wider event experience. Packages are transparent and easy to understand, sponsorship is integrated naturally into the event narrative, and assets are tracked in a fair, structured way so value is clear for sponsors and audiences alike.',
          ],
        ),
        panel(
          'Creative activations that engage audiences and elevate the experience',
          {
            src: '/wp-content/uploads/2026/03/Sponsorship1-1024x681.jpg',
            alt: 'Sibos sponsorship',
            width: '1024',
            height: '681',
            srcSet: '/wp-content/uploads/2026/03/Sponsorship1-1024x681.jpg 1024w',
          },
          [
            'We design sponsorship activations that are relevant, engaging, and aligned with brand values, creating experiences that people want to be part of.\u00a0',
          ],
        ),
        panel(
          'Data, analytics and ROI measurement to support confident investment decisions',
          {
            src: '/wp-content/uploads/2026/11/TheClearing-House.jpg',
            alt: '',
            width: '1024',
            height: '681',
            srcSet: '/wp-content/uploads/2026/11/TheClearing-House.jpg 1024w',
          },
          [
            'We provide clear performance insight and measurable ROI through open, accurate and timely reporting. Engagement is tracked in real time during the event, followed by clear, actionable post‑event reporting and open‑book pricing, so value and results are always visible.',
          ],
        ),
        panel(
          'Responsible partnerships designed for long‑term value',
          {
            src: '/wp-content/uploads/2026/03/Sponsorship-4-1024x681.jpg',
            alt: 'Mastercard advertising',
            width: '1024',
            height: '681',
            srcSet: '/wp-content/uploads/2026/03/Sponsorship-4-1024x681.jpg 1024w',
          },
          [
            'We prioritise responsible partnerships, circular design principles, and measurable sustainability outcomes. Through TRACE, every element of sponsorship is assessed, accountable, and aligned with wider event sustainability goals.',
          ],
        ),
      ],
    },
    workGrid: {
      id: 'block-69c5283fe2838',
      backgroundColor: '#05010f',
      description: [
        {
          type: 'heading',
          level: 2,
          align: 'center',
          children: [
            {
              type: 'span',
              color: '#f2c418',
              children: [{ type: 'strong', children: ['Case studies'] }],
            },
          ],
        },
      ],
      initialCategory: 'sponsorship-activation',
      filterSectors: [],
      filters: pickWorkFilters(['sponsorship-activation']),
      initialItems: [
        {
          slug: 'denza-rpo-80th-anniversary-gala',
          title: 'Denza Sponsorship',
          cardImage: '/wp-content/uploads/2026/03/Denza3-1024x789.jpg',
          cardAlt: 'Denza launch event',
        },
        {
          slug: 'sibos-sponsorship',
          title: 'Sibos Sponsorship',
          cardImage: '/wp-content/uploads/2026/03/Sponsorship_4-1024x789.jpg',
          cardAlt: 'Sibos outdoor sponsorship',
        },
        {
          slug: 'cisco-world-of-solutions-sponsorship',
          title: 'Cisco World of Solutions – Sponsorship',
          cardImage: '/wp-content/uploads/2026/03/Cisco_Sponsorship6-1024x789.jpg',
          cardAlt: 'Cisco sponsorship',
        },
        {
          slug: 'later-life-lending-summit-sponsorship',
          title: 'Later Life Lending Summit – Sponsorship',
          cardImage: '/wp-content/uploads/2026/03/LLLS4-1024x789.jpg',
          cardAlt: 'Later Life Lending Summit',
        },
      ],
    },
    whyChooseHeading: buildWhyChooseHeading('Why Choose Maxx Business Media  for Sponsorship?'),
    whyChooseColumns: buildWhyChooseColumns([
      {
        title: 'Innovation',
        body: 'Creative, data-driven solutions that maximise value for both clients and sponsors.',
      },
      {
        title: 'Transparency',
        body: 'Open-book pricing, clear deliverables, and honest communication at every stage.',
      },
      {
        title: 'Sustainability',
        body: 'A proven track record of delivering responsible, impactful sponsorships that align with your values and goals.',
      },
    ]),
    whyChooseCta: buildWhyChooseCta('block-69ba97c864e58', '50px'),
    highlights: buildHighlights(
      {
        type: 'image',
        src: '/wp-content/uploads/2026/11/SibosSA1.jpg',
        alt: '',
        srcSet: '/wp-content/uploads/2026/11/SibosSA1.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
        parallaxSpeed: '.8',
      },
      [
        'Clear, end to end sponsorship management',
        'Creative, brand aligned activation concepts',
        'Consistent digital and physical sponsor visibility',
        'Transparent asset tracking and communication',
        'Real time performance insight and post event ROI reporting',
        'A human-first approach that builds strong sponsor relationships',
      ],
    ),
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What is sponsorship activation?',
          'Sponsorship activation is the process of bringing sponsorship agreements to life through engaging experiences, content and audience interactions that generate measurable value.',
        ),
        faqItem(
          'How can sponsorship activation increase event ROI?',
          'Effective sponsorship activation improves audience engagement, strengthens brand recall, increases sponsor satisfaction and delivers measurable commercial outcomes.',
        ),
        faqItem(
          'Can Maxx Business Media  help secure event sponsors?',
          'Yes. We support sponsorship strategy, package creation, prospect identification, sales support and sponsor relationship management.',
        ),
        faqItem(
          'What sponsorship activation services do you provide?',
          'Our services include sponsorship strategy, activation planning, creative concepts, sponsor fulfilment, asset management, audience engagement and ROI reporting.',
        ),
        faqItem(
          'Can Maxx Business Media  manage sponsorship rights and fulfilment?',
          'Yes. We can coordinate sponsorship assets, approvals, delivery deadlines, brand requirements and on-site fulfilment, helping organisers and sponsors understand what has been agreed and ensuring commitments are delivered consistently.',
        ),
        faqItem(
          'How do you measure sponsorship success?',
          'We track audience engagement, sponsor visibility, lead generation, commercial performance and brand impact through detailed reporting and analytics.',
        ),
        faqItem(
          'Can sponsorship activations be integrated into conferences and exhibitions?',
          'Yes. We create sponsorship experiences across conferences, exhibitions, live events, hospitality programmes and hybrid environments.',
        ),
        faqItem(
          'Why choose Maxx Business Media  for sponsorship activation?',
          'We combine commercial expertise, creative thinking and operational delivery to create sponsorship programmes that provide meaningful value for sponsors, organisers and audiences.',
        ),
        faqItem(
          'How does Maxx Business Media ’s Human First approach make sponsorship activations more effective?',
          'Our Human First approach begins with the value an activation should create for the audience, not simply the exposure it should generate for the sponsor. By aligning audience needs with sponsor objectives, we create relevant interactions that people choose to engage with, helping build stronger connections, better brand recall and more meaningful results.',
        ),
      ],
    },
    relatedProjects: buildRelatedProjects([
      {
        slug: '',
        title: 'Denza Sponsorship',
        image: '/wp-content/uploads/2026/03/Denza3-2048x1578.jpg',
        alt: 'Denza launch event',
      },
      {
        slug: '',
        title: 'Sibos Sponsorship',
        image: '/wp-content/uploads/2026/03/Sponsorship_4-2048x1578.jpg',
        alt: 'Sibos outdoor sponsorship',
      },
      {
        slug: '',
        title: 'Cisco World of Solutions – Sponsorship',
        image: '/wp-content/uploads/2026/03/Cisco_Sponsorship6-2048x1578.jpg',
        alt: 'Cisco sponsorship',
      },
    ]),
    logoCarousel: buildLogoCarousel("Brands we've worked with"),
  },
};
