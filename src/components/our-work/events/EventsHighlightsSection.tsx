import TwoColumnContentMedia from '@/components/blocks/TwoColumnContentMedia';

/** Split highlights list and event media section for `/our-work/events`. */
export default function EventsHighlightsSection() {
  return (
    <TwoColumnContentMedia
      id="block-696f960594e01"
      contentBackgroundColor="#262154"
      media={{
        type: 'image',
        src: '/images/highlights/Events.jpg',
        alt: 'Fitness Fest Expo and Maxx Business Media live events',
        srcSet: '/images/highlights/Events.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
      }}
    >
      <h3>
        <span style={{ color: '#ffffff' }}>Service highlights</span>
      </h3>
      <ul>
        <li>
          <p>Exhibition planning, strategy and professional trade show management</p>
        </li>
        <li>
          <p>Conference, summit and industry forum organisation</p>
        </li>
        <li>
          <p>Exhibitor acquisition, stall booking and exhibitor management</p>
        </li>
        <li>
          <p>Sponsorship development, brand partnerships and activation</p>
        </li>
        <li>
          <p>Visitor promotion, audience development and digital marketing</p>
        </li>
        <li>
          <p>Industry networking, B2B meetings and business matchmaking</p>
        </li>
        <li>
          <p>Fitness Fest Expo, functional training arenas, brand activations and corporate galas</p>
        </li>
      </ul>
    </TwoColumnContentMedia>
  );
}
