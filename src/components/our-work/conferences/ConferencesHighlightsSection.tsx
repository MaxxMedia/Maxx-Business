import TwoColumnContentMedia from '@/components/blocks/TwoColumnContentMedia';

/** Split highlights list and conference media section for `/our-work/conferences`. */
export default function ConferencesHighlightsSection() {
  return (
    <TwoColumnContentMedia
      id="block-696f960594e01"
      contentBackgroundColor="#262154"
      media={{
        type: 'image',
        src: '/images/highlights/Conference.jpg',
        alt: 'DIEMEX and IndiaMetExpo Technical Conference stage',
        srcSet: '/images/highlights/Conference.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
      }}
    >
      <h3>
        <span style={{ color: '#ffffff' }}>Service highlights</span>
      </h3>
      <ul>
        <li>
          <p>Conference concept development, agenda strategy and programme curation</p>
        </li>
        <li>
          <p>Technical speaker acquisition, keynote management and panel moderation</p>
        </li>
        <li>
          <p>Delegate registration, VIP invitation management and audience development</p>
        </li>
        <li>
          <p>OEM buyer-seller forums, leadership roundtables and B2B networking sessions</p>
        </li>
        <li>
          <p>Stage production, audio-visual coordination and onsite conference operations</p>
        </li>
        <li>
          <p>Conference stage sponsorship, knowledge partner branding and live activations</p>
        </li>
        <li>
          <p>Post-event delegate analytics, outcome reporting and editorial coverage</p>
        </li>
      </ul>
    </TwoColumnContentMedia>
  );
}
