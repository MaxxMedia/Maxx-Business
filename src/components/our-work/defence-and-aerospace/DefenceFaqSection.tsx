import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const DEFENCE_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does Maxx Business Media serve aerospace and defence manufacturing suppliers?',
    answer: (
      <p>
        Through DIEMEX and IndiaMetExpo, we provide focused B2B exhibitions, technical conferences
        and executive networking forums that connect precision tooling manufacturers, composite
        mould makers and metrology providers with aerospace and defence OEM supply chains.
      </p>
    ),
  },
  {
    question: 'Which technologies are relevant to aerospace and defence visitors at your shows?',
    answer: (
      <p>
        Visitors explore 5-axis CNC machining, superalloy cutting tools, precision jigs and
        fixtures, coordinate measuring machines (CMM), 3D laser scanning, optical inspection,
        calibration standards and non-destructive testing (NDT) systems.
      </p>
    ),
  },
  {
    question: 'Do you support executive briefings and closed-door supplier roundtables?',
    answer: (
      <p>
        Yes. Maxx Business Media organises invite-only executive seminars, VIP networking evenings
        and hosted buyer-supplier meetings tailored for senior engineering heads, procurement
        directors and industry association delegates.
      </p>
    ),
  },
  {
    question: 'Can precision engineering exhibitors showcase live inspection or machining equipment?',
    answer: (
      <p>
        Yes. Our exhibition halls at venues such as Auto Cluster Exhibition Centre in Pune support
        heavy-machinery power, flooring and live measurement demonstrations alongside technical
        theatre presentations.
      </p>
    ),
  },
  {
    question: 'How do ToolingTrends.com and MetrologyUpdate.com extend reach for aerospace suppliers?',
    answer: (
      <p>
        Our dedicated B2B digital portals and industrial print magazines publish technical case
        studies, product innovations and exhibition spotlights year-round, helping suppliers reach
        quality engineers and manufacturing decision-makers across India and global markets.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/defence-and-aerospace`. */
export default function DefenceFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={DEFENCE_FAQ_ITEMS} />;
}
