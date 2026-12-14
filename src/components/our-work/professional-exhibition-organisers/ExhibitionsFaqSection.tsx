import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const EXHIBITION_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does Maxx Business Media do?',
    answer: (
      <p>
        Maxx Business Media is a B2B exhibition organiser, conference organiser and industrial media
        company. We specialise in organising industry-focused trade exhibitions, international
        business events, technical conferences and industry networking platforms that connect
        manufacturers, suppliers, technology providers and business professionals.
      </p>
    ),
  },
  {
    question: 'What types of exhibitions does Maxx Business Media organise?',
    answer: (
      <p>
        We organise specialised B2B trade exhibitions and industry-focused events across
        manufacturing, engineering, tooling, die and mould, metrology, precision measurement and
        other industrial sectors. Our exhibitions provide platforms for companies to showcase
        products, introduce technologies and develop new business opportunities.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media organise international exhibitions?',
    answer: (
      <p>
        Yes. We develop exhibitions with international participation and work towards connecting
        Indian manufacturers and technology providers with global companies, suppliers, buyers and
        industry professionals. We also facilitate international exhibitor participation through
        industry networks and strategic partnerships.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media organise conferences and industry summits?',
    answer: (
      <p>
        Yes. We conceptualise and organise industry-specific conferences, technical seminars,
        knowledge-sharing sessions and business summits. These platforms bring together industry
        leaders, technical experts, corporate representatives and institutional stakeholders to
        discuss emerging technologies, market developments and industry opportunities.
      </p>
    ),
  },
  {
    question: 'How can companies participate as exhibitors?',
    answer: (
      <p>
        Companies interested in exhibiting can contact our team to receive event information,
        exhibition space details, floor plans, participation rates and booking procedures. Our team
        assists exhibitors throughout the booking process and coordinates their participation before
        and during the exhibition.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media offer exhibition sponsorship opportunities?',
    answer: (
      <p>
        Yes. We develop customised sponsorship and brand partnership opportunities for companies
        looking to strengthen their industry presence, showcase expertise and connect with targeted
        business audiences. Sponsorship benefits may include brand visibility, exhibition presence,
        conference participation, speaking opportunities and promotional exposure, depending on the
        event and sponsorship package.
      </p>
    ),
  },
  {
    question: 'Who visits Maxx Business Media exhibitions?',
    answer: (
      <p>
        Our exhibitions are designed for relevant B2B audiences, including manufacturers,
        industrial buyers, procurement professionals, engineers, plant heads, business owners,
        technology specialists, consultants, distributors, OEMs and decision-makers. Visitor
        profiles vary depending on the industry and theme of each exhibition.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media promote its exhibitions?',
    answer: (
      <p>
        We use integrated marketing and visitor promotion strategies, including digital
        advertising, search engine marketing, email campaigns, social media, industry publications,
        media partnerships, association networks and direct industry outreach to reach relevant
        exhibitors and trade visitors.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media collaborate with industry associations and institutions?',
    answer: (
      <p>
        Yes. We work with industry associations, trade bodies, chambers of commerce, educational
        institutions, technical organisations and other industry stakeholders to develop meaningful
        partnerships, expand event reach and encourage greater industry participation.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media publish industrial magazines and digital content?',
    answer: (
      <p>
        Yes. Through our industrial media initiatives, we provide industry news, technology updates,
        company developments, product information and business communication platforms. Our media
        activities help manufacturers and technology providers improve brand visibility and connect
        with relevant industry audiences.
      </p>
    ),
  },
  {
    question: 'Can companies advertise and promote their products through Maxx Business Media?',
    answer: (
      <p>
        Yes. We offer industry-focused promotional opportunities through our media platforms,
        publications, digital channels, exhibitions and event partnerships. Businesses can connect
        with us to explore advertising, brand promotion, product launches and customised marketing
        opportunities.
      </p>
    ),
  },
  {
    question: 'How can I become a partner or supporting association for an exhibition?',
    answer: (
      <p>
        Industry associations, chambers of commerce, institutions and professional organisations
        can collaborate with us as supporting associations, knowledge partners or strategic
        partners. Such collaborations help promote industry participation, knowledge exchange and
        business networking.
      </p>
    ),
  },
  {
    question: 'Where can I find information about upcoming exhibitions and events?',
    answer: (
      <p>
        You can visit the Maxx Business Media website and our individual event websites for
        information about upcoming exhibitions, conferences, dates, venues, exhibitor
        participation, sponsorship opportunities and visitor registration.
      </p>
    ),
  },
  {
    question: 'How can I contact Maxx Business Media for business enquiries?',
    answer: (
      <p>
        For exhibitor enquiries, sponsorship proposals, media partnerships, advertising
        opportunities, event collaborations and general business enquiries, please contact our team
        through the contact details and enquiry forms available on the Maxx Business Media website.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={EXHIBITION_FAQ_ITEMS} />;
}
