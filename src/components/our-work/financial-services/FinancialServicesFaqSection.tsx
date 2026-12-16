import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const INDUSTRIAL_FORUM_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What types of industrial business forums does Maxx Business Media organise?',
    answer: (
      <p>
        Maxx Business Media organises executive manufacturing summits, OEM buyer-supplier meets,
        technical conferences, international trade pavilions, industry award galas and integrated
        media campaigns across DIEMEX, IndiaMetExpo and our specialised publishing platforms.
      </p>
    ),
  },
  {
    question: 'Who attends Maxx Business Media’s executive summits and B2B forums?',
    answer: (
      <p>
        Our forums bring together manufacturing managing directors, OEM procurement heads, plant
        directors, machinery investors, industry association leaders and global technology suppliers
        seeking strategic partnerships and sourcing relationships in India.
      </p>
    ),
  },
  {
    question: 'How do associations and international delegations participate in your programmes?',
    answer: (
      <p>
        We collaborate with domestic and international trade associations, chambers of commerce and
        country pavilions as knowledge partners, supporting associations and group exhibitors with
        tailored floor space, conference slots and hosted B2B matchmaking.
      </p>
    ),
  },
  {
    question: 'Can sponsors combine live forum participation with B2B media campaigns?',
    answer: (
      <p>
        Yes. Sponsors frequently combine keynote or panel participation at DIEMEX and IndiaMetExpo
        with year-round thought leadership, digital advertising and print features across
        ToolingTrends.com, MetrologyUpdate.com and Maxx Industrial Magazines.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media measure business outcomes for forum partners?',
    answer: (
      <p>
        We evaluate delegate attendance, hosted buyer meeting volume, lead capture activity,
        stage visibility and post-event editorial engagement to provide clear reporting and
        continuous improvement for future editions.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/financial-services`. */
export default function FinancialServicesFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={INDUSTRIAL_FORUM_FAQ_ITEMS} />;
}
