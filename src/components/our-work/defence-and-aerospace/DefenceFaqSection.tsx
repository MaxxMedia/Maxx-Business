import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const DEFENCE_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What aerospace and defence events does Maxx Business Media  support?',
    answer: (
      <p>
        We support international air shows, defence exhibitions, stakeholder engagement programmes,
        leadership conferences, executive hospitality experiences and product launch events across
        global markets.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media  provide exhibition stand design and build services?',
    answer: (
      <p>
        Yes. We provide complete exhibition services including strategy, creative design, project
        management, production, logistics, build and on-site delivery.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  manage hospitality programmes at international air shows?',
    answer: (
      <p>
        Absolutely. Our teams have extensive experience delivering executive hospitality, VIP guest
        management and customer engagement programmes at major aerospace and defence events.
      </p>
    ),
  },
  {
    question: 'Which aerospace and defence exhibitions has Maxx Business Media  worked at?',
    answer: (
      <p>
        Our experience includes Farnborough International Airshow, Paris Air Show, Dubai Airshow,
        DSEI, IDEX and AUSA, as well as numerous international aerospace and defence programmes.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media  support events in high-security and regulated environments?',
    answer: (
      <p>
        Yes. Our teams have extensive experience delivering events within highly regulated and
        security-conscious environments. We understand the planning, logistics, stakeholder
        management and operational requirements needed to successfully deliver aerospace and defence
        events while maintaining exceptional attendee experiences.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  manage international air show and exhibition programmes?',
    answer: (
      <p>
        Yes. We support organisations exhibiting at major international events. Our services include
        exhibition stand design and build, hospitality management, delegate registration, event
        technology and on-site project delivery. Our extensive and trusted global supplier network
        ensures consistency in quality standards, value and local delivery in line with Maxx
        Business Media ’s sustainability strategy.
      </p>
    ),
  },
  {
    question: 'Do you have experience in defence industry AGM event management?',
    answer: (
      <p>
        Yes. Maxx Business Media has experience in defence industry AGM event management,
        delivering high-profile annual general meetings and stakeholder events that require
        meticulous planning, secure delegate handling and seamless event execution. Our services
        span venue sourcing, registration, communications, production, content delivery and
        on-site management, ensuring a professional experience for shareholders, board members and
        attendees.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/defence-and-aerospace`. */
export default function DefenceFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={DEFENCE_FAQ_ITEMS} />;
}
