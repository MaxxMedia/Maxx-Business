import StackedCardsBlock, { type StackedCardPanel } from '@/components/blocks/StackedCardsBlock';

const SPONSORSHIP_PANELS: StackedCardPanel[] = [
  {
    title: 'Sponsorship strategy and customised packages',
    imageSrc: '/wp-content/uploads/2026/sponsorship/sponsorship activation 1.webp',
    imageAlt: 'Sponsorship strategy and customised packages',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/sponsorship/sponsorship%20activation%201.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        We develop sponsorship opportunities based on each event’s theme, audience profile and
        commercial objectives. From presenting and title sponsorships to platinum, gold, silver and
        supporting partner packages, we offer options suited to different marketing goals and
        investment levels.
      </p>
    ),
  },
  {
    title: 'Exhibition and event brand visibility',
    imageSrc: '/wp-content/uploads/2026/sponsorship/sponsorship activation 2.webp',
    imageAlt: 'Event sponsorship branding',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/sponsorship/sponsorship%20activation%202.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        We provide sponsors with opportunities to showcase their brands through event signage,
        entrance branding, stage backdrops, exhibition areas, registration zones, delegate
        materials, digital platforms and other promotional touchpoints.
      </p>
    ),
  },
  {
    title: 'Conference and summit sponsorships',
    imageSrc: '/wp-content/uploads/2026/sponsorship/sponsorship activation 3.webp',
    imageAlt: 'Conference sponsorship',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/sponsorship/sponsorship%20activation%203.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        Our conference and summit sponsorship opportunities help brands engage directly with
        industry professionals and decision-makers. Options may include keynote and session
        sponsorships, speaker opportunities, panel participation, technical presentations, knowledge
        partnerships and delegate engagement.
      </p>
    ),
  },
  {
    title: 'Marketing, media and promotional partnerships',
    imageSrc: '/wp-content/uploads/2026/sponsorship/sponsorship activation 4.webp',
    imageAlt: 'Marketing, media and promotional partnerships',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/sponsorship/sponsorship%20activation%204.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        We extend sponsor visibility through event websites, email campaigns, social media
        promotions, digital advertisements, industry magazines and specialised platforms such as
        ToolingTrends.com and MetrologyUpdate.com. These channels help sponsors maintain visibility
        before, during and after an event.
      </p>
    ),
  },
  {
    title: 'Industry partnerships and audience engagement',
    imageSrc: '/wp-content/uploads/2026/sponsorship/sponsorship activation 5.webp',
    imageAlt: 'Industry brand partnership',
    imageWidth: '2072',
    imageHeight: '1596',
    imageSrcSet: '/wp-content/uploads/2026/sponsorship/sponsorship%20activation%205.webp 2072w',
    imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
    content: (
      <p>
        We collaborate with industry associations, technical institutions, media organisations and
        corporate partners to create relevant sponsorship opportunities. Our focus is on connecting
        sponsors with targeted business audiences, facilitating industry engagement and building
        lasting professional relationships.
      </p>
    ),
  },
];

/** Stacked sponsorship capability panels section for `/our-work/sponsorship-activation`. */
export default function SponsorshipCapabilitiesSection() {
  return (
    <StackedCardsBlock
      id="block-69cce6f705fe7"
      backgroundColor="#05010f"
      panels={SPONSORSHIP_PANELS}
    />
  );
}
