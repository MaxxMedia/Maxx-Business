import StackedCardsBlock, { type StackedCardPanel } from '@/components/blocks/StackedCardsBlock';

const EXHIBITION_PANELS: StackedCardPanel[] = [
  {
    title: 'End-to-end exhibition planning and organisation',
    imageSrc: '/wp-content/uploads/2026/Networking/Conference Development.webp',
    imageAlt: 'Professional exhibition organisation',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Networking/Conference%20Development.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        From concept development and strategic planning to venue selection, floor plan management,
        exhibitor coordination and on-site execution, we manage every stage of the exhibition
        lifecycle. Our objective is to create professionally organised trade shows that deliver
        measurable business opportunities.
      </p>
    ),
  },
  {
    title: 'Exhibitor acquisition and strategic marketing',
    imageSrc: '/wp-content/uploads/2026/Networking/Exhibitor Acquisition.webp',
    imageAlt: 'Exhibitors showcasing products and technologies',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Networking/Exhibitor%20Acquisition.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Exhibitor Acquisition:</strong> We identify, engage and onboard manufacturers,
        suppliers, technology providers and leading industry brands to build a strong and relevant
        exhibitor base.
        <br /> <strong>Integrated Marketing:</strong> We implement targeted promotional campaigns
        through digital marketing, industry publications, email marketing, social media and
        strategic media partnerships.
        <br /> <strong>Visitor Promotion:</strong> We connect with industry professionals,
        procurement heads, decision-makers, engineers, buyers and business owners to attract quality
        trade visitors.
      </p>
    ),
  },
  {
    title: 'Industry conferences and knowledge platforms',
    imageSrc: '/wp-content/uploads/2026/Networking/concept development.webp',
    imageAlt: 'Industry conference and business networking',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Networking/concept%20development.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Conference Development:</strong> We conceptualise and organise industry-specific
        conferences, technical seminars and knowledge-sharing sessions around emerging technologies
        and business trends.
        <br /> <strong>Expert Speakers &amp; Industry Leaders:</strong> We engage industry experts,
        corporate leaders, technical specialists and institutional representatives to deliver
        valuable insights.
        <br /> <strong>Business Networking:</strong> We facilitate meaningful interactions between
        manufacturers, technology providers, buyers, policymakers and industry stakeholders.
      </p>
    ),
  },
  {
    title: 'Sponsorship, partnerships and business development',
    imageSrc: '/wp-content/uploads/2026/Networking/Sponsorship Development.webp',
    imageAlt: 'Exhibition sponsorship and brand engagement',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Networking/Sponsorship%20Development.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Sponsorship Development:</strong> We create customised sponsorship opportunities
        that help brands strengthen visibility, demonstrate expertise and engage with targeted
        business audiences.
        <br /> <strong>Industry Associations &amp; Partnerships:</strong> We collaborate with trade
        associations, chambers of commerce, industry institutions, government bodies and
        international partners to strengthen event reach and credibility.
        <br /> <strong>International Business Connections:</strong> We facilitate cross-border
        industry participation, international exhibitor representation and business networking
        opportunities.
      </p>
    ),
  },
  {
    title: 'Exhibition operations and event management',
    imageSrc: '/wp-content/uploads/2026/Networking/team-coordinates.webp',
    imageAlt: 'Exhibition operations and event management',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Networking/team-coordinates.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        Our team coordinates venue operations, exhibition infrastructure, exhibitor services,
        registrations, visitor management, technical requirements and on-site execution. We focus
        on delivering seamless event experiences for exhibitors, sponsors, speakers and visitors.
      </p>
    ),
  },
  {
    title: 'Industry media and year-round engagement',
    imageSrc: '/wp-content/uploads/2026/Networking/industry-focused.webp',
    imageAlt: 'Industry media and business communication',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Networking/industry-focused.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        Through our industry-focused media platforms and publications, we extend engagement beyond
        the exhibition floor. We connect businesses with relevant industry information, market
        developments, technology updates and promotional opportunities throughout the year.
      </p>
    ),
  },
];

/** Stacked exhibition capability panels section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsCapabilitiesSection() {
  return (
    <StackedCardsBlock
      id="block-69cce565cf0dc"
      backgroundColor="#05010f"
      panels={EXHIBITION_PANELS}
    />
  );
}
