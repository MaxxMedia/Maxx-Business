import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const INTEGRATED_LIVE_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is an integrated live experience?',
    answer: (
      <p>
        An integrated live experience combines strategy, creative, production, technology and event
        delivery into a single connected programme. By bringing these disciplines together,
        organisations can create seamless attendee journeys that deliver stronger engagement and
        measurable business outcomes.
      </p>
    ),
  },
  {
    question: 'What services are included in integrated live experience delivery?',
    answer: (
      <p>
        Our integrated live experience services include event strategy, creative design, production,
        registration, event technology, delegate communications, exhibition management, logistics,
        sustainability reporting and post-event analysis.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media manage large-scale international live experiences?',
    answer: (
      <p>
        Yes. We deliver complex multi-day, multi-venue and international programmes, supported by a
        global supplier network and experienced project teams.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media measure the success of a live experience?',
    answer: (
      <p>
        We measure attendee engagement, participation, lead generation, sustainability performance,
        audience satisfaction and business outcomes, providing detailed post-event reporting and
        recommendations.
      </p>
    ),
  },
  {
    question: 'Can Industrial Media & Publishing include digital and hybrid elements?',
    answer: (
      <p>
        Yes. We combine physical events with digital platforms, event apps, live streaming, audience
        engagement tools and data analytics to extend reach and support engagement.
      </p>
    ),
  },
  {
    question: 'Why choose Maxx Business Media for Industrial Media & Publishing?',
    answer: (
      <p>
        Clients choose Maxx Business Media because we bring strategy, creativity, technology and
        delivery together under one team, ensuring consistency, efficiency and measurable results.
      </p>
    ),
  },
  {
    question:
      'How does Maxx Business Media manage an integrated live experience from brief to delivery?',
    answer: (
      <p>
        We bring strategy, creative, production, technology and logistics together within one
        coordinated project team. This creates clear accountability, consistent decision-making and
        a connected attendee journey from initial planning through to post-event evaluation.
      </p>
    ),
  },
  {
    question: 'How do Industrial Media & Publishing improve audience engagement?',
    answer: (
      <p>
        Industrial Media &amp; Publishing create connected journeys across every touchpoint, helping
        audiences engage more deeply with content, brands and experiences before, during and after
        the event.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media’s audience-first approach shape Industrial Media & Publishing?',
    answer: (
      <p>
        Our audience- and industry-focused approach starts with what manufacturing professionals,
        buyers, and partners need to explore, evaluate, and act on, then connects editorial content,
        digital portals, and live trade show programmes around that journey. This ensures every
        touchpoint works together with purpose, creating B2B media and exhibition experiences that
        deliver measurable commercial value.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/integrated-live-experiences`. */
export default function IntegratedLiveFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={INTEGRATED_LIVE_FAQ_ITEMS} />;
}
