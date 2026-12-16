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
          <p>ToolingTrends.com digital portal for dies, moulds, cutting tools and precision tooling</p>
        </li>
        <li>
          <p>MetrologyUpdate.com coverage of CMMs, dimensional metrology and optical inspection</p>
        </li>
        <li>
          <p>Print and digital Maxx Industrial Magazines featuring technical articles and profiles</p>
        </li>
        <li>
          <p>Official DIEMEX and IndiaMetExpo exhibition show dailies and floor directories</p>
        </li>
        <li>
          <p>Product spotlights, sponsored editorial features and technology launch coverage</p>
        </li>
        <li>
          <p>Targeted B2B email newsletters, digital banners and year-round lead campaigns</p>
        </li>
        <li>
          <p>Integrated media and exhibition packages connecting print, digital and live buyers</p>
        </li>
      </ul>
    </TwoColumnContentMedia>
  );
}
