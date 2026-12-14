import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const PHARMACEUTICAL_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What pharmaceutical conferences and events does Maxx Business Media  organise?',
    answer: (
      <p>
        Maxx Business Media organises pharmaceutical conferences, healthcare congresses, advisory
        boards, investigator meetings, product launches, medical education programmes, internal
        meetings and stakeholder engagement events for organisations operating across the life
        sciences sector.
      </p>
    ),
  },
  {
    question:
      'Can Maxx Business Media  manage pharmaceutical events in compliance with industry regulations?',
    answer: (
      <p>
        Yes. We understand the importance of governance, transparency and compliance within the
        pharmaceutical sector. Our teams work closely with clients to agree the requirements for
        each programme and incorporate them into event planning, delegate management,
        communications, supplier coordination and on-site delivery.
      </p>
    ),
  },
  {
    question: 'Do you organise healthcare professional (HCP) meetings and congresses?',
    answer: (
      <p>
        Yes. We support the planning and delivery of conferences, congresses and educational
        meetings that bring together healthcare professionals, researchers, clinicians and industry
        stakeholders to share knowledge and best practice.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  deliver international pharmaceutical conferences?',
    answer: (
      <p>
        Yes. We manage pharmaceutical and healthcare events across multiple countries, coordinating
        venues, registration, suppliers, production teams and delegate experiences to support
        clear, coordinated delivery.
      </p>
    ),
  },
  {
    question: 'How do you manage delegate registration for pharmaceutical conferences?',
    answer: (
      <p>
        We provide secure registration platforms, attendee communications, accommodation management,
        reporting and delegate support services that help streamline the participant journey from
        invitation through to attendance.
      </p>
    ),
  },
  {
    question: 'What event technology solutions are available for pharmaceutical events?',
    answer: (
      <p>
        Our event technology solutions include registration systems, event apps, audience engagement
        tools, abstract management support, live polling, hybrid meeting platforms and reporting
        dashboards designed to improve engagement and event performance.
      </p>
    ),
  },
  {
    question: 'Can you support pharmaceutical product launch events?',
    answer: (
      <p>
        Yes. We help life sciences organisations deliver product launch meetings, internal
        communications events, stakeholder briefings and customer engagement programmes that
        communicate key messages clearly and support business objectives.
      </p>
    ),
  },
  {
    question: 'How do you ensure pharmaceutical conferences are engaging?',
    answer: (
      <p>
        We combine strategic content design, audience engagement technology, creative production and
        carefully planned attendee journeys to ensure delegates remain informed, involved and
        connected throughout the event.
      </p>
    ),
  },
  {
    question: 'How do you measure the success of a pharmaceutical conference?',
    answer: (
      <p>
        Success is measured using attendance data, audience engagement, educational outcomes,
        stakeholder feedback, event participation, content performance and achievement of strategic
        objectives.
      </p>
    ),
  },
  {
    question: 'Why choose Maxx Business Media  as a pharmaceutical conference organiser?',
    answer: (
      <p>
        Maxx Business Media combines conference expertise, audience engagement, event technology and
        robust project management to deliver high-quality pharmaceutical and healthcare events that
        support learning, collaboration and meaningful stakeholder engagement.
      </p>
    ),
  },
  {
    question: 'What should pharmaceutical companies look for in a conference organiser?',
    answer: (
      <p>
        Pharmaceutical organisations should look for proven event expertise, strong governance,
        experience managing complex stakeholder groups, effective event technology, international
        delivery capability and a clear focus on measurable outcomes. Maxx Business Media brings all
        of these capabilities together within a single integrated delivery team.
      </p>
    ),
  },
  {
    question: 'How do pharmaceutical events improve stakeholder engagement?',
    answer: (
      <p>
        Pharmaceutical conferences and meetings provide opportunities to share research,
        communicate developments, support education, encourage collaboration and strengthen
        relationships between healthcare professionals, researchers, industry experts and wider
        stakeholder communities.
        <strong>
          <br />{' '}
        </strong>
      </p>
    ),
  },
  {
    question:
      'How does Maxx Business Media ’s Human First approach support pharmaceutical and healthcare events?',
    answer: (
      <p>
        Our Human First approach puts the needs of delegates, healthcare professionals and wider
        stakeholder groups at the centre of every decision. We combine clear communication,
        thoughtful attendee journeys, accessible experiences and appropriate technology to help
        people engage with complex information while maintaining the governance and professionalism
        these events require.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/pharmaceutical`. */
export default function PharmaceuticalFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={PHARMACEUTICAL_FAQ_ITEMS} />;
}
