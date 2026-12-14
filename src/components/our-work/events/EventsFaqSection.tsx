import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const EVENTS_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What event management services does Maxx Business Media provide?',
    answer: (
      <p>
        Maxx Business Media provides professional event management services covering event
        conceptualisation, planning, venue coordination, programme development, production,
        registrations, logistics, hospitality, marketing and on-site execution. We manage events from
        initial planning through successful completion.
      </p>
    ),
  },
  {
    question: 'What types of events does Maxx Business Media organise?',
    answer: (
      <p>
        We organise a wide range of professional and business events, including corporate events,
        industry conferences, business summits, technical seminars, workshops, product launches,
        award ceremonies, networking programmes and corporate gatherings.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media organise industrial and manufacturing conferences?',
    answer: (
      <p>
        Yes. We specialise in industry-focused events that bring together manufacturers, technology
        providers, engineers, industry experts, business leaders and institutional representatives.
        Our conferences and summits provide platforms for knowledge exchange, technology
        discussions and business networking.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media manage events from concept to execution?',
    answer: (
      <p>
        Yes. We provide end-to-end event management, including concept development, budgeting, venue
        selection, event planning, speaker coordination, sponsorship management, technical
        production, guest registration and on-site operations.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media organise award ceremonies and recognition programmes?',
    answer: (
      <p>
        Yes. We organise award ceremonies and industry recognition programmes that celebrate business
        excellence, technological innovation, outstanding achievements and contributions to industry
        development. Our services include award programme planning, nominations, jury coordination,
        sponsorship and ceremony management.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media arrange speakers, industry experts and VIP guests?',
    answer: (
      <p>
        We coordinate speaker invitations, industry expert participation, session planning, VIP
        invitations and guest management based on the event theme, audience and objectives. We work
        with relevant industry professionals, corporate representatives and institutional
        stakeholders to develop meaningful programmes.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media provide event sponsorship opportunities?',
    answer: (
      <p>
        Yes. We develop customised sponsorship packages for corporate events, conferences, summits
        and award programmes. Opportunities may include presenting sponsorship, title sponsorship,
        knowledge partnerships, speaking opportunities, exhibition presence and brand visibility,
        depending on the event.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media promote corporate events and conferences?',
    answer: (
      <p>
        We implement integrated promotional campaigns through digital marketing, email marketing,
        social media, industry publications, media partnerships, association networks and direct
        industry outreach. Our objective is to attract relevant participants and maximise event
        visibility and engagement.
      </p>
    ),
  },
  {
    question: 'How far in advance should I contact Maxx Business Media for event management?',
    answer: (
      <p>
        We recommend contacting our team as early as possible, particularly for large conferences,
        business summits and award ceremonies. Early planning provides sufficient time for venue
        selection, budgeting, speaker confirmation, sponsorship acquisition, marketing and
        operational coordination. We also evaluate projects with shorter lead times depending on
        their scope and feasibility.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media manage event registrations and delegate coordination?',
    answer: (
      <p>
        Yes. We coordinate participant registrations, delegate communications, invitation management,
        attendance tracking, event check-in and on-site guest assistance. The specific registration
        and technology solutions are selected according to the event requirements.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media ensure successful event execution?',
    answer: (
      <p>
        We follow a structured event management process involving detailed planning, clear
        responsibilities, supplier coordination, programme scheduling, operational supervision and
        on-site management. Our focus is on delivering well-organised events that meet client
        expectations and business objectives.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media measure event success?',
    answer: (
      <p>
        We assess event performance through participation and attendance, audience engagement,
        delegate feedback, sponsor visibility, business networking outcomes and achievement of the
        event objectives. These insights help identify improvements and opportunities for future
        editions.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media collaborate with industry associations and corporate partners?',
    answer: (
      <p>
        Yes. We collaborate with industry associations, chambers of commerce, educational
        institutions, technical organisations, corporate companies and media partners to develop
        conferences, seminars, business forums and other industry initiatives.
      </p>
    ),
  },
  {
    question: 'Can Maxx Business Media organise customised events for companies?',
    answer: (
      <p>
        Yes. We develop customised event solutions based on individual business requirements, target
        audiences, objectives, budgets and preferred formats. Companies can approach us for
        corporate meetings, product launches, annual events, conferences, dealer meets and special
        business programmes.
      </p>
    ),
  },
  {
    question: 'What information should I provide when enquiring about event management?',
    answer: (
      <p>
        A preliminary brief should include the type of event, objectives, proposed date, preferred
        location, expected number of participants, target audience and approximate budget. If the
        event concept or requirements are not yet finalised, our team can help develop the initial
        plan and recommend suitable approaches.
      </p>
    ),
  },
  {
    question: 'How can I enquire about event management services from Maxx Business Media?',
    answer: (
      <p>
        You can contact Maxx Business Media through the enquiry form or contact details on our
        website. Our team will discuss your event requirements, understand your objectives and
        provide an appropriate proposal covering the scope of services, planning approach and
        estimated costs.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/events`. */
export default function EventsFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={EVENTS_FAQ_ITEMS} />;
}
