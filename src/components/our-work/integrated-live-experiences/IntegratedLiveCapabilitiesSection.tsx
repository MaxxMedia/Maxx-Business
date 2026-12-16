import StackedCardsBlock, { type StackedCardPanel } from '@/components/blocks/StackedCardsBlock';

const INTEGRATED_LIVE_PANELS: StackedCardPanel[] = [
  {
    title: 'Specialised industrial media platforms',
    imageSrc: '/wp-content/uploads/2026/Exhibitions/develop focused.webp',
    imageAlt: 'Industrial media and publishing',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Exhibitions/develop%20focused.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        We develop focused media platforms that serve specific industrial sectors and professional
        communities. Our platforms deliver relevant industry news, technology developments, company
        updates, product information and business insights, helping manufacturers and technology
        providers connect with their target markets.
      </p>
    ),
  },
  {
    title: 'ToolingTrends.com – The tooling industry platform',
    imageSrc: '/wp-content/uploads/2026/Exhibitions/industry Coverage.webp',
    imageAlt: 'Tooling, die and mould manufacturing technology',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Exhibitions/industry%20Coverage.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Industry Coverage:</strong> ToolingTrends.com focuses on dies and moulds, cutting
        tools, tool holders, jigs and fixtures, precision tooling and advanced manufacturing
        technologies.
        <br /> <strong>Company &amp; Product Promotion:</strong> We provide opportunities for tooling
        manufacturers, suppliers and technology providers to showcase their products, capabilities,
        innovations and business developments.
        <br /> <strong>Industry Information:</strong> Through news, articles, product updates and
        company profiles, we help professionals stay informed about developments across the tooling
        ecosystem.
      </p>
    ),
  },
  {
    title: 'MetrologyUpdate.com – Precision measurement and quality',
    imageSrc: '/wp-content/uploads/2026/Exhibitions/Metrology and Measurement.webp',
    imageAlt: 'Precision metrology and industrial measurement',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Exhibitions/Metrology%20and%20Measurement.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Metrology &amp; Measurement:</strong> MetrologyUpdate.com covers coordinate
        measuring machines, dimensional metrology, precision measurement, optical inspection,
        calibration and testing technologies.
        <br /> <strong>Quality &amp; Inspection:</strong> We bring together information on quality
        engineering, industrial inspection, measurement systems and advanced quality assurance
        solutions.
        <br /> <strong>Technology &amp; Industry Updates:</strong> Our platform highlights new
        technologies, company developments, product launches and innovations from the global
        metrology and quality industry.
      </p>
    ),
  },
  {
    title: 'Industrial magazines – Print and digital publishing',
    imageSrc: '/wp-content/uploads/2026/Exhibitions/Industry Publications.webp',
    imageAlt: 'Industrial magazine and publishing',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Exhibitions/Industry%20Publications.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Industry Publications:</strong> We develop specialised magazines and publications
        featuring industrial news, technical articles, company profiles, product innovations and
        market developments.
        <br /> <strong>Editorial Content:</strong> We publish informative industry-focused content
        that highlights manufacturing developments, emerging technologies, business achievements and
        expert perspectives.
        <br /> <strong>Print &amp; Digital Reach:</strong> Our publishing initiatives provide
        businesses with opportunities to communicate with industry professionals through print and
        digital media.
      </p>
    ),
  },
  {
    title: 'Advertising, branding and business promotion',
    imageSrc: '/wp-content/uploads/2026/Exhibitions/Digital Advertising.webp',
    imageAlt: 'Industrial business promotion and marketing',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Exhibitions/Digital%20Advertising.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Digital Advertising:</strong> We offer targeted advertising opportunities across
        our specialised industrial media platforms to help businesses reach relevant professional
        audiences.
        <br /> <strong>Sponsored Content:</strong> Companies can promote their technologies, product
        launches, company achievements and industry expertise through customised editorial-style
        promotional content.
        <br /> <strong>Integrated Media Campaigns:</strong> We combine website advertising, email
        promotions, magazine advertising and digital communication to support business visibility
        and brand awareness.
      </p>
    ),
  },
  {
    title: 'Industry knowledge, networking and market connections',
    imageSrc: '/wp-content/uploads/2026/Exhibitions/Industry Engagement.webp',
    imageAlt: 'Industrial business networking and industry connections',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Exhibitions/Industry%20Engagement.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Industry Engagement:</strong> We connect manufacturers, suppliers, technology
        providers, industry associations and professionals through relevant media and communication
        platforms.
        <br /> <strong>Business Visibility:</strong> Our platforms help companies communicate their
        expertise, strengthen brand recognition and reach potential customers and business partners.
        <br /> <strong>Integrated Media &amp; Events:</strong> By bringing together industrial
        publishing, digital media, exhibitions and conferences, Maxx Business Media creates
        multiple opportunities for businesses to engage with their industries.
      </p>
    ),
  },
];

/** Stacked industrial media capability panels section for `/our-work/integrated-live-experiences`. */
export default function IntegratedLiveCapabilitiesSection() {
  return (
    <StackedCardsBlock
      id="block-69cce372b50b9"
      backgroundColor="#05010f"
      panels={INTEGRATED_LIVE_PANELS}
    />
  );
}
