import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const FINANCIAL_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What types of financial services events does Maxx Business Media  deliver?',
    answer: (
      <p>
        Maxx Business Media delivers conferences, leadership summits, investor events, industry
        forums, fintech events, exhibitions, sponsorship activations and stakeholder engagement
        programmes for financial institutions, payment providers and fintech organisations. These
        events are designed to foster meaningful conversations, strengthen relationships and deliver
        measurable business outcomes.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  manage events for banks, fintechs and financial institutions?',
    answer: (
      <p>
        Yes. We help global banks, payment companies, fintech organisations and financial services
        brands create secure, engaging and professionally managed experiences. Our team delivers
        conferences, exhibitions and live events that balance regulatory requirements, stakeholder
        expectations and business objectives.
      </p>
    ),
  },
  {
    question: 'How do you ensure data security and compliance at financial services events?',
    answer: (
      <p>
        We implement secure registration processes, controlled data management practices and governed
        delegate journeys to support compliance requirements. Our structured delivery approach helps
        financial services organisations manage attendee information responsibly while keeping the
        attendee experience clear and well managed.
      </p>
    ),
  },
  {
    question: 'Do you organise investor conferences and leadership summits?',
    answer: (
      <p>
        Yes. Maxx Business Media delivers investor events, executive leadership summits, board-level
        meetings and industry forums that bring together senior decision-makers. We create
        environments that encourage productive conversations, knowledge sharing and stakeholder
        engagement while maintaining the professionalism expected within the financial services
        sector.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  support large-scale financial services conferences?',
    answer: (
      <p>
        Yes. We have experience delivering major conferences, forums and exhibitions with complex
        stakeholder groups, multiple content streams and international audiences. Our integrated
        approach combines strategy, production, registration, logistics and event technology to
        support clear, coordinated delivery.
      </p>
    ),
  },
  {
    question: 'What event technology do you provide for financial services events?',
    answer: (
      <p>
        We provide registration platforms, attendee management systems, event apps, engagement
        technology, reporting dashboards and data analytics tools. These solutions help
        organisations manage audiences securely, improve attendee experiences and gain valuable
        insights from every event programme.
      </p>
    ),
  },
  {
    question: 'How do you measure the success of a financial services event?',
    answer: (
      <p>
        Success is measured against objectives such as audience engagement, stakeholder satisfaction,
        lead generation, sponsor performance, attendance, business outcomes and post-event feedback.
        We provide transparent reporting that demonstrates the value delivered by the event
        programme.
      </p>
    ),
  },
  {
    question: 'Can you help with sponsorship programmes at financial services events?',
    answer: (
      <p>
        Yes. We design and deliver sponsorship opportunities that provide clear value for partners,
        exhibitors and attendees. From sponsorship strategy and activation planning to reporting and
        fulfilment, we help improve sponsor engagement and demonstrate return on investment.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media  support fintech event programmes?',
    answer: (
      <p>
        We help fintech organisations create conferences, thought leadership events, exhibitions and
        customer engagement experiences that showcase innovation, generate industry conversations
        and connect businesses with target audiences. Our approach combines creativity, technology
        and operational expertise.
      </p>
    ),
  },
  {
    question: 'Why choose Maxx Business Media  as a financial services event management agency?',
    answer: (
      <p>
        Maxx Business Media combines event expertise with an understanding of the financial services
        sector. We deliver conferences, forums, exhibitions and stakeholder events that are secure,
        accessible, strategically aligned and focused on measurable outcomes, helping organisations
        build trust, strengthen relationships and enhance their reputation.
      </p>
    ),
  },
  {
    question: 'How should financial services organisations choose an event management agency?',
    answer: (
      <p>
        Look for relevant sector experience, strong governance, secure audience management, creative
        and production capability, effective event technology and a proven approach to complex
        delivery. Maxx Business Media brings these capabilities together to support banks, fintechs
        and financial organisations with conferences, exhibitions and stakeholder events designed to
        create meaningful engagement and measurable impact.
      </p>
    ),
  },
  {
    question: 'How do financial services events help build trust and stakeholder engagement?',
    answer: (
      <p>
        Financial services events create opportunities for organisations to share insights,
        demonstrate thought leadership, engage customers, connect investors and strengthen industry
        relationships. Well-designed events help organisations build credibility, improve stakeholder
        confidence and support long-term business growth.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media ’s Human First approach improve financial services events?',
    answer: (
      <p>
        Our Human First approach focuses on creating trusted, accessible and relevant experiences
        for customers, investors, partners and employees. We use audience insight to shape clear
        communications, purposeful content and intuitive event journeys, helping complex financial
        topics feel easier to understand while supporting the security, governance and
        professionalism the sector demands.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/financial-services`. */
export default function FinancialServicesFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={FINANCIAL_FAQ_ITEMS} />;
}
