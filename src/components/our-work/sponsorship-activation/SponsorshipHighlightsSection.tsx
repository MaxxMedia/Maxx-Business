import TwoColumnContentMedia from '@/components/blocks/TwoColumnContentMedia';

/** Split highlights list and parallax sponsorship media section for `/our-work/sponsorship-activation`. */
export default function SponsorshipHighlightsSection() {
  return (
    <TwoColumnContentMedia
      id="block-696f960594e01"
      contentBackgroundColor="#262154"
      media={{
        type: 'image',
        src: '/wp-content/uploads/2026/11/SibosSA1.jpg',
        alt: '',
        srcSet: '/wp-content/uploads/2026/11/SibosSA1.jpg 1024w',
        sizes: 'auto, (min-width: 992px) 50vw, 100vw',
        parallaxSpeed: '.8',
      }}
    >
      <h3>
        <span style={{ color: '#ffffff' }}>Service highlights</span>
      </h3>
      <ul>
        <li>
          <p>Customised sponsorship packages aligned with brand objectives</p>
        </li>
        <li>
          <p>Brand visibility across exhibitions, conferences and summits</p>
        </li>
        <li>
          <p>Integrated digital, print and on-site promotional opportunities</p>
        </li>
        <li>
          <p>Conference branding, sponsor displays and event recognition</p>
        </li>
        <li>
          <p>Targeted engagement with industry professionals and decision-makers</p>
        </li>
        <li>
          <p>Professional sponsor coordination and transparent deliverables</p>
        </li>
      </ul>
    </TwoColumnContentMedia>
  );
}
