import StackedCardsBlock, { type StackedCardPanel } from '@/components/blocks/StackedCardsBlock';

const CONFERENCE_PANELS: StackedCardPanel[] = [
  {
    title: 'End-to-end conference management',
    imageSrc: '/wp-content/uploads/2026/conference/concept development.webp',
    imageAlt: 'DIEMEX and Fitness Fest conference concept and programme planning',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/conference/concept%20development.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        From concept development and programme planning to speaker coordination, delegate management,
        sponsorship and on-site execution, we manage every aspect of conference organisation. Whether
        it is an industry summit, technical conference or business forum, we ensure a seamless
        experience that encourages knowledge sharing, networking and meaningful engagement.
      </p>
    ),
  },
  {
    title: 'Strategic Planning, Content & Event Execution',
    imageSrc: '/wp-content/uploads/2026/conference/Strategic Planning.webp',
    imageAlt: 'Maxx Business Media strategic conference planning and content curation',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/conference/Strategic%20Planning.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Strategic Planning:</strong> We build a conference strategy around your objectives,
        audience and brand, informed by insight and responsible practice.
        <br /> <strong>Content &amp; Programme Development:</strong> We curate relevant topics,
        engaging sessions and informative programmes, bringing together industry experts and thought
        leaders to share knowledge and insights.
        <br /> <strong>Creative &amp; Event Design:</strong> We develop compelling event themes,
        professional stage designs and engaging event environments that enhance the delegate
        experience and create a strong visual identity.
      </p>
    ),
  },
  {
    title: 'Seamless logistics and delegate experience',
    imageSrc: '/wp-content/uploads/2026/conference/Event Logistics.webp',
    imageAlt: 'IndiaMetExpo and DIEMEX conference theatre logistics and stage production',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/conference/Event%20Logistics.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Event Logistics:</strong> We coordinate venue arrangements, delegate registration,
        accommodation, catering, audio-visual requirements and vendor management to ensure smooth and
        efficient conference operations.
        <br /> <strong>Onsite Management:</strong> Our experienced team oversees venue setup,
        technical coordination, speaker support, session management and delegate services, ensuring a
        well-organised and engaging conference experience from start to finish.
      </p>
    ),
  },
  {
    title: 'Post-Event Evaluation & Reporting',
    imageSrc: '/wp-content/uploads/2026/conference/Event Performance.webp',
    imageAlt: 'Post-event conference performance and delegate engagement analytics',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/conference/Event%20Performance.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        <strong>Event Performance:</strong> We assess conference performance through delegate
        participation, audience engagement, speaker feedback and sponsor interactions to understand
        the overall impact of the event.
        <br /> <strong>Insights &amp; Follow-Up:</strong> We review outcomes, share key highlights and
        identify opportunities to improve future editions, ensuring continuous growth and greater
        value for participants, exhibitors and sponsors.
      </p>
    ),
  },
  {
    title: 'Sustainable Event Practices',
    imageSrc: '/wp-content/uploads/2026/conference/promote.webp',
    imageAlt: 'Sustainable conference delivery and reusable stage architecture',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/conference/promote.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        We promote responsible resource utilisation, waste reduction and the use of reusable
        materials across our exhibitions and conferences. By adopting practical, environmentally
        conscious measures in event planning, production and execution, we strive to minimise
        environmental impact and encourage sustainable industry practices.
      </p>
    ),
  },
];

/** Stacked conference capability panels section for `/our-work/conferences`. */
export default function ConferencesCapabilitiesSection() {
  return (
    <StackedCardsBlock
      id="block-69cce47f0f1aa"
      backgroundColor="#05010f"
      panels={CONFERENCE_PANELS}
    />
  );
}
