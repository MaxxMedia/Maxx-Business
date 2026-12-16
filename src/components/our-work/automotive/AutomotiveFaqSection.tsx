import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const AUTOMOTIVE_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does Maxx Business Media support the automotive manufacturing sector?',
    answer: (
      <p>
        We organise B2B exhibitions, technical conferences and buyer-supplier forums including
        DIEMEX and IndiaMetExpo, connecting automotive OEMs, Tier-1 component suppliers, die &amp;
        mould makers, stamping specialists and metrology providers.
      </p>
    ),
  },
  {
    question: 'What automotive technologies are showcased at DIEMEX and IndiaMetExpo?',
    answer: (
      <p>
        Exhibitors showcase plastic injection moulds, high-pressure die-casting dies, sheet metal
        stamping and press tools, EV battery enclosure tooling, CNC machining, hot runner systems,
        coordinate measuring machines (CMM), 3D scanning and automated quality inspection systems.
      </p>
    ),
  },
  {
    question: 'Where are your automotive tooling and metrology exhibitions held?',
    answer: (
      <p>
        DIEMEX 2027 (March 24–26, 2027) and IndiaMetExpo 2027 (May 13–15, 2027) take place at the
        Auto Cluster Exhibition Centre in Chinchwad, Pune—one of India’s premier automotive and
        precision engineering corridors—alongside past and partner editions in Bengaluru and Chennai.
      </p>
    ),
  },
  {
    question: 'Can automotive suppliers host product launches and live demos at your shows?',
    answer: (
      <p>
        Yes. Exhibitors and sponsors can schedule live machine demonstrations, technical theatre
        sessions, press briefings and hosted buyer meetings supported by ToolingTrends.com and
        MetrologyUpdate.com editorial coverage.
      </p>
    ),
  },
  {
    question: 'How do you attract qualified automotive buyers and OEM decision-makers?',
    answer: (
      <p>
        We combine targeted outreach across verified manufacturing databases, automotive association
        partnerships, digital campaigns and B2B buyer-seller matchmaking programmes to connect
        exhibitors directly with plant heads, tooling buyers and R&amp;D engineers.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media offer sponsorship packages for automotive brands?',
    answer: (
      <p>
        Yes. We offer Title, Presenting, Conference, Zone and Outdoor Branding sponsorships across
        DIEMEX, IndiaMetExpo and Fitness Fest, tailored to brand awareness, lead generation and
        product launch objectives.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/automotive`. */
export default function AutomotiveFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={AUTOMOTIVE_FAQ_ITEMS} />;
}
