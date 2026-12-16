import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const CONFERENCE_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does Maxx Business Media do?',
    answer: (
      <p>
        Maxx Business Media is an exhibition, conference and media organisation specialising in B2B
        trade shows, industry conferences, business summits and consumer events. We create platforms
        that connect businesses, showcase innovations and generate business opportunities.
      </p>
    ),
  },
  {
    question: 'What types of exhibitions does Maxx Business Media organise?',
    answer: (
      <p>
        We organise industry-specific exhibitions and trade shows covering manufacturing,
        engineering, tooling, metrology, precision measurement and other industrial sectors,
        connecting manufacturers, suppliers, technology providers and buyers.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media organise conferences and summits?',
    answer: (
      <p>
        Yes. We organise industry-focused conferences, technical summits and business forums that
        bring together industry leaders, experts, decision-makers and professionals for knowledge
        sharing, networking and collaboration.
      </p>
    ),
  },
  {
    question: 'How can companies participate in your exhibitions?',
    answer: (
      <p>
        Companies can participate as exhibitors by booking exhibition space, showcasing their
        products and technologies, and connecting with potential customers and business partners.
        Contact our team for exhibitor details, floor plans and participation packages.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media offer sponsorship opportunities?',
    answer: (
      <p>
        Yes. We offer customised sponsorship opportunities across our exhibitions, conferences and
        festivals. Packages can include brand visibility, event branding, speaking opportunities,
        promotional activities and direct audience engagement.
      </p>
    ),
  },
  {
    question: 'How can visitors attend your exhibitions and events?',
    answer: (
      <p>
        Visitors can register through the respective event websites. Our exhibitions and conferences
        welcome industry professionals, manufacturers, buyers, decision-makers, students and other
        relevant audiences, depending on the event.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media organise consumer events and festivals?',
    answer: (
      <p>
        Yes. In addition to B2B exhibitions and conferences, we organise live public and corporate
        events including Fitness Fest Expo, corporate awards nights and brand activations that bring
        brands and communities together.
      </p>
    ),
  },
  {
    question: 'How can companies become partners or associates?',
    answer: (
      <p>
        We welcome collaborations with industry associations, government organisations, media
        partners, technology providers and business networks. Contact us to explore partnership,
        promotional and collaboration opportunities.
      </p>
    ),
  },
  {
    question: 'Where does Maxx Business Media organise events?',
    answer: (
      <p>
        We organise exhibitions, conferences and festivals across India, bringing together
        businesses, industry professionals, exhibitors and visitors from different regions and
        international markets.
      </p>
    ),
  },
  {
    question: 'How can I contact Maxx Business Media?',
    answer: (
      <p>
        You can reach our team through the Contact Us page on our website for exhibition
        participation, sponsorship enquiries, visitor information, partnerships and other business
        enquiries.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/conferences`. */
export default function ConferencesFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={CONFERENCE_FAQ_ITEMS} />;
}
