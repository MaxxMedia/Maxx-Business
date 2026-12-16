import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const INTEGRATED_LIVE_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is Maxx Business Media’s Industrial Media & Publishing division?',
    answer: (
      <p>
        Our Industrial Media &amp; Publishing division connects manufacturing, engineering, tooling,
        and metrology communities year-round through specialised digital portals, print and digital
        magazines, and exhibition show dailies. By integrating ToolingTrends.com,
        MetrologyUpdate.com, and Maxx Industrial Magazines with DIEMEX and IndiaMetExpo, we deliver
        authoritative B2B editorial and targeted industry reach.
      </p>
    ),
  },
  {
    question: 'Which sectors do ToolingTrends.com and MetrologyUpdate.com cover?',
    answer: (
      <p>
        ToolingTrends.com covers dies and moulds, cutting tools, tool holders, jigs and fixtures,
        precision tooling, and advanced manufacturing technologies. MetrologyUpdate.com focuses on
        coordinate measuring machines, dimensional metrology, precision measurement, optical
        inspection, calibration, and industrial quality assurance systems.
      </p>
    ),
  },
  {
    question: 'What publishing and promotional formats does Maxx Business Media offer?',
    answer: (
      <p>
        We offer technical articles, company profiles, product spotlights, digital banner
        advertising, targeted B2B email newsletters, sponsored editorial features, print and digital
        editions of Maxx Industrial Magazines, and official show dailies published across DIEMEX and
        IndiaMetExpo.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media measure media and campaign performance?',
    answer: (
      <p>
        We track audience reach, article and product spotlight engagement, newsletter clicks,
        advertiser lead enquiries, and exhibition-linked campaign visibility, providing clear
        reporting and insights to help B2B brands evaluate commercial impact.
      </p>
    ),
  },
  {
    question: 'How do Industrial Media & Publishing connect with DIEMEX and IndiaMetExpo?',
    answer: (
      <p>
        Our publications and digital portals operate hand-in-hand with DIEMEX and IndiaMetExpo,
        building pre-show awareness, capturing live on-floor product launches and interviews in show
        dailies, and sustaining post-show buyer engagement throughout the year.
      </p>
    ),
  },
  {
    question: 'Why choose Maxx Business Media for Industrial Media & Publishing?',
    answer: (
      <p>
        B2B manufacturers and technology providers choose Maxx Business Media because we unite
        specialised industrial editorial, verified manufacturing audiences, digital promotion, and
        live trade exhibition ecosystems under one dedicated team.
      </p>
    ),
  },
  {
    question: 'Can companies feature product launches and technical case studies?',
    answer: (
      <p>
        Yes. Exhibitors, sponsors, and industrial brands can showcase new machine tools, tooling
        innovations, metrology equipment, and application case studies across ToolingTrends.com,
        MetrologyUpdate.com, Maxx Industrial Magazines, and our targeted newsletters.
      </p>
    ),
  },
  {
    question: 'How do Maxx Business Media’s platforms support B2B lead generation?',
    answer: (
      <p>
        By placing your brand in front of procurement heads, toolroom engineers, quality managers,
        OEM buyers, and plant decision-makers across search-indexed portals, newsletters, and print
        magazines, our media channels drive qualified visibility and direct business enquiries.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media’s industry-focused approach shape our publishing?',
    answer: (
      <p>
        Our audience-first editorial approach starts with what manufacturing engineers, buyers, and
        partners need to evaluate and adopt, connecting technical reporting, digital portals, and
        live trade show programmes into one cohesive B2B ecosystem.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/integrated-live-experiences`. */
export default function IntegratedLiveFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={INTEGRATED_LIVE_FAQ_ITEMS} />;
}
