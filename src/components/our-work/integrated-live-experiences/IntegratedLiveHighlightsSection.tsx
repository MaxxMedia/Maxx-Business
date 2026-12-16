import TwoColumnContentMedia from '@/components/blocks/TwoColumnContentMedia';

/** Split highlights list and parallax media section for `/our-work/integrated-live-experiences`. */
export default function IntegratedLiveHighlightsSection() {
  return (
    <TwoColumnContentMedia
      id="block-696f960594e01"
      contentBackgroundColor="#262154"
      media={{
        type: 'image',
        src: '/images/highlights/Industrialmedia.jpg',
        alt: 'ToolingTrends.com and MetrologyUpdate.com Industrial Media',
        srcSet: '/images/highlights/Industrialmedia.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
        parallaxSpeed: '.8',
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
          <p>Consumer exhibitions, fitness festivals, food festivals and dog shows</p>
        </li>
      </ul>
    </TwoColumnContentMedia>
  );
}
