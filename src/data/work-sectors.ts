import type { FaqAccordionBlockProps, FaqItem } from '@/components/blocks/FaqAccordionBlock';
import type { WorkGridBlockProps } from '@/components/blocks/WorkGridBlock';
import type {
  HeroBannerProps,
  InlineNode,
  MasonryImageGridProps,
  RichNode,
  ServiceGridBlockProps,
  ServiceGridItem,
} from '@/lib/block-types';
import { WORK_CATEGORY_FILTERS } from '@/data/shared';
import { pickWorkFilters } from '@/data/our-work';

export type WorkSectorSlug =
  | 'financial-services'
  | 'defence-and-aerospace'
  | 'automotive'
  | 'pharmaceutical'
  | 'technology';

export interface WorkSectorPageData {
  hero: HeroBannerProps;
  services: ServiceGridBlockProps;
  workGrid: WorkGridBlockProps;
  masonryGallery?: MasonryImageGridProps;
  faq: FaqAccordionBlockProps;
}

function pNodes(text: string): RichNode[] {
  return [{ type: 'p', children: [text] }];
}

function sectorServiceCard(title: string, bullets: InlineNode[][]): ServiceGridItem {
  return {
    content: [
      {
        type: 'heading',
        level: 5,
        children: [
          {
            type: 'span',
            color: '#ffffff',
            children: [
              {
                type: 'strong',
                children: [{ type: 'span', color: '#fffff', children: [title] }],
              },
            ],
          },
        ],
      },
      {
        type: 'list',
        items: bullets.map((children) => [{ type: 'p', children }]),
      },
    ],
  };
}

function faqItem(question: string, answer: string | InlineNode[]): FaqItem {
  return {
    question,
    answer: [
      {
        type: 'p',
        children: typeof answer === 'string' ? [answer] : answer,
      },
    ],
  };
}

