import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const AUTOMOTIVE_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What automotive events does Maxx Business Media  deliver?',
    answer: (
      <p>
        We deliver product launches, media events, press drives, dealer conferences, exhibitions,
        ride and drive programmes, training events and sponsorship activations.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  manage vehicle launch events?',
    answer: (
      <p>
        Yes. We deliver automotive product launches, media experiences and customer engagement
        programmes across the UK and internationally.
      </p>
    ),
  },
  {
    question: 'Do you provide test drive and ride and drive event management?',
    answer: (
      <p>
        Yes. We manage route planning, vehicle logistics, registration, safety procedures, guest
        management and event operations for ride and drive programmes.
      </p>
    ),
  },
  {
    question: 'How do you manage safety and risk at automotive events?',
    answer: (
      <p>
        We incorporate detailed planning, route assessment, vehicle logistics, guest
        communications, operational procedures and on-site coordination into automotive event
        delivery. Requirements are agreed with each client and adapted to the vehicles, venue,
        audience and event format.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media  support automotive brands?',
    answer: (
      <p>
        We help automotive brands engage media, dealers, customers and stakeholders through
        strategic events, exhibitions, experiential campaigns and integrated digital solutions.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  manage media, dealer and customer registration for automotive events?',
    answer: (
      <p>
        Yes. We can create tailored registration and communication journeys for different audience
        groups, supporting invitations, attendance management, schedules, guest information and
        on-site check-in for media, dealers, customers and internal stakeholders.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media  deliver automotive exhibitions and trade show activations?',
    answer: (
      <p>
        Yes. We design and manage exhibition stands, hospitality environments, sponsorship
        activations and visitor engagement programmes at leading automotive events.
      </p>
    ),
  },
  {
    question: 'Do you have experience working with automotive manufacturers?',
    answer: (
      <p>
        Yes. Our experience includes supporting automotive brands with launches, dealer engagement,
        exhibitions, conference programmes and experiential events.
      </p>
    ),
  },
  {
    question: 'Why choose Maxx Business Media  as an automotive event agency?',
    answer: (
      <p>
        We combine automotive sector experience with creative expertise, event technology and
        specialist delivery to create experiences that drive awareness, engagement and advocacy.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media ’s Human First approach improve automotive events?',
    answer: (
      <p>
        Our Human First approach designs the experience around the needs of drivers, customers,
        retailers, media and other audience groups. From registration and communications to vehicle
        interactions, route planning and on-site support, we make each touchpoint clear,
        accessible and relevant while helping people connect with the vehicle and the brand.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/automotive`. */
export default function AutomotiveFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={AUTOMOTIVE_FAQ_ITEMS} />;
}
