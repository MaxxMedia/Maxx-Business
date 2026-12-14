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
          '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5.jpg 2072w, /wp-content/uploads/2026/Events/Corporate Events.webp 1024w',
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
    introColumns: buildIntroColumns(
      'Creating Impactful Events. Delivering Meaningful Experiences.',
      [
        {
          type: 'p',
          children: [
            {
              type: 'strong',
              children: [
                'Successful events bring people, businesses and ideas together. They create opportunities to build relationships, exchange knowledge, strengthen brands and drive business growth.',
              ],
            },
          ],
        },
        {
          type: 'p',
          children: [
            'Maxx Business Media specialises in planning and organising professional corporate events, industry conferences, business summits, award ceremonies and networking programmes. We combine strategic planning, industry understanding and professional event execution to deliver engaging and purposeful experiences.',
          ],
        },
      ],
    ),

    stackedCards: {
      id: 'block-69cce629d1452',
      backgroundColor: '#05010f',
      panels: [
        panel(
          'End-to-end event planning and management',
          {
            src: '/wp-content/uploads/2026/Events/manage.webp',
            alt: 'Corporate event and hospitality management',
            width: '1024',
            height: '676',
            srcSet:
              '/wp-content/uploads/2026/Events/manage.webp 1024w, /wp-content/uploads/2026/Events/manage.webp 2048w',
          },
          [
            'We manage every stage of an event, from concept development and planning to venue coordination, programme management, production and on-site execution. Whether it is a corporate gathering, industry conference, business summit, award ceremony or product launch, we focus on delivering professionally organised events that achieve their objectives.',
          ],
        ),

        panel(
          'Corporate events and business conferences',
          {
            src: '/wp-content/uploads/2026/Events/Corporate Events.webp',
            alt: 'Corporate event and professional gathering',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Events/Corporate Events.webp 1024w',
          },
          [
            { type: 'strong', children: ['Corporate Events:'] },
            ' We organise corporate meetings, business gatherings, annual celebrations, leadership events and company milestone programmes.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Conferences & Summits:'] },
            ' We conceptualise and manage industry conferences, technical seminars, business forums and knowledge-sharing platforms featuring industry experts and thought leaders.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Product Launches & Brand Events:'] },
            ' We create professionally managed launch events, brand presentations and promotional programmes that help businesses introduce products, technologies and innovations.',
          ],
        ),

        panel(
          'Awards, recognition and industry networking',
          {
            src: '/wp-content/uploads/2026/Events/develop sponsorship.webp',
            alt: 'Business event and industry networking',
            width: '1024',
            height: '789',
            srcSet:
              '/wp-content/uploads/2026/Events/develop sponsorship.webp 1024w',
          },
          [
            { type: 'strong', children: ['Awards & Recognition:'] },
            ' We organise award ceremonies and recognition programmes that celebrate business excellence, technological innovation and outstanding industry achievements.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Business Networking:'] },
            ' We create platforms for business leaders, manufacturers, suppliers, buyers and professionals to connect and explore collaboration opportunities.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['VIP & Guest Management:'] },
            ' We coordinate invitations, speaker arrangements, guest registration and hospitality for dignitaries, industry leaders and special invitees.',
          ],
        ),

        panel(
          'Event production and operational management',
          {
            src: '/wp-content/uploads/2026/Events/Venue and Logistics.webp',
            alt: 'Professional event production and management',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Events/Venue and Logistics.webp 1024w',
          },
          [
            { type: 'strong', children: ['Venue & Logistics:'] },
            ' We coordinate venue selection, event layouts, registrations, hospitality, catering and supplier arrangements.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Technical Production:'] },
            ' We coordinate staging, audio-visual systems, lighting, presentations, branding and event technology.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['On-site Event Execution:'] },
            ' Our team oversees event setup, programme schedules, speaker coordination, guest services and operational requirements to ensure seamless delivery.',
          ],
        ),

        panel(
          'Marketing, promotion and audience engagement',
          {
            src: '/wp-content/uploads/2026/Events/support events.webp',
            alt: 'Corporate event audience engagement',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Events/support events.webp 1024w',
          },
          [
            'We support events with integrated promotional strategies through digital marketing, email campaigns, social media, industry publications and media partnerships. Our focus is on reaching the right audience, encouraging participation and maximising event visibility and engagement.',
          ],
        ),

        panel(
          'Sponsorship and strategic partnerships',
          {
            src: '/wp-content/uploads/2026/Events/develop sponsorship.webp',
            alt: 'Corporate sponsorship and business partnerships',
            width: '1024',
            height: '789',
            srcSet:
              '/wp-content/uploads/2026/Events/develop sponsorship.webp 1024w',
          },
          [
            'We develop sponsorship opportunities and strategic partnerships that connect brands with relevant business audiences. From sponsorship planning and partner coordination to brand visibility and promotional integration, we help organisations maximise their participation and engagement.',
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
            '/wp-content/uploads/2026/07/DENZA-Rapiergroup-Flash-Charging-4-1024x676.jpg',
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
        title: 'Expertise & Experience',
        body: 'Our understanding of diverse industries and business sectors enables us to organise focused exhibitions, conferences and public events that bring the right audiences, businesses and opportunities together.',
      },
      {
        title: 'Industry Relationships',
        body: 'We build lasting relationships with exhibitors, sponsors, industry associations, partners and stakeholders through transparent communication, professional service and a commitment to delivering value.',
      },
      {
        title: 'Innovation & Impact',
        body: 'We combine strategic planning, effective marketing and innovative event concepts to create engaging platforms that showcase businesses, encourage collaboration and generate meaningful business opportunities.',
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
        'Exhibition planning, strategy and professional trade show management',
        'Conference, summit and industry forum organisation',
        'Exhibitor acquisition, stall booking and exhibitor management',
        'Sponsorship development, brand partnerships and activation',
        'Visitor promotion, audience development and digital marketing',
        'Industry networking, B2B meetings and business matchmaking',
        'Consumer exhibitions, fitness festivals, food festivals and dog shows',

      ],
    ),

    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What event management services does Maxx Business Media provide?',
          'Maxx Business Media provides professional event management services covering event conceptualisation, planning, venue coordination, programme development, production, registrations, logistics, hospitality, marketing and on-site execution. We manage events from initial planning through successful completion.',
        ),
        faqItem(
          'What types of events does Maxx Business Media organise?',
          'We organise a wide range of professional and business events, including corporate events, industry conferences, business summits, technical seminars, workshops, product launches, award ceremonies, networking programmes and corporate gatherings.',
        ),
        faqItem(
          'Does Maxx Business Media organise industrial and manufacturing conferences?',
          'Yes. We specialise in industry-focused events that bring together manufacturers, technology providers, engineers, industry experts, business leaders and institutional representatives. Our conferences and summits provide platforms for knowledge exchange, technology discussions and business networking.',
        ),
        faqItem(
          'Can Maxx Business Media manage events from concept to execution?',
          'Yes. We provide end-to-end event management, including concept development, budgeting, venue selection, event planning, speaker coordination, sponsorship management, technical production, guest registration and on-site operations.',
        ),
        faqItem(
          'Does Maxx Business Media organise award ceremonies and recognition programmes?',
          'Yes. We organise award ceremonies and industry recognition programmes that celebrate business excellence, technological innovation, outstanding achievements and contributions to industry development. Our services include award programme planning, nominations, jury coordination, sponsorship and ceremony management.',
        ),
        faqItem(
          'Can Maxx Business Media arrange speakers, industry experts and VIP guests?',
          'We coordinate speaker invitations, industry expert participation, session planning, VIP invitations and guest management based on the event theme, audience and objectives. We work with relevant industry professionals, corporate representatives and institutional stakeholders to develop meaningful programmes.',
        ),
        faqItem(
          'Does Maxx Business Media provide event sponsorship opportunities?',
          'Yes. We develop customised sponsorship packages for corporate events, conferences, summits and award programmes. Opportunities may include presenting sponsorship, title sponsorship, knowledge partnerships, speaking opportunities, exhibition presence and brand visibility, depending on the event.',
        ),
        faqItem(
          'How does Maxx Business Media promote corporate events and conferences?',
          'We implement integrated promotional campaigns through digital marketing, email marketing, social media, industry publications, media partnerships, association networks and direct industry outreach. Our objective is to attract relevant participants and maximise event visibility and engagement.',
        ),
        faqItem(
          'How far in advance should I contact Maxx Business Media for event management?',
          'We recommend contacting our team as early as possible, particularly for large conferences, business summits and award ceremonies. Early planning provides sufficient time for venue selection, budgeting, speaker confirmation, sponsorship acquisition, marketing and operational coordination. We also evaluate projects with shorter lead times depending on their scope and feasibility.',
        ),
        faqItem(
          'Does Maxx Business Media manage event registrations and delegate coordination?',
          'Yes. We coordinate participant registrations, delegate communications, invitation management, attendance tracking, event check-in and on-site guest assistance. The specific registration and technology solutions are selected according to the event requirements.',
        ),
        faqItem(
          'How does Maxx Business Media ensure successful event execution?',
          'We follow a structured event management process involving detailed planning, clear responsibilities, supplier coordination, programme scheduling, operational supervision and on-site management. Our focus is on delivering well-organised events that meet client expectations and business objectives.',
        ),
        faqItem(
          'How does Maxx Business Media measure event success?',
          'We assess event performance through participation and attendance, audience engagement, delegate feedback, sponsor visibility, business networking outcomes and achievement of the event objectives. These insights help identify improvements and opportunities for future editions.',
        ),
        faqItem(
          'Does Maxx Business Media collaborate with industry associations and corporate partners?',
          'Yes. We collaborate with industry associations, chambers of commerce, educational institutions, technical organisations, corporate companies and media partners to develop conferences, seminars, business forums and other industry initiatives.',
        ),
        faqItem(
          'Can Maxx Business Media organise customised events for companies?',
          'Yes. We develop customised event solutions based on individual business requirements, target audiences, objectives, budgets and preferred formats. Companies can approach us for corporate meetings, product launches, annual events, conferences, dealer meets and special business programmes.',
        ),
        faqItem(
          'What information should I provide when enquiring about event management?',
          'A preliminary brief should include the type of event, objectives, proposed date, preferred location, expected number of participants, target audience and approximate budget. If the event concept or requirements are not yet finalised, our team can help develop the initial plan and recommend suitable approaches.',
        ),
        faqItem(
          'How can I enquire about event management services from Maxx Business Media?',
          'You can contact Maxx Business Media through the enquiry form or contact details on our website. Our team will discuss your event requirements, understand your objectives and provide an appropriate proposal covering the scope of services, planning approach and estimated costs.',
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
        image: '/wp-content/uploads/2026/07/DENZA-Rapiergroup-Flash-Charging-4.jpg',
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
    introColumns: buildIntroColumns('Where Industry Leaders Meet, Ideas Evolve and Business Moves Forward.', [
      {
        type: 'p',
        children: [
          {
            type: 'span',
            color: '#e6e6e7',
            children: [
              {
                type: 'strong',
                children: ['Bringing the right people, knowledge and opportunities together.'],
              },
            ],
          },
        ],
      },
      {
        type: 'p',
        children: [
          'Maxx Business Media creates industry-focused conferences and summits that connect business leaders, technology experts and decision-makers. Our platforms encourage knowledge exchange, showcase emerging trends and foster meaningful industry connections.',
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
            src: '/wp-content/uploads/2026/conference/concept development.webp',
            alt: 'PRI-in-Person Conference',
            width: '1024',
            height: '789',
            srcSet:
              '/wp-content/uploads/2026/conference/concept development.webp 1024w',
          },
          [
            'From concept development and programme planning to speaker coordination, delegate management, sponsorship and on-site execution, we manage every aspect of conference organisation. Whether it is an industry summit, technical conference or business forum, we ensure a seamless experience that encourages knowledge sharing, networking and meaningful engagement.',
          ],
        ),
        panel(
          'Strategic Planning, Content & Event Execution',
          {
            src: '/wp-content/uploads/2026/conference/Strategic Planning.webp',
            alt: 'PRI in Person',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/conference/Strategic Planning.webp 1024w',
          },
          [
            { type: 'strong', children: ['Strategic Planning:'] },
            ' We build a conference strategy around your objectives, audience and brand, informed by insight and responsible practice.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Content & Programme Development:'] },
            ' We curate relevant topics, engaging sessions and informative programmes, bringing together industry experts and thought leaders to share knowledge and insights.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Creative & Event Design:'] },
            ' We develop compelling event themes, professional stage designs and engaging event environments that enhance the delegate experience and create a strong visual identity.',
          ],
        ),
        panel(
          'Seamless logistics and delegate experience',
          {
            src: '/wp-content/uploads/2026/conference/Event Logistics.webp',
            alt: 'Cisco Event Theatres',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/conference/Event Logistics.webp 1024w',
          },
          [
            { type: 'strong', children: ['Event Logistics:'] },
            ' We coordinate venue arrangements, delegate registration, accommodation, catering, audio-visual requirements and vendor management to ensure smooth and efficient conference operations.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Onsite Management:'] },
            ' Our experienced team oversees venue setup, technical coordination, speaker support, session management and delegate services, ensuring a well-organised and engaging conference experience from start to finish.',
          ],
        ),
        panel(
          'Post-Event Evaluation & Reporting',
          {
            src: '/wp-content/uploads/2026/conference/Event Performance.webp',
            alt: 'PRI in Person',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/conference/Event Performance.webp 1024w',
          },
          [
            { type: 'strong', children: ['Event Performance:'] },
            ' We assess conference performance through delegate participation, audience engagement, speaker feedback and sponsor interactions to understand the overall impact of the event.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Insights & Follow-Up:'] },
            ' We review outcomes, share key highlights and identify opportunities to improve future editions, ensuring continuous growth and greater value for participants, exhibitors and sponsors.',
          ],
        ),
        panel(
          'Sustainable Event Practices',
          {
            src: '/wp-content/uploads/2026/conference/promote.webp',
            alt: 'Cisco Event Theatres',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/conference/promote.webp 1024w',
          },
          [
            'We promote responsible resource utilisation, waste reduction and the use of reusable materials across our exhibitions and conferences. By adopting practical, environmentally conscious measures in event planning, production and execution, we strive to minimise environmental impact and encourage sustainable industry practices.',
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
          cardImage: '/wp-content/uploads/2026/conference/concept development.webp',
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
        title: 'Expertise & Experience',
        body: 'Our understanding of diverse industries and business sectors enables us to organise focused exhibitions, conferences and public events that bring the right audiences, businesses and opportunities together.',
      },
      {
        title: 'Industry Relationships',
        body: 'We build lasting relationships with exhibitors, sponsors, industry associations, partners and stakeholders through transparent communication, professional service and a commitment to delivering value.',
      },
      {
        title: 'Innovation & Impact',
        body: 'We combine strategic planning, effective marketing and innovative event concepts to create engaging platforms that showcase businesses, encourage collaboration and generate meaningful business opportunities.',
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
        'Exhibition planning, strategy and professional trade show management',
        'Conference, summit and industry forum organisation',
        'Exhibitor acquisition, stall booking and exhibitor management',
        'Sponsorship development, brand partnerships and activation',
        'Visitor promotion, audience development and digital marketing',
        'Industry networking, B2B meetings and business matchmaking',
        'Consumer exhibitions, fitness festivals, food festivals and dog shows',
      ],

    ),
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What does Maxx Business Media do?',
          'Maxx Business Media is an exhibition, conference and media organisation specialising in B2B trade shows, industry conferences, business summits and consumer events. We create platforms that connect businesses, showcase innovations and generate business opportunities.',
        ),
        faqItem(
          'What types of exhibitions does Maxx Business Media organise?',
          'We organise industry-specific exhibitions and trade shows covering manufacturing, engineering, tooling, metrology, precision measurement and other industrial sectors, connecting manufacturers, suppliers, technology providers and buyers.',
        ),
        faqItem(
          'Does Maxx Business Media organise conferences and summits?',
          'Yes. We organise industry-focused conferences, technical summits and business forums that bring together industry leaders, experts, decision-makers and professionals for knowledge sharing, networking and collaboration.',
        ),
        faqItem(
          'How can companies participate in your exhibitions?',
          'Companies can participate as exhibitors by booking exhibition space, showcasing their products and technologies, and connecting with potential customers and business partners. Contact our team for exhibitor details, floor plans and participation packages.',
        ),
        faqItem(
          'Does Maxx Business Media offer sponsorship opportunities?',
          'Yes. We offer customised sponsorship opportunities across our exhibitions, conferences and festivals. Packages can include brand visibility, event branding, speaking opportunities, promotional activities and direct audience engagement.',
        ),
        faqItem(
          'How can visitors attend your exhibitions and events?',
          'Visitors can register through the respective event websites. Our exhibitions and conferences welcome industry professionals, manufacturers, buyers, decision-makers, students and other relevant audiences, depending on the event.',
        ),
        faqItem(
          'Does Maxx Business Media organise consumer events and festivals?',
          'Yes. In addition to B2B exhibitions and conferences, we organise consumer-focused events such as fitness festivals, food festivals, dog shows and lifestyle events that bring brands and communities together.',
        ),
        faqItem(
          'How can companies become partners or associates?',
          'We welcome collaborations with industry associations, government organisations, media partners, technology providers and business networks. Contact us to explore partnership, promotional and collaboration opportunities.',
        ),
        faqItem(
          'Where does Maxx Business Media organise events?',
          'We organise exhibitions, conferences and festivals across India, bringing together businesses, industry professionals, exhibitors and visitors from different regions and international markets.',
        ),
        faqItem(
          'How can I contact Maxx Business Media?',
          'You can reach our team through the Contact Us page on our website for exhibition participation, sponsorship enquiries, visitor information, partnerships and other business enquiries.',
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
      heading: { level: 2, text: 'Industrial Media & Publishing' },
    },

    displayText: {
      id: 'block-6a68c8b54a0d0',
      content: [{ type: 'p', children: ['Industrial Media & Publishing'] }],
    },

    introColumns: buildIntroColumns(
      'Informing Industries. Connecting Businesses. Driving Growth.',
      [
        {
          type: 'p',
          children: [
            {
              type: 'strong',
              children: [
                'Industry-focused media plays an important role in connecting businesses, sharing knowledge, showcasing innovations and keeping professionals informed about changing technologies and market developments.',
              ],
            },
          ],
        },
        {
          type: 'p',
          children: [
            'Maxx Business Media develops specialised industrial media platforms and publications that serve the manufacturing, engineering, tooling and metrology sectors. Through our digital platforms, industry magazines and targeted communication channels, we help businesses reach relevant audiences and strengthen their industry presence.',
          ],
        },
      ],
    ),

    stackedCards: {
      id: 'block-69cce372b50b9',
      backgroundColor: '#05010f',
      panels: [
        panel(
          'Specialised industrial media platforms',
          {
            src: '/wp-content/uploads/2026/Exhibitions/develop focused.webp',
            alt: 'Industrial media and publishing',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Exhibitions/develop focused.webp 1024w',
          },
          [
            'We develop focused media platforms that serve specific industrial sectors and professional communities. Our platforms deliver relevant industry news, technology developments, company updates, product information and business insights, helping manufacturers and technology providers connect with their target markets.',
          ],
        ),

        panel(
          'ToolingTrends.com – The tooling industry platform',
          {
            src: '/wp-content/uploads/2026/Exhibitions/industry Coverage.webp',
            alt: 'Tooling, die and mould manufacturing technology',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Exhibitions/industry Coverage.webp 1024w',
          },
          [
            { type: 'strong', children: ['Industry Coverage:'] },
            ' ToolingTrends.com focuses on dies and moulds, cutting tools, tool holders, jigs and fixtures, precision tooling and advanced manufacturing technologies.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Company & Product Promotion:'] },
            ' We provide opportunities for tooling manufacturers, suppliers and technology providers to showcase their products, capabilities, innovations and business developments.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Industry Information:'] },
            ' Through news, articles, product updates and company profiles, we help professionals stay informed about developments across the tooling ecosystem.',
          ],
        ),

        panel(
          'MetrologyUpdate.com – Precision measurement and quality',
          {
            src: '/wp-content/uploads/2026/Exhibitions/Metrology and Measurement.webp',
            alt: 'Precision metrology and industrial measurement',
            width: '1024',
            height: '789',
            srcSet:
              '/wp-content/uploads/2026/Exhibitions/Metrology and Measurement.webp 1024w, /wp-content/uploads/2026/Exhibitions/Metrology and Measurement.webp 2048w',
          },
          [
            { type: 'strong', children: ['Metrology & Measurement:'] },
            ' MetrologyUpdate.com covers coordinate measuring machines, dimensional metrology, precision measurement, optical inspection, calibration and testing technologies.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Quality & Inspection:'] },
            ' We bring together information on quality engineering, industrial inspection, measurement systems and advanced quality assurance solutions.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Technology & Industry Updates:'] },
            ' Our platform highlights new technologies, company developments, product launches and innovations from the global metrology and quality industry.',
          ],
        ),

        panel(
          'Industrial magazines – Print and digital publishing',
          {
            src: '/wp-content/uploads/2026/Exhibitions/Industry Publications.webp',
            alt: 'Industrial magazine and publishing',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Exhibitions/Industry Publications.webp 1024w',
          },
          [
            { type: 'strong', children: ['Industry Publications:'] },
            ' We develop specialised magazines and publications featuring industrial news, technical articles, company profiles, product innovations and market developments.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Editorial Content:'] },
            ' We publish informative industry-focused content that highlights manufacturing developments, emerging technologies, business achievements and expert perspectives.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Print & Digital Reach:'] },
            ' Our publishing initiatives provide businesses with opportunities to communicate with industry professionals through print and digital media.',
          ],
        ),

        panel(
          'Advertising, branding and business promotion',
          {
            src: '/wp-content/uploads/2026/Exhibitions/Digital Advertising.webp',
            alt: 'Industrial business promotion and marketing',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Exhibitions/Digital Advertising.webp 1024w',
          },
          [
            { type: 'strong', children: ['Digital Advertising:'] },
            ' We offer targeted advertising opportunities across our specialised industrial media platforms to help businesses reach relevant professional audiences.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Sponsored Content:'] },
            ' Companies can promote their technologies, product launches, company achievements and industry expertise through customised editorial-style promotional content.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Integrated Media Campaigns:'] },
            ' We combine website advertising, email promotions, magazine advertising and digital communication to support business visibility and brand awareness.',
          ],
        ),

        panel(
          'Industry knowledge, networking and market connections',
          {
            src: '/wp-content/uploads/2026/Exhibitions/Industry Engagement.webp',
            alt: 'Industrial business networking and industry connections',
            width: '1024',
            height: '576',
            srcSet: '/wp-content/uploads/2026/Exhibitions/Industry Engagement.webp 1024w',
          },
          [
            { type: 'strong', children: ['Industry Engagement:'] },
            ' We connect manufacturers, suppliers, technology providers, industry associations and professionals through relevant media and communication platforms.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Business Visibility:'] },
            ' Our platforms help companies communicate their expertise, strengthen brand recognition and reach potential customers and business partners.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Integrated Media & Events:'] },
            ' By bringing together industrial publishing, digital media, exhibitions and conferences, Maxx Business Media creates multiple opportunities for businesses to engage with their industries.',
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
        title: 'Expertise & Experience',
        body: 'Our understanding of diverse industries and business sectors enables us to organise focused exhibitions, conferences and public events that bring the right audiences, businesses and opportunities together.',
      },
      {
        title: 'Industry Relationships',
        body: 'We build lasting relationships with exhibitors, sponsors, industry associations, partners and stakeholders through transparent communication, professional service and a commitment to delivering value.',
      },
      {
        title: 'Innovation & Impact',
        body: 'We combine strategic planning, effective marketing and innovative event concepts to create engaging platforms that showcase businesses, encourage collaboration and generate meaningful business opportunities.',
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
        'Exhibition planning, strategy and professional trade show management',
        'Conference, summit and industry forum organisation',
        'Exhibitor acquisition, stall booking and exhibitor management',
        'Sponsorship development, brand partnerships and activation',
        'Visitor promotion, audience development and digital marketing',
        'Industry networking, B2B meetings and business matchmaking',
        'Consumer exhibitions, fitness festivals, food festivals and dog shows',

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
          'Can Industrial Media & Publishing include digital and hybrid elements?',
          'Yes. We combine physical events with digital platforms, event apps, live streaming, audience engagement tools and data analytics to extend reach and support engagement.',
        ),
        faqItem(
          'Why choose Maxx Business Media  for Industrial Media & Publishing?',
          'Clients choose Maxx Business Media  because we bring strategy, creativity, technology and delivery together under one team, ensuring consistency, efficiency and measurable results.',
        ),
        faqItem(
          'How does Maxx Business Media  manage an integrated live experience from brief to delivery?',
          'We bring strategy, creative, production, technology and logistics together within one coordinated project team. This creates clear accountability, consistent decision-making and a connected attendee journey from initial planning through to post-event evaluation.',
        ),
        faqItem(
          'How do Industrial Media & Publishing improve audience engagement?',
          'Industrial Media & Publishing create connected journeys across every touchpoint, helping audiences engage more deeply with content, brands and experiences before, during and after the event.',
        ),
        faqItem(
          'How does Maxx Business Media ’s Human First approach shape Industrial Media & Publishing?',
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
          '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg 2072w, /wp-content/uploads/2026/Networking/Sponsorship Development.webp 1024w',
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

    introColumns: buildIntroColumns(
      'Creating Business Platforms. Connecting Industries.',
      [
        {
          type: 'p',
          children: [
            {
              type: 'strong',
              children: [
                'Exhibitions are powerful business platforms that bring industries together, showcase innovations, facilitate meaningful connections and create new market opportunities.',
              ],
            },
          ],
        },
        {
          type: 'p',
          children: [
            'With extensive experience in B2B media, trade exhibitions and industry engagement, Maxx Business Media specialises in organising professional exhibitions, international trade shows and industry-focused conferences that connect manufacturers, technology providers, buyers and business leaders.',
          ],
        },
      ],
    ),

    stackedCards: {
      id: 'block-69cce565cf0dc',
      backgroundColor: '#05010f',
      panels: [
        panel(
          'End-to-end exhibition planning and organisation',
          {
            src: '/wp-content/uploads/2026/Networking/Conference Development.webp',
            alt: 'Professional exhibition organisation',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Networking/Conference Development.webp 1024w',
          },
          [
            'From concept development and strategic planning to venue selection, floor plan management, exhibitor coordination and on-site execution, we manage every stage of the exhibition lifecycle. Our objective is to create professionally organised trade shows that deliver measurable business opportunities.',
          ],
        ),

        panel(
          'Exhibitor acquisition and strategic marketing',
          {
            src: '/wp-content/uploads/2026/Networking/Exhibitor Acquisition.webp',
            alt: 'Exhibitors showcasing products and technologies',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Networking/Exhibitor Acquisition.webp 1024w',
          },
          [
            { type: 'strong', children: ['Exhibitor Acquisition:'] },
            ' We identify, engage and onboard manufacturers, suppliers, technology providers and leading industry brands to build a strong and relevant exhibitor base.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Integrated Marketing:'] },
            ' We implement targeted promotional campaigns through digital marketing, industry publications, email marketing, social media and strategic media partnerships.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Visitor Promotion:'] },
            ' We connect with industry professionals, procurement heads, decision-makers, engineers, buyers and business owners to attract quality trade visitors.',
          ],
        ),

        panel(
          'Industry conferences and knowledge platforms',
          {
            src: '/wp-content/uploads/2026/Networking/concept development.webp',
            alt: 'Industry conference and business networking',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Networking/concept development.webp 1024w',
          },
          [
            { type: 'strong', children: ['Conference Development:'] },
            ' We conceptualise and organise industry-specific conferences, technical seminars and knowledge-sharing sessions around emerging technologies and business trends.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Expert Speakers & Industry Leaders:'] },
            ' We engage industry experts, corporate leaders, technical specialists and institutional representatives to deliver valuable insights.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Business Networking:'] },
            ' We facilitate meaningful interactions between manufacturers, technology providers, buyers, policymakers and industry stakeholders.',
          ],
        ),

        panel(
          'Sponsorship, partnerships and business development',
          {
            src: '/wp-content/uploads/2026/Networking/Sponsorship Development.webp',
            alt: 'Exhibition sponsorship and brand engagement',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Networking/Sponsorship Development.webp 1024w',
          },
          [
            { type: 'strong', children: ['Sponsorship Development:'] },
            ' We create customised sponsorship opportunities that help brands strengthen visibility, demonstrate expertise and engage with targeted business audiences.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['Industry Associations & Partnerships:'] },
            ' We collaborate with trade associations, chambers of commerce, industry institutions, government bodies and international partners to strengthen event reach and credibility.',
            { type: 'br' },
            ' ',
            { type: 'strong', children: ['International Business Connections:'] },
            ' We facilitate cross-border industry participation, international exhibitor representation and business networking opportunities.',
          ],
        ),

        panel(
          'Exhibition operations and event management',
          {
            src: '/wp-content/uploads/2026/Networking/team-coordinates.webp',
            alt: 'Exhibition operations and event management',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Networking/team-coordinates.webp 1024w',
          },
          [
            'Our team coordinates venue operations, exhibition infrastructure, exhibitor services, registrations, visitor management, technical requirements and on-site execution. We focus on delivering seamless event experiences for exhibitors, sponsors, speakers and visitors.',
          ],
        ),

        panel(
          'Industry media and year-round engagement',
          {
            src: '/wp-content/uploads/2026/Networking/industry-focused.webp',
            alt: 'Industry media and business communication',
            width: '1024',
            height: '789',
            srcSet: '/wp-content/uploads/2026/Networking/industry-focused.webp 1024w',
          },
          [
            'Through our industry-focused media platforms and publications, we extend engagement beyond the exhibition floor. We connect businesses with relevant industry information, market developments, technology updates and promotional opportunities throughout the year.',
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
          cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Rapiergroup-6-1024x676.jpg',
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
          cardImage: '/wp-content/uploads/2026/Networking/Sponsorship Development.webp',
          cardAlt: 'BCI exhibition stand',
        },
        {
          slug: 'alk-at-eaaci-2025',
          title: 'ALK at EAACI',
          cardImage: '/wp-content/uploads/2026/Networking/concept development.webp',
          cardAlt: 'ALK exhibition stand',
        },
      ],
    },
    whyChooseHeading: buildWhyChooseHeading('Why choose Maxx Business Media ?'),
    whyChooseColumns: buildWhyChooseColumns([
      {
        title: 'Expertise & Experience',
        body: 'Our understanding of diverse industries and business sectors enables us to organise focused exhibitions, conferences and public events that bring the right audiences, businesses and opportunities together.',
      },
      {
        title: 'Industry Relationships',
        body: 'We build lasting relationships with exhibitors, sponsors, industry associations, partners and stakeholders through transparent communication, professional service and a commitment to delivering value.',
      },
      {
        title: 'Innovation & Impact',
        body: 'We combine strategic planning, effective marketing and innovative event concepts to create engaging platforms that showcase businesses, encourage collaboration and generate meaningful business opportunities.',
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
        'Exhibition planning, strategy and professional trade show management',
        'Conference, summit and industry forum organisation',
        'Exhibitor acquisition, stall booking and exhibitor management',
        'Sponsorship development, brand partnerships and activation',
        'Visitor promotion, audience development and digital marketing',
        'Industry networking, B2B meetings and business matchmaking',
        'Consumer exhibitions, fitness festivals, food festivals and dog shows',
      ],
    ),

    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What does Maxx Business Media do?',
          'Maxx Business Media is a B2B exhibition organiser, conference organiser and industrial media company. We specialise in organising industry-focused trade exhibitions, international business events, technical conferences and industry networking platforms that connect manufacturers, suppliers, technology providers and business professionals.',
        ),
        faqItem(
          'What types of exhibitions does Maxx Business Media organise?',
          'We organise specialised B2B trade exhibitions and industry-focused events across manufacturing, engineering, tooling, die and mould, metrology, precision measurement and other industrial sectors. Our exhibitions provide platforms for companies to showcase products, introduce technologies and develop new business opportunities.',
        ),
        faqItem(
          'Does Maxx Business Media organise international exhibitions?',
          'Yes. We develop exhibitions with international participation and work towards connecting Indian manufacturers and technology providers with global companies, suppliers, buyers and industry professionals. We also facilitate international exhibitor participation through industry networks and strategic partnerships.',
        ),
        faqItem(
          'Does Maxx Business Media organise conferences and industry summits?',
          'Yes. We conceptualise and organise industry-specific conferences, technical seminars, knowledge-sharing sessions and business summits. These platforms bring together industry leaders, technical experts, corporate representatives and institutional stakeholders to discuss emerging technologies, market developments and industry opportunities.',
        ),
        faqItem(
          'How can companies participate as exhibitors?',
          'Companies interested in exhibiting can contact our team to receive event information, exhibition space details, floor plans, participation rates and booking procedures. Our team assists exhibitors throughout the booking process and coordinates their participation before and during the exhibition.',
        ),
        faqItem(
          'Does Maxx Business Media offer exhibition sponsorship opportunities?',
          'Yes. We develop customised sponsorship and brand partnership opportunities for companies looking to strengthen their industry presence, showcase expertise and connect with targeted business audiences. Sponsorship benefits may include brand visibility, exhibition presence, conference participation, speaking opportunities and promotional exposure, depending on the event and sponsorship package.',
        ),
        faqItem(
          'Who visits Maxx Business Media exhibitions?',
          'Our exhibitions are designed for relevant B2B audiences, including manufacturers, industrial buyers, procurement professionals, engineers, plant heads, business owners, technology specialists, consultants, distributors, OEMs and decision-makers. Visitor profiles vary depending on the industry and theme of each exhibition.',
        ),
        faqItem(
          'How does Maxx Business Media promote its exhibitions?',
          'We use integrated marketing and visitor promotion strategies, including digital advertising, search engine marketing, email campaigns, social media, industry publications, media partnerships, association networks and direct industry outreach to reach relevant exhibitors and trade visitors.',
        ),
        faqItem(
          'Does Maxx Business Media collaborate with industry associations and institutions?',
          'Yes. We work with industry associations, trade bodies, chambers of commerce, educational institutions, technical organisations and other industry stakeholders to develop meaningful partnerships, expand event reach and encourage greater industry participation.',
        ),
        faqItem(
          'Does Maxx Business Media publish industrial magazines and digital content?',
          'Yes. Through our industrial media initiatives, we provide industry news, technology updates, company developments, product information and business communication platforms. Our media activities help manufacturers and technology providers improve brand visibility and connect with relevant industry audiences.',
        ),
        faqItem(
          'Can companies advertise and promote their products through Maxx Business Media?',
          'Yes. We offer industry-focused promotional opportunities through our media platforms, publications, digital channels, exhibitions and event partnerships. Businesses can connect with us to explore advertising, brand promotion, product launches and customised marketing opportunities.',
        ),
        faqItem(
          'How can I become a partner or supporting association for an exhibition?',
          'Industry associations, chambers of commerce, institutions and professional organisations can collaborate with us as supporting associations, knowledge partners or strategic partners. Such collaborations help promote industry participation, knowledge exchange and business networking.',
        ),
        faqItem(
          'Where can I find information about upcoming exhibitions and events?',
          'You can visit the Maxx Business Media website and our individual event websites for information about upcoming exhibitions, conferences, dates, venues, exhibitor participation, sponsorship opportunities and visitor registration.',
        ),
        faqItem(
          'How can I contact Maxx Business Media for business enquiries?',
          'For exhibitor enquiries, sponsorship proposals, media partnerships, advertising opportunities, event collaborations and general business enquiries, please contact our team through the contact details and enquiry forms available on the Maxx Business Media website.',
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
        image: '/wp-content/uploads/2026/06/ALK-EAACI-Rapiergroup-6.jpg',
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

      heading: { level: 2, text: 'Sponsorship & Brand Partnerships' },
    },
    displayText: {
      id: 'block-6a68c9afea12a',
      content: [{ type: 'p', children: ['Sponsorship & Brand Partnerships'] }],
    },
    introColumns: buildIntroColumns('Building Partnerships. Creating Brand Visibility.', [
      {
        type: 'p',
        children: [
          {
            type: 'strong',
            children: [
              'Meaningful sponsorship opportunities that connect brands with the right industries, decision-makers and business audiences.',
            ],
          },
        ],
      },
      {
        type: 'p',
        children: [
          'Maxx Business Media offers sponsorship and brand partnership opportunities across its industrial exhibitions, conferences, summits and industry initiatives. We work with companies to identify suitable platforms and develop sponsorship packages that support their marketing, branding and business objectives.',
        ],
      },
      {
        type: 'p',
        children: [
          'From title and presenting sponsorships to conference sessions, exhibition branding and promotional partnerships, we help sponsors strengthen their industry presence and build valuable connections with manufacturers, technology providers, buyers and industry professionals.',
        ],
      },
    ]),
    stackedCards: {
      id: 'block-69cce6f705fe7',
      backgroundColor: '#05010f',
      panels: [
        panel(
          'Sponsorship strategy and customised packages',
          {
            src: '/wp-content/uploads/2026/sponsorship/sponsorship activation 1.webp',
            alt: 'Sponsorship strategy and customised packages',
            width: '2072',
            height: '1596',
            srcSet: '/wp-content/uploads/2026/sponsorship/sponsorship activation 1.webp 2072w',
          },
          [
            'We develop sponsorship opportunities based on each event’s theme, audience profile and commercial objectives. From presenting and title sponsorships to platinum, gold, silver and supporting partner packages, we offer options suited to different marketing goals and investment levels.',
          ],
        ),
        panel(
          'Exhibition and event brand visibility',
          {
            src: '/wp-content/uploads/2026/sponsorship/sponsorship activation 2.webp',
            alt: 'Event sponsorship branding',
            width: '2072',
            height: '1596',
            srcSet: '/wp-content/uploads/2026/sponsorship/sponsorship activation 2.webp 2072w',
          },
          [
            'We provide sponsors with opportunities to showcase their brands through event signage, entrance branding, stage backdrops, exhibition areas, registration zones, delegate materials, digital platforms and other promotional touchpoints.',
          ],
        ),
        panel(
          'Conference and summit sponsorships',
          {
            src: '/wp-content/uploads/2026/sponsorship/sponsorship activation 3.webp',
            alt: 'Conference sponsorship',
            width: '2072',
            height: '1596',
            srcSet: '/wp-content/uploads/2026/sponsorship/sponsorship activation 3.webp 2072w',
          },
          [
            'Our conference and summit sponsorship opportunities help brands engage directly with industry professionals and decision-makers. Options may include keynote and session sponsorships, speaker opportunities, panel participation, technical presentations, knowledge partnerships and delegate engagement.',
          ],
        ),
        panel(
          'Marketing, media and promotional partnerships',
          {
            src: '/wp-content/uploads/2026/sponsorship/sponsorship activation 4.webp',
            alt: 'Marketing, media and promotional partnerships',
            width: '2072',
            height: '1596',
            srcSet: '/wp-content/uploads/2026/sponsorship/sponsorship activation 4.webp 2072w',
          },
          [
            'We extend sponsor visibility through event websites, email campaigns, social media promotions, digital advertisements, industry magazines and specialised platforms such as ToolingTrends.com and MetrologyUpdate.com. These channels help sponsors maintain visibility before, during and after an event.',
          ],
        ),
        panel(
          'Industry partnerships and audience engagement',
          {
            src: '/wp-content/uploads/2026/sponsorship/sponsorship activation 5.webp',
            alt: 'Industry brand partnership',
            width: '2072',
            height: '1596',
            srcSet: '/wp-content/uploads/2026/sponsorship/sponsorship activation 5.webp 2072w',
          },
          [
            'We collaborate with industry associations, technical institutions, media organisations and corporate partners to create relevant sponsorship opportunities. Our focus is on connecting sponsors with targeted business audiences, facilitating industry engagement and building lasting professional relationships.',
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
        title: 'Industry Relevance',
        body: 'We create meaningful opportunities that connect brands with the right industries, business audiences and decision-makers.',
      },
      {
        title: 'Commitment & Accountability',
        body: 'We believe in clear communication, transparent sponsorship packages, defined deliverables and professional execution at every stage.',
      },
      {
        title: 'Long-Term Partnerships',
        body: 'We build lasting relationships with exhibitors, sponsors, industry associations and business partners to support mutual growth and industry development.als.',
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
        'Customised sponsorship packages aligned with brand objectives',
        'Brand visibility across exhibitions, conferences and summits',
        'Integrated digital, print and on-site promotional opportunities',
        'Conference branding, sponsor displays and event recognition',
        'Targeted engagement with industry professionals and decision-makers',
        'Professional sponsor coordination and transparent deliverables',
      ],
    ),

    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What sponsorship opportunities does Maxx Business Media offer?',
          'Maxx Business Media offers sponsorship opportunities across industrial exhibitions, conferences, business summits, awards and industry initiatives. These may include title sponsorship, presenting sponsorship, platinum, gold, silver and supporting partner packages.',
        ),
        faqItem(
          'What is a presenting sponsor?',
          'A presenting sponsor receives prominent brand recognition and association with an event. Depending on the package, benefits may include presenting sponsor status, logo visibility across key event promotions, branding at the venue and recognition during conference sessions and ceremonies.',
        ),
        faqItem(
          'What is the difference between presenting, title and platinum sponsorship?',
          'These categories represent different levels of event association and brand visibility. The benefits depend on the event and sponsorship structure. Presenting or title sponsorship generally offers a prominent association with the event, while platinum sponsorship provides a high level of visibility and promotional benefits.',
        ),
        faqItem(
          'Can sponsorship packages be customised?',
          'Yes. We can discuss customised sponsorship packages based on your company’s marketing objectives, target audience, preferred promotional opportunities and sponsorship budget.',
        ),
        faqItem(
          'What branding benefits are available to sponsors?',
          'Depending on the sponsorship package, benefits may include event website branding, digital promotions, email campaigns, social media visibility, exhibition signage, stage backdrops, delegate materials and sponsor recognition at the venue.',
        ),
        faqItem(
          'Can companies sponsor conference sessions and technical presentations?',
          'Yes. Opportunities may include keynote sessions, conference tracks, panel discussions, technical presentations, knowledge partnerships and delegate engagement, subject to the event programme and agreed sponsorship package.',
        ),
        faqItem(
          'How does sponsorship help companies reach their target audience?',
          'Sponsorship provides opportunities to connect with manufacturers, engineers, industry professionals, technology providers, buyers and decision-makers. It helps companies build brand awareness, strengthen industry relationships and promote their products and solutions.',
        ),
        faqItem(
          'Does Maxx Business Media provide digital and media promotion for sponsors?',
          'Yes. Depending on the package, sponsor visibility can be extended through event websites, email campaigns, social media, ToolingTrends.com, MetrologyUpdate.com and our industrial magazine platforms.',
        ),
        faqItem(
          'How can a company become an event sponsor?',
          'Companies interested in sponsorship can contact Maxx Business Media with their marketing objectives and preferred event. Our team will share the available sponsorship opportunities, package details, benefits and commercial terms.',
        ),
        faqItem(
          'Can sponsors participate in more than one Maxx Business Media event?',
          'Yes. Companies can explore sponsorship opportunities across multiple exhibitions and industry events. We can discuss suitable combined or customised partnership proposals based on event relevance and availability.',
        ),
        faqItem(
          'How can I get the sponsorship proposal and pricing?',
          'Please contact Maxx Business Media with your company details and sponsorship interests. Our team will share the relevant event profile, audience information, sponsorship benefits and available packages.',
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