export const WORK_SECTORS: Record<WorkSectorSlug, WorkSectorPageData> = {
  'financial-services': {
    hero: {
      id: 'block-696e663bd1ea1',
      aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
      image: {
        src: '/wp-content/uploads/2026/03/Swift_Sibos_012.jpg',
        alt: 'Swift stand at Sibos',
        width: '2072',
        height: '1596',
        srcSet: '/wp-content/uploads/2026/03/Swift_Sibos_012.jpg 2072w',
        sizes: '100vw',
      },
      overlayOpacity: 0.7,
      wideCol: true,
      heading: { level: 2, text: 'Financial Services' },
    },
    services: {
      id: 'block-69ba84042fa07',
      heading: 'Financial services event management, conferences and forums that build trust',
      headingColor: '#ffffff',
      intro: pNodes(
        'We help global banks, payment companies and fintechs convene their most important conversations, securely, accessibly and at scale. From C‑suite forums and investor summits to global industry conferences, we design content‑rich programmes, craft environments that invite dialogue, and orchestrate seamless production across exhibitions, conferences and events. Our approach is human‑first, expertly simple, and focused on measurable outcomes. ',
      ),
      items: [
        sectorServiceCard('What we deliver', [
          ['Flagship forums, leadership summits and investor events'],
          ['Branded environments for global exhibitions and conferences'],
          ['Networking and hospitality that strengthen connections'],
          ['Secure registration, data stewardship and compliant audience journeys'],
        ]),
        sectorServiceCard('How we work', [
          [
            'Our ',
            { type: 'a', href: '/our-approach', children: ['Proven Process'] },
            ' guides every project to success',
          ],
          ['Disciplined delivery ensures seamless, governed execution'],
          ['Sustainability and accessibility run through every decision'],
          ['Transparent reporting and open‑book processes'],
        ]),
        sectorServiceCard('Outcomes that matter', [
          ['Stronger stakeholder relationships and reputation'],
          ['Higher quality conversations and investor confidence'],
          ['Sponsor value proven by data, not just visibility'],
        ]),
      ],
    },
    workGrid: {
      id: 'block-696e663bd202b',
      backgroundColor: '#05010f',
      heading: 'Financial Services Event Management',
      description: pNodes(
        'Our work across financial services brings complex ideas, stakeholder needs and high‑value conversations into clear, confident and well‑structured experiences. These examples highlight how we support global banks, payment companies and fintechs in creating secure, insight‑rich events that build trust and deliver measurable value.',
      ),
      initialCategory: 'all',
      filterSectors: ['35'],
      filters: WORK_CATEGORY_FILTERS,
      initialItems: [
        {
          slug: 'sibos',
          title: 'Sibos',
          cardImage: '/wp-content/uploads/2026/11/Sibos26_7-1024x789.jpg',
          cardAlt: '',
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
          slug: 'pri-in-person-conference',
          title: 'PRI in Person – Conference',
          cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-1024x789.jpg',
          cardAlt: 'PRI-in-Person Conference',
        },
        {
          slug: 'sibos-frankfurt',
          title: 'Sibos',
          cardImage: '/wp-content/uploads/2026/03/EXStage-1024x789.jpg',
          cardAlt: 'Sibos exhibitor stage',
        },
        {
          slug: 'societe-generale',
          title: 'Société Générale',
          cardImage: '/wp-content/uploads/2025/10/Societe-Generale-3-1024x789.jpg',
          cardAlt: 'Société Générale exhibition stand',
        },
        {
          slug: 'sibos-food-hall-closing-event',
          title: 'Sibos Food Hall & Closing Event',
          cardImage: '/wp-content/uploads/2026/03/Party-1024x789.jpg',
          cardAlt: 'Sibos closing event',
        },
        {
          slug: 'sibos-sponsorship',
          title: 'Sibos Sponsorship',
          cardImage: '/wp-content/uploads/2026/03/Sponsorship_4-1024x789.jpg',
          cardAlt: 'Sibos outdoor sponsorship',
        },
        {
          slug: 'pri-in-person',
          title: 'PRI in Person',
          cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-1-1024x789.jpg',
          cardAlt: 'PRI in Person',
        },
        {
          slug: 'banco-keve-bci',
          title: 'Banco KEVE & BCI',
          cardImage: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg',
          cardAlt: 'BCI exhibition stand',
        },
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What types of financial services events does Maxx Business Media  deliver?',
          'Maxx Business Media  delivers conferences, leadership summits, investor events, industry forums, fintech events, exhibitions, sponsorship activations and stakeholder engagement programmes for financial institutions, payment providers and fintech organisations. These events are designed to foster meaningful conversations, strengthen relationships and deliver measurable business outcomes.',
        ),
        faqItem(
          'Can Maxx Business Media  manage events for banks, fintechs and financial institutions?',
          'Yes. We help global banks, payment companies, fintech organisations and financial services brands create secure, engaging and professionally managed experiences. Our team delivers conferences, exhibitions and live events that balance regulatory requirements, stakeholder expectations and business objectives.',
        ),
        faqItem(
          'How do you ensure data security and compliance at financial services events?',
          'We implement secure registration processes, controlled data management practices and governed delegate journeys to support compliance requirements. Our structured delivery approach helps financial services organisations manage attendee information responsibly while keeping the attendee experience clear and well managed.',
        ),
        faqItem(
          'Do you organise investor conferences and leadership summits?',
          'Yes. Maxx Business Media  delivers investor events, executive leadership summits, board-level meetings and industry forums that bring together senior decision-makers. We create environments that encourage productive conversations, knowledge sharing and stakeholder engagement while maintaining the professionalism expected within the financial services sector.',
        ),
        faqItem(
          'Can Maxx Business Media  support large-scale financial services conferences?',
          'Yes. We have experience delivering major conferences, forums and exhibitions with complex stakeholder groups, multiple content streams and international audiences. Our integrated approach combines strategy, production, registration, logistics and event technology to support clear, coordinated delivery.',
        ),
        faqItem(
          'What event technology do you provide for financial services events?',
          'We provide registration platforms, attendee management systems, event apps, engagement technology, reporting dashboards and data analytics tools. These solutions help organisations manage audiences securely, improve attendee experiences and gain valuable insights from every event programme.',
        ),
        faqItem(
          'How do you measure the success of a financial services event?',
          'Success is measured against objectives such as audience engagement, stakeholder satisfaction, lead generation, sponsor performance, attendance, business outcomes and post-event feedback. We provide transparent reporting that demonstrates the value delivered by the event programme.',
        ),
        faqItem(
          'Can you help with sponsorship programmes at financial services events?',
          'Yes. We design and deliver sponsorship opportunities that provide clear value for partners, exhibitors and attendees. From sponsorship strategy and activation planning to reporting and fulfilment, we help improve sponsor engagement and demonstrate return on investment.',
        ),
        faqItem(
          'How does Maxx Business Media  support fintech event programmes?',
          'We help fintech organisations create conferences, thought leadership events, exhibitions and customer engagement experiences that showcase innovation, generate industry conversations and connect businesses with target audiences. Our approach combines creativity, technology and operational expertise.',
        ),
        faqItem(
          'Why choose Maxx Business Media  as a financial services event management agency?',
          'Maxx Business Media  combines event expertise with an understanding of the financial services sector. We deliver conferences, forums, exhibitions and stakeholder events that are secure, accessible, strategically aligned and focused on measurable outcomes, helping organisations build trust, strengthen relationships and enhance their reputation.',
        ),
        faqItem(
          'How should financial services organisations choose an event management agency?',
          'Look for relevant sector experience, strong governance, secure audience management, creative and production capability, effective event technology and a proven approach to complex delivery. Maxx Business Media  brings these capabilities together to support banks, fintechs and financial organisations with conferences, exhibitions and stakeholder events designed to create meaningful engagement and measurable impact.',
        ),
        faqItem(
          'How do financial services events help build trust and stakeholder engagement?',
          'Financial services events create opportunities for organisations to share insights, demonstrate thought leadership, engage customers, connect investors and strengthen industry relationships. Well-designed events help organisations build credibility, improve stakeholder confidence and support long-term business growth.',
        ),
        faqItem(
          'How does Maxx Business Media ’s Human First approach improve financial services events?',
          'Our Human First approach focuses on creating trusted, accessible and relevant experiences for customers, investors, partners and employees. We use audience insight to shape clear communications, purposeful content and intuitive event journeys, helping complex financial topics feel easier to understand while supporting the security, governance and professionalism the sector demands.',
        ),
      ],
    },
  },

  'defence-and-aerospace': {
    hero: {
      id: 'block-696e663bd1ea1',
      aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
      image: {
        src: '/wp-content/uploads/2026/08/Aerospace-and-Defence.jpg',
        alt: 'Aerospace and defence events',
        width: '2048',
        height: '1352',
        srcSet: '/wp-content/uploads/2026/08/Aerospace-and-Defence.jpg 2048w',
        sizes: '100vw',
      },
      overlayOpacity: 0.7,
      wideCol: true,
      heading: { level: 1, text: 'Aerospace & Defence Events Agency' },
    },
    services: {
      id: 'block-69ba84042fa07',
      heading: 'Aerospace & Defence Events, Exhibitions and Experiences Built for Complex Environments',
      headingColor: '#ffffff',
      intro: [
        {
          type: 'p',
          children: [
            'From international air shows and defence exhibitions to leadership conferences, VIP hospitality programmes and stakeholder engagement events, we design and deliver Industrial Media & Publishing for the aerospace, defence and aviation sectors worldwide.',
          ],
        },
        {
          type: 'p',
          children: [
            'Our heritage is firmly rooted in aerospace and defence. Originally focused on exhibition stand design and project management, we supported industry-leading organisations at some of the world’s most respected industry events, including Farnborough International Airshow, Paris Air Show, DSEI, IDEX, AUSA and Dubai Airshow.',
          ],
        },
        {
          type: 'p',
          children: [
            'Today, we continue to create powerful human experiences that help aerospace and defence organisations engage customers, partners, stakeholders and decision-makers.',
          ],
        },
      ],
      items: [
        sectorServiceCard('What we deliver', [
          [
            'International air show activations, exhibition booth design and build, chalet & pavilion design, fit out and management',
          ],
          [
            'Leadership conferences, stakeholder engagement events, capability showcases and executive briefings',
          ],
          [
            'VIP hospitality, chalet management, hosted buyer programmes and customer engagement experiences',
          ],
          [
            'Integrated digital solutions including registration, event apps, lead capture, live content and audience engagement',
          ],
        ]),
        sectorServiceCard('How we work', [
          [
            'Simple, human and results-driven agency delivering strategic thinking, creative excellence and flawless execution in complex, security-conscious environments',
          ],
          [
            'Sustainability embedded throughout, from responsible build methodologies and material reuse to measurable carbon reduction initiatives',
          ],
          ['Supported by audited ISO standards and our EcoVadis Silver rating'],
        ]),
        sectorServiceCard('Outcomes that matter', [
          ['Increased engagement with government, military and industry decision-makers'],
          ['Stronger brand presence at major air shows and defence exhibitions'],
          ['Better qualified opportunities, measurable business outcomes and post-event intelligence'],
        ]),
      ],
    },
    workGrid: {
      id: 'block-6a7ed8ce0a5cd',
      backgroundColor: '#05010f',
      heading: 'Aerospace and Defence Event Experience',
      description: pNodes(
        'Our aerospace and defence heritage spans more than two decades of delivering exhibitions, hospitality environments, conferences and stakeholder engagement programmes around the world. From international air shows and defence exhibitions to executive hospitality and temporary pavilion construction, we understand the unique demands of security-conscious, high-profile environments and deliver experiences that engage audiences and drive results.',
      ),
      initialCategory: 'all',
      filterSectors: ['37'],
      filters: pickWorkFilters(['all', 'events', 'exhibitions']),
      initialItems: [
        {
          slug: 'bae-systems-at-dsei',
          title: 'BAE Systems at DSEI',
          cardImage: '/wp-content/uploads/2026/08/BAE-Systems-6-1024x676.jpg',
          cardAlt: '',
        },
        {
          slug: 'mid-year-executive-seminar',
          title: 'Mid-Year Executive Seminar',
          cardImage: '/wp-content/uploads/2026/08/Executive-summit-2-1024x676.jpg',
          cardAlt: '',
        },
        {
          slug: 'bae-systems-farnborough',
          title: 'BAE Systems Farnborough',
          cardImage: '/wp-content/uploads/2026/08/BAE-Systems-1-1024x676.jpg',
          cardAlt: '',
        },
        {
          slug: 'bae-systems-agm',
          title: 'BAE Systems AGM',
          cardImage: '/wp-content/uploads/2026/08/BAE-AGM-2-1024x676.jpg',
          cardAlt: '',
        },
      ],
    },
    masonryGallery: {
      id: 'block-6a731a3421cf5',
      backgroundColor: 'transparent',
      items: [
        {
          side: 'left',
          breakout: true,
          noCaption: true,
          type: 'image',
          src: '/wp-content/uploads/2026/08/aeroplane-office.jpg',
          width: '2528',
          height: '1696',
        },
        {
          side: 'left',
          noCaption: true,
          type: 'image',
          src: '/wp-content/uploads/2026/08/Aerospace-and-defence-2.jpg',
          width: '2048',
          height: '1352',
        },
        {
          side: 'left',
          breakout: true,
          noCaption: true,
          type: 'image',
          src: '/wp-content/uploads/2026/08/Farnboroiugh-Air-Show-2.jpg',
          width: '2048',
          height: '1352',
        },
        {
          side: 'right',
          noCaption: true,
          type: 'image',
          src: '/wp-content/uploads/2026/08/Aerospace-and-defence-3.jpg',
          width: '2048',
          height: '1352',
        },
        {
          side: 'right',
          breakout: true,
          noCaption: true,
          type: 'image',
          src: '/wp-content/uploads/2026/08/Aerospace-and-defence-1.jpg',
          width: '2048',
          height: '1352',
        },
        {
          side: 'right',
          noCaption: true,
          type: 'image',
          src: '/wp-content/uploads/2026/08/Farnborough-Air-Show-1.jpg',
          width: '2048',
          height: '1352',
        },
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What aerospace and defence events does Maxx Business Media  support?',
          'We support international air shows, defence exhibitions, stakeholder engagement programmes, leadership conferences, executive hospitality experiences and product launch events across global markets.',
        ),
        faqItem(
          'Does Maxx Business Media  provide exhibition stand design and build services?',
          'Yes. We provide complete exhibition services including strategy, creative design, project management, production, logistics, build and on-site delivery.',
        ),
        faqItem(
          'Can Maxx Business Media  manage hospitality programmes at international air shows?',
          'Absolutely. Our teams have extensive experience delivering executive hospitality, VIP guest management and customer engagement programmes at major aerospace and defence events.',
        ),
        faqItem(
          'Which aerospace and defence exhibitions has Maxx Business Media  worked at?',
          'Our experience includes Farnborough International Airshow, Paris Air Show, Dubai Airshow, DSEI, IDEX and AUSA, as well as numerous international aerospace and defence programmes.',
        ),
        faqItem(
          'Does Maxx Business Media  support events in high-security and regulated environments?',
          'Yes. Our teams have extensive experience delivering events within highly regulated and security-conscious environments. We understand the planning, logistics, stakeholder management and operational requirements needed to successfully deliver aerospace and defence events while maintaining exceptional attendee experiences.',
        ),
        faqItem(
          'Can Maxx Business Media  manage international air show and exhibition programmes?',
          'Yes. We support organisations exhibiting at major international events. Our services include exhibition stand design and build, hospitality management, delegate registration, event technology and on-site project delivery. Our extensive and trusted global supplier network ensures consistency in quality standards, value and local delivery in line with Maxx Business Media ’s sustainability strategy.',
        ),
        faqItem(
          'Do you have experience in defence industry AGM event management?',
          'Yes. Maxx Business Media  has experience in defence industry AGM event management, delivering high-profile annual general meetings and stakeholder events that require meticulous planning, secure delegate handling and seamless event execution. Our services span venue sourcing, registration, communications, production, content delivery and on-site management, ensuring a professional experience for shareholders, board members and attendees.',
        ),
      ],
    },
  },

  automotive: {
    hero: {
      id: 'block-696e663bd1ea1',
      aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
      image: {
        src: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-2.jpg',
        alt: 'Renault Group Dealer Conference',
        width: '2072',
        height: '1596',
        srcSet: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-2.jpg 2072w',
        sizes: '100vw',
      },
      overlayOpacity: 0.7,
      wideCol: true,
      heading: { level: 1, text: 'Automotive' },
    },
    services: {
      id: 'block-69ba84042fa07',
      heading: 'Automotive events, experiences and exhibitions that move people',
      headingColor: '#ffffff',
      intro: pNodes(
        'From model launches and press drives to dealer conferences and sponsorship activations, we design and deliver Industrial Media & Publishing that put your brand in the driving seat. Our teams combine audience insight, creative direction and meticulous operations to create moments that inform, inspire and convert on the stand, on stage and out on the road. We create powerful human experiences that turn interest into lasting advocacy.',
      ),
      items: [
        sectorServiceCard('What we deliver', [
          ['Product launches, experiential campaigns, press & media activations, ride & drive programmes'],
          ['Dealer network conferences, leadership summits, and training'],
          ['Exhibitions, sponsorship activations, and hospitality environments'],
          ['Integrated digital solutions – registration, apps, live content and test-drive management'],
        ]),
        sectorServiceCard('How we work', [
          [
            'Simple, human and results-driven agency with a delivery built on clear strategy, confident creative and operational excellence',
          ],
          ['Sustainability embedded throughout, from circular build choices to measurable carbon reduction'],
          ['Supported by audited ISO standards and our EcoVadis Silver rating'],
        ]),
        sectorServiceCard('Outcomes that matter', [
          ['Sharper launches and media coverage'],
          ['Higher dealer engagement and learning retention'],
          ['Better qualified leads, clearer ROI, and post‑event insight'],
        ]),
      ],
    },
    workGrid: {
      id: 'block-696e663bd202b',
      backgroundColor: '#05010f',
      heading: 'Automotive Event Agency',
      description: pNodes(
        'Our work in the automotive sector spans product launches, dealer engagement, exhibition programmes and brand‑building experiences across global markets. These projects show how we help automotive brands showcase innovation, deepen customer connection, and bring their stories to life with clarity and impact.',
      ),
      initialCategory: 'all',
      filterSectors: ['38'],
      filters: WORK_CATEGORY_FILTERS,
      initialItems: [
        {
          slug: 'denza-flash-charging-showcase',
          title: 'DENZA Flash Charging Showcase',
          cardImage: '/wp-content/uploads/2026/07/DENZA-Maxx Business Media -Flash-Charging-4-1024x676.jpg',
          cardAlt: 'DENZA cars and a FLASH charger outside',
        },
        {
          slug: 'motability-scheme-live-digital-event-ecosystem',
          title: 'Motability Scheme Live – Digital Event Ecosystem',
          cardImage:
            '/wp-content/uploads/2026/06/Motability-Scheme-Live-Digital-Event-Ecosystem-1-1024x676.jpg',
          cardAlt: 'Someone using a laptop to register for event tickets for Motability Scheme Live',
        },
        {
          slug: 'renault-pro-conference',
          title: 'Renault Pro+ Conference',
          cardImage: '/wp-content/uploads/2026/06/Renault-Pro-Conference1-1024x676.jpg',
          cardAlt: 'Renault Pro Conference',
        },
        {
          slug: 'renault-at-commercial-vehicle-show',
          title: 'Renault at Commercial Vehicle Show',
          cardImage: '/wp-content/uploads/2026/05/Renault-CV-Show-1-1024x676.jpg',
          cardAlt: 'A van at the CV show in Birmigham',
        },
        {
          slug: 'denza-rpo-80th-anniversary-gala',
          title: 'Denza Sponsorship',
          cardImage: '/wp-content/uploads/2026/03/Denza3-1024x789.jpg',
          cardAlt: 'Denza launch event',
        },
        {
          slug: 'motability-scheme-live',
          title: 'Motability Scheme Live',
          cardImage: '/wp-content/uploads/2025/09/MotabilitySchemeLive-1024x576.jpg',
          cardAlt: 'Motability Scheme Live event',
        },
        {
          slug: 'renault-group-uk-dealer-conference',
          title: 'Renault Group Dealer Conference',
          cardImage: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-6-1024x789.jpg',
          cardAlt: 'Renault Group Dealer Conference',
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
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What automotive events does Maxx Business Media  deliver?',
          'We deliver product launches, media events, press drives, dealer conferences, exhibitions, ride and drive programmes, training events and sponsorship activations.',
        ),
        faqItem(
          'Can Maxx Business Media  manage vehicle launch events?',
          'Yes. We deliver automotive product launches, media experiences and customer engagement programmes across the UK and internationally.',
        ),
        faqItem(
          'Do you provide test drive and ride and drive event management?',
          'Yes. We manage route planning, vehicle logistics, registration, safety procedures, guest management and event operations for ride and drive programmes.',
        ),
        faqItem(
          'How do you manage safety and risk at automotive events?',
          'We incorporate detailed planning, route assessment, vehicle logistics, guest communications, operational procedures and on-site coordination into automotive event delivery. Requirements are agreed with each client and adapted to the vehicles, venue, audience and event format.',
        ),
        faqItem(
          'How does Maxx Business Media  support automotive brands?',
          'We help automotive brands engage media, dealers, customers and stakeholders through strategic events, exhibitions, experiential campaigns and integrated digital solutions.',
        ),
        faqItem(
          'Can Maxx Business Media  manage media, dealer and customer registration for automotive events?',
          'Yes. We can create tailored registration and communication journeys for different audience groups, supporting invitations, attendance management, schedules, guest information and on-site check-in for media, dealers, customers and internal stakeholders.',
        ),
        faqItem(
          'Can Maxx Business Media  deliver automotive exhibitions and trade show activations?',
          'Yes. We design and manage exhibition stands, hospitality environments, sponsorship activations and visitor engagement programmes at leading automotive events.',
        ),
        faqItem(
          'Do you have experience working with automotive manufacturers?',
          'Yes. Our experience includes supporting automotive brands with launches, dealer engagement, exhibitions, conference programmes and experiential events.',
        ),
        faqItem(
          'Why choose Maxx Business Media  as an automotive event agency?',
          'We combine automotive sector experience with creative expertise, event technology and specialist delivery to create experiences that drive awareness, engagement and advocacy.',
        ),
        faqItem(
          'How does Maxx Business Media ’s Human First approach improve automotive events?',
          'Our Human First approach designs the experience around the needs of drivers, customers, retailers, media and other audience groups. From registration and communications to vehicle interactions, route planning and on-site support, we make each touchpoint clear, accessible and relevant while helping people connect with the vehicle and the brand.',
        ),
      ],
    },
  },

  pharmaceutical: {
    hero: {
      id: 'block-696e663bd1ea1',
      aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
      image: {
        src: '/wp-content/uploads/2026/03/RCOG.jpg',
        alt: 'RCOG',
        width: '2000',
        height: '1334',
        srcSet: '/wp-content/uploads/2026/03/RCOG.jpg 2000w',
        sizes: '100vw',
      },
      overlayOpacity: 0.5,
      wideCol: true,
      heading: { level: 2, text: 'Pharmaceutical & Healthcare' },
    },
    services: {
      id: 'block-69ba84042fa07',
      heading: 'Pharmaceutical and healthcare congress experiences that put people first',
      headingColor: '#ffffff',
      intro: pNodes(
        'Whether it’s a global congress, symposia, exhibition or brand activations, we bring scientific accuracy, compliance discipline and human design together. We shape clear content pathways, accessible environments and efficient operations, so HCPs, patients and partners get exactly what they need, without friction.',
      ),
      items: [
        sectorServiceCard('What we deliver', [
          ['Exhibitions and global congress programmes'],
          ['Exhibition stand feature areas and brand events'],
          ['Event technology, data capture and compliant journeys (HCP/non‑HCP)'],
          ['Sustainability planning and circular build strategies'],
        ]),
        sectorServiceCard('How we work', [
          [
            'Simplifying complexity through cohesive visitor journeys tailored to scientific, clinical and patient audiences',
          ],
          ['Evidence-led content pathways delivered with ISO-aligned processes and strict compliance standards'],
          ['Sustainability reporting and transparent governance built in from the outset'],
          ['A commitment to accuracy, accessibility and seamless delivery across every stage of event planning'],
        ]),
        sectorServiceCard('Outcomes that matter', [
          ['Clearer knowledge transfer that helps scientific and clinical audiences engage with confidence'],
          [
            'More qualified interactions and stronger post-event insight through structured data capture and analysis',
          ],
          ['Reduced environmental impact supported by carbon measurement, sustainable design and consistent compliance'],
        ]),
      ],
    },
    workGrid: {
      id: 'block-696e663bd202b',
      backgroundColor: '#05010f',
      heading: 'Pharmaceutical Event Agency',
      description: pNodes(
        'Our work in the pharmaceutical and healthcare sector blends scientific accuracy, compliance, accessibility and clear audience journeys. These case studies show how we support HCPs, patients and partners with carefully crafted congress experiences, exhibitions and medical events that put people first.',
      ),
      initialCategory: 'all',
      filterSectors: ['33'],
      filters: pickWorkFilters(['all', 'exhibitions', 'integrated-live-experiences']),
      initialItems: [
        {
          slug: 'alk-at-eaaci-2026',
          title: 'ALK at EAACI',
          cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Maxx Business Media -6-1024x676.jpg',
          cardAlt: 'ALK Eaaci Rapier Group',
        },
        {
          slug: 'rcog-world-congress-2025',
          title: 'RCOG World Congress 2025',
          cardImage: '/wp-content/uploads/2025/08/RCOG-World-Congress-2025-1-1-1024x576.jpg',
          cardAlt: 'RCOG World Congress',
        },
        {
          slug: 'alk-at-eaaci-2025',
          title: 'ALK at EAACI',
          cardImage: '/wp-content/uploads/2025/07/ALK-4-1024x789.jpg',
          cardAlt: 'ALK exhibition stand',
        },
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What pharmaceutical conferences and events does Maxx Business Media  organise?',
          'Maxx Business Media  organises pharmaceutical conferences, healthcare congresses, advisory boards, investigator meetings, product launches, medical education programmes, internal meetings and stakeholder engagement events for organisations operating across the life sciences sector.',
        ),
        faqItem(
          'Can Maxx Business Media  manage pharmaceutical events in compliance with industry regulations?',
          'Yes. We understand the importance of governance, transparency and compliance within the pharmaceutical sector. Our teams work closely with clients to agree the requirements for each programme and incorporate them into event planning, delegate management, communications, supplier coordination and on-site delivery.',
        ),
        faqItem(
          'Do you organise healthcare professional (HCP) meetings and congresses?',
          'Yes. We support the planning and delivery of conferences, congresses and educational meetings that bring together healthcare professionals, researchers, clinicians and industry stakeholders to share knowledge and best practice.',
        ),
        faqItem(
          'Can Maxx Business Media  deliver international pharmaceutical conferences?',
          'Yes. We manage pharmaceutical and healthcare events across multiple countries, coordinating venues, registration, suppliers, production teams and delegate experiences to support clear, coordinated delivery.',
        ),
        faqItem(
          'How do you manage delegate registration for pharmaceutical conferences?',
          'We provide secure registration platforms, attendee communications, accommodation management, reporting and delegate support services that help streamline the participant journey from invitation through to attendance.',
        ),
        faqItem(
          'What event technology solutions are available for pharmaceutical events?',
          'Our event technology solutions include registration systems, event apps, audience engagement tools, abstract management support, live polling, hybrid meeting platforms and reporting dashboards designed to improve engagement and event performance.',
        ),
        faqItem(
          'Can you support pharmaceutical product launch events?',
          'Yes. We help life sciences organisations deliver product launch meetings, internal communications events, stakeholder briefings and customer engagement programmes that communicate key messages clearly and support business objectives.',
        ),
        faqItem(
          'How do you ensure pharmaceutical conferences are engaging?',
          'We combine strategic content design, audience engagement technology, creative production and carefully planned attendee journeys to ensure delegates remain informed, involved and connected throughout the event.',
        ),
        faqItem(
          'How do you measure the success of a pharmaceutical conference?',
          'Success is measured using attendance data, audience engagement, educational outcomes, stakeholder feedback, event participation, content performance and achievement of strategic objectives.',
        ),
        faqItem(
          'Why choose Maxx Business Media  as a pharmaceutical conference organiser?',
          'Maxx Business Media  combines conference expertise, audience engagement, event technology and robust project management to deliver high-quality pharmaceutical and healthcare events that support learning, collaboration and meaningful stakeholder engagement.',
        ),
        faqItem(
          'What should pharmaceutical companies look for in a conference organiser?',
          'Pharmaceutical organisations should look for proven event expertise, strong governance, experience managing complex stakeholder groups, effective event technology, international delivery capability and a clear focus on measurable outcomes. Maxx Business Media  brings all of these capabilities together within a single integrated delivery team.',
        ),
        faqItem('How do pharmaceutical events improve stakeholder engagement?', [
          'Pharmaceutical conferences and meetings provide opportunities to share research, communicate developments, support education, encourage collaboration and strengthen relationships between healthcare professionals, researchers, industry experts and wider stakeholder communities.',
          { type: 'strong', children: [{ type: 'br' }, ' '] },
        ]),
        faqItem(
          'How does Maxx Business Media ’s Human First approach support pharmaceutical and healthcare events?',
          'Our Human First approach puts the needs of delegates, healthcare professionals and wider stakeholder groups at the centre of every decision. We combine clear communication, thoughtful attendee journeys, accessible experiences and appropriate technology to help people engage with complex information while maintaining the governance and professionalism these events require.',
        ),
      ],
    },
  },

  technology: {
    hero: {
      id: 'block-696e663bd1ea1',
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
      heading: { level: 2, text: 'Technology' },
    },
    services: {
      id: 'block-69ba84042fa07',
      heading: 'Technology conferences and events that turn adoption into advocacy',
      headingColor: '#ffffff',
      intro: pNodes(
        'For developer conferences, partner ecosystems, product demos and showcase labs, we translate complex technology into experiences people can grasp, enjoy and champion. We plan the content architecture, design intuitive spaces, and integrate digital tools into sessions, demos and data flow as one. We create powerful human experiences that help communities learn, connect and build.',
      ),
      items: [
        sectorServiceCard('What we deliver', [
          ['Developer and partner conferences, tech forums, summits and roadshows'],
          ['Demo zones, hands‑on labs, sandboxes and certification hubs'],
          ['Keynote stagecraft, content design and live/broadcast production'],
          ['Event tech stack includes registration, apps, personal schedules, real‑time analytics'],
        ]),
        sectorServiceCard('How we work', [
          ['Clarity over jargon'],
          ['Fast decisions, solid governance'],
          ['Sustainable choices measured and reported'],
          ['Global associate network gives you scale without complexity'],
        ]),
        sectorServiceCard('Outcomes that matter', [
          ['Higher session satisfaction and dwell time'],
          ['Stronger community engagement and NPS'],
          ['Clear product education metrics that support adoption'],
        ]),
      ],
    },
    workGrid: {
      id: 'block-696e663bd202b',
      backgroundColor: '#05010f',
      heading: 'Technology Events Agency',
      description: pNodes(
        'Our work in the technology sector turns complex products, ecosystems and communities into human-first experiences that inform, energise and scale. These projects demonstrate how we help tech brands connect with developers, partners and customers through clear storytelling and seamless digital integration.',
      ),
      initialCategory: 'all',
      filterSectors: ['36'],
      filters: pickWorkFilters([
        'all',
        'conferences',
        'exhibitions',
        'integrated-live-experiences',
        'sponsorship-activation',
      ]),
      initialItems: [
        {
          slug: 'cisco-live-world-of-solutions',
          title: 'Cisco Live World of Solutions',
          cardImage: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg',
          cardAlt: 'Exhibition stands at Cisco World of Solutions',
        },
        {
          slug: 'jabra-at-integrated-systems-europe-ise',
          title: 'Jabra at Integrated Systems Europe (ISE)',
          cardImage: '/wp-content/uploads/2026/04/Jabra-3-1024x789.jpg',
          cardAlt: 'Jabra exhibition stand',
        },
        {
          slug: 'cisco-world-of-solutions-live-theatres',
          title: 'Cisco World of Solutions – Live Theatres',
          cardImage: '/wp-content/uploads/2026/03/Cisco-Theatres-6-1024x789.jpg',
          cardAlt: 'Cisco Event Theatres',
        },
        {
          slug: 'cisco-world-of-solutions-sponsorship',
          title: 'Cisco World of Solutions – Sponsorship',
          cardImage: '/wp-content/uploads/2026/03/Cisco_Sponsorship6-1024x789.jpg',
          cardAlt: 'Cisco sponsorship',
        },
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        faqItem(
          'What types of technology events does Maxx Business Media  deliver?',
          'Maxx Business Media  delivers technology conferences, user events, partner summits, product launches, industry forums, exhibitions, customer events and experiential brand activations. We help technology organisations bring complex innovations to life through engaging experiences that connect with customers, partners and stakeholders.',
        ),
        faqItem(
          'Can Maxx Business Media  manage global technology conferences and events?',
          'Yes. We manage technology events across the UK and internationally, supporting clients with event strategy, venue sourcing, registration, production, content delivery, audience engagement and logistics for programmes of all sizes',
        ),
        faqItem(
          'How do you help technology companies launch new products?',
          'We create launch experiences that showcase innovation, build excitement and generate engagement. From launch strategy and creative concepts to live production, demonstrations and audience engagement, we help technology brands make product announcements clear, engaging and relevant.',
        ),
        faqItem(
          'What event technology solutions do you provide?',
          'We provide registration platforms, event apps, audience engagement tools, lead capture systems, reporting dashboards, hybrid event technology and data analytics solutions that enhance attendee experiences and provide valuable event insights.',
        ),
        faqItem(
          'Can Maxx Business Media  deliver hybrid and virtual technology events?',
          'Yes. We combine physical events with digital experiences including live streaming, virtual content delivery, networking tools and on-demand access, helping technology organisations reach global audiences.',
        ),
        faqItem(
          'How do you simplify complex technology topics for event audiences?',
          'Our creative, content and production teams help translate complex products, services and technical concepts into engaging presentations, demonstrations and experiences that are easy for audiences to understand and remember.',
        ),
        faqItem(
          'Do you organise technology exhibitions and trade show activations?',
          'Yes. We design and deliver exhibition stands, interactive demonstrations, experiential activations and engagement programmes that help technology brands attract visitors and generate meaningful business conversations.',
        ),
        faqItem(
          'How do you measure the success of a technology event?',
          'Success is measured through attendance, audience engagement, lead generation, content participation, networking activity, sponsor performance and post-event feedback, ensuring events deliver against business objectives.',
        ),
        faqItem(
          'Why choose Maxx Business Media  as a technology event agency?',
          'Maxx Business Media  combines strategic thinking, creative expertise, event technology and specialist delivery to help technology brands engage audiences, demonstrate innovation and achieve measurable business outcomes.',
        ),
        faqItem(
          'How should I choose an event agency for a technology conference or product launch?',
          'Look for an agency with relevant sector experience, strong creative and technical capabilities, robust project management and evidence that it can deliver the required format and scale. Maxx Business Media  brings these disciplines together to create technology conferences, exhibitions and launch events focused on audience engagement and measurable business outcomes.',
        ),
        faqItem(
          'How does Maxx Business Media ’s Human First approach shape technology events?',
          'Our Human First approach ensures technology supports the experience rather than becoming the experience. We start with the needs, behaviours and expectations of the audience, then use creative thinking, content and technology to make complex ideas easier to understand, interactions more intuitive and every touchpoint more meaningful.',
        ),
      ],
    },
  },
};
