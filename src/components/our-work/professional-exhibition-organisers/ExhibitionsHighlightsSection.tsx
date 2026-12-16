import TwoColumnContentMedia from '@/components/blocks/TwoColumnContentMedia';

/** Split highlights list and exhibition media section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsHighlightsSection() {
  return (
    <TwoColumnContentMedia
      id="block-696f960594e01"
      contentBackgroundColor="#262154"
      media={{
        type: 'image',
        src: '/images/highlights/Exhibiton.jpg',
        alt: 'DIEMEX and IndiaMetExpo exhibition showcase floor',
        srcSet: '/images/highlights/Exhibiton.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
      }}
    >
      <h3>
        <span style={{ color: '#ffffff' }}>Service highlights</span>
      </h3>
      <ul>
        <li>
          <p>B2B trade exhibition planning, floor-plan strategy and venue management</p>
        </li>
        <li>
          <p>DIEMEX and IndiaMetExpo exhibitor acquisition, stall booking and pavilion curation</p>
        </li>
        <li>
          <p>Targeted trade visitor promotion, buyer delegation outreach and digital marketing</p>
        </li>
        <li>
          <p>Co-located technical conferences, seminars and live machinery demonstrations</p>
        </li>
        <li>
          <p>Sponsorship development, venue branding and on-floor brand activations</p>
        </li>
        <li>
          <p>Structured B2B buyer-seller matchmaking and industry association partnerships</p>
        </li>
        <li>
          <p>End-to-end exhibitor coordination, show operations and year-round media integration</p>
        </li>
      </ul>
    </TwoColumnContentMedia>
  );
}
