import StackedCardsBlock, { type StackedCardPanel } from '@/components/blocks/StackedCardsBlock';

const EVENTS_PANELS: StackedCardPanel[] = [
  {
    title: 'End-to-end event planning and management',
    imageSrc: '/wp-content/uploads/2026/Events/manage.webp',
    imageAlt: 'Corporate event and hospitality management',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Events/manage.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        We manage every stage of an event, from concept development and planning to venue
        coordination, programme management, production and on-site execution. Whether it is a
        corporate gathering, industry conference, business summit, award ceremony or product launch,
        we focus on delivering professionally organised events that achieve their objectives.
      </p>
    ),
  },
  {
    title: 'Corporate events and business conferences',
    imageSrc: '/wp-content/uploads/2026/Events/Corporate Events.webp',
    imageAlt: 'Corporate event and professional gathering',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Events/Corporate%20Events.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Corporate Events:</strong> We organise corporate meetings, business gatherings,
        annual celebrations, leadership events and company milestone programmes.
        <br /> <strong>Conferences &amp; Summits:</strong> We conceptualise and manage industry
        conferences, technical seminars, business forums and knowledge-sharing platforms featuring
        industry experts and thought leaders.
        <br /> <strong>Product Launches &amp; Brand Events:</strong> We create professionally
        managed launch events, brand presentations and promotional programmes that help businesses
        introduce products, technologies and innovations.
      </p>
    ),
  },
  {
    title: 'Awards, recognition and industry networking',
    imageSrc: '/wp-content/uploads/2026/Events/develop sponsorship.webp',
    imageAlt: 'Business event and industry networking',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Events/develop%20sponsorship.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Awards &amp; Recognition:</strong> We organise award ceremonies and recognition
        programmes that celebrate business excellence, technological innovation and outstanding
        industry achievements.
        <br /> <strong>Business Networking:</strong> We create platforms for business leaders,
        manufacturers, suppliers, buyers and professionals to connect and explore collaboration
        opportunities.
        <br /> <strong>VIP &amp; Guest Management:</strong> We coordinate invitations, speaker
        arrangements, guest registration and hospitality for dignitaries, industry leaders and
        special invitees.
      </p>
    ),
  },
  {
    title: 'Event production and operational management',
    imageSrc: '/wp-content/uploads/2026/Events/Venue and Logistics.webp',
    imageAlt: 'Professional event production and management',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Events/Venue%20and%20Logistics.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Venue &amp; Logistics:</strong> We coordinate venue selection, event layouts,
        registrations, hospitality, catering and supplier arrangements.
        <br /> <strong>Technical Production:</strong> We coordinate staging, audio-visual systems,
        lighting, presentations, branding and event technology.
        <br /> <strong>On-site Event Execution:</strong> Our team oversees event setup, programme
        schedules, speaker coordination, guest services and operational requirements to ensure
        seamless delivery.
      </p>
    ),
  },
  {
    title: 'Marketing, promotion and audience engagement',
    imageSrc: '/wp-content/uploads/2026/Events/support events.webp',
    imageAlt: 'Corporate event audience engagement',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Events/support%20events.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        We support events with integrated promotional strategies through digital marketing, email
        campaigns, social media, industry publications and media partnerships. Our focus is on
        reaching the right audience, encouraging participation and maximising event visibility and
        engagement.
      </p>
    ),
  },
  {
    title: 'Sponsorship and strategic partnerships',
    imageSrc: '/wp-content/uploads/2026/Events/develop sponsorship.webp',
    imageAlt: 'Corporate sponsorship and business partnerships',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/Events/develop%20sponsorship.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        We develop sponsorship opportunities and strategic partnerships that connect brands with
        relevant business audiences. From sponsorship planning and partner coordination to brand
        visibility and promotional integration, we help organisations maximise their participation
        and engagement.
      </p>
    ),
  },
];

/** Stacked event capability panels section for `/our-work/events`. */
export default function EventsCapabilitiesSection() {
  return (
    <StackedCardsBlock
      id="block-69cce629d1452"
      backgroundColor="#05010f"
      panels={EVENTS_PANELS}
    />
  );
}
