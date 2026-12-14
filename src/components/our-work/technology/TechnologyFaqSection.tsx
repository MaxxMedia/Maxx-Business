import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const TECHNOLOGY_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What types of technology events does Maxx Business Media  deliver?',
    answer: (
      <p>
        Maxx Business Media delivers technology conferences, user events, partner summits, product
        launches, industry forums, exhibitions, customer events and experiential brand activations.
        We help technology organisations bring complex innovations to life through engaging
        experiences that connect with customers, partners and stakeholders.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  manage global technology conferences and events?',
    answer: (
      <p>
        Yes. We manage technology events across the UK and internationally, supporting clients with
        event strategy, venue sourcing, registration, production, content delivery, audience
        engagement and logistics for programmes of all sizes
      </p>
    ),
  },
  {
    question: 'How do you help technology companies launch new products?',
    answer: (
      <p>
        We create launch experiences that showcase innovation, build excitement and generate
        engagement. From launch strategy and creative concepts to live production, demonstrations
        and audience engagement, we help technology brands make product announcements clear,
        engaging and relevant.
      </p>
    ),
  },
  {
    question: 'What event technology solutions do you provide?',
    answer: (
      <p>
        We provide registration platforms, event apps, audience engagement tools, lead capture
        systems, reporting dashboards, hybrid event technology and data analytics solutions that
        enhance attendee experiences and provide valuable event insights.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  deliver hybrid and virtual technology events?',
    answer: (
      <p>
        Yes. We combine physical events with digital experiences including live streaming, virtual
        content delivery, networking tools and on-demand access, helping technology organisations
        reach global audiences.
      </p>
    ),
  },
  {
    question: 'How do you simplify complex technology topics for event audiences?',
    answer: (
      <p>
        Our creative, content and production teams help translate complex products, services and
        technical concepts into engaging presentations, demonstrations and experiences that are easy
        for audiences to understand and remember.
      </p>
    ),
  },
  {
    question: 'Do you organise technology exhibitions and trade show activations?',
    answer: (
      <p>
        Yes. We design and deliver exhibition stands, interactive demonstrations, experiential
        activations and engagement programmes that help technology brands attract visitors and
        generate meaningful business conversations.
      </p>
    ),
  },
  {
    question: 'How do you measure the success of a technology event?',
    answer: (
      <p>
        Success is measured through attendance, audience engagement, lead generation, content
        participation, networking activity, sponsor performance and post-event feedback, ensuring
        events deliver against business objectives.
      </p>
    ),
  },
  {
    question: 'Why choose Maxx Business Media  as a technology event agency?',
    answer: (
      <p>
        Maxx Business Media combines strategic thinking, creative expertise, event technology and
        specialist delivery to help technology brands engage audiences, demonstrate innovation and
        achieve measurable business outcomes.
      </p>
    ),
  },
  {
    question: 'How should I choose an event agency for a technology conference or product launch?',
    answer: (
      <p>
        Look for an agency with relevant sector experience, strong creative and technical
        capabilities, robust project management and evidence that it can deliver the required format
        and scale. Maxx Business Media brings these disciplines together to create technology
        conferences, exhibitions and launch events focused on audience engagement and measurable
        business outcomes.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media ’s Human First approach shape technology events?',
    answer: (
      <p>
        Our Human First approach ensures technology supports the experience rather than becoming the
        experience. We start with the needs, behaviours and expectations of the audience, then use
        creative thinking, content and technology to make complex ideas easier to understand,
        interactions more intuitive and every touchpoint more meaningful.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/technology`. */
export default function TechnologyFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={TECHNOLOGY_FAQ_ITEMS} />;
}
