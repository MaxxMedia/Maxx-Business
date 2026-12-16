import MasonryImageGrid from '@/components/blocks/MasonryImageGrid';
import type { MasonryItem } from '@/lib/block-types';

const DEFENCE_GALLERY_ITEMS: MasonryItem[] = [
  {
    side: 'left',
    breakout: true,
    noCaption: true,
    type: 'image',
    src: '/wp-content/uploads/2026/our-work/Outside1.webp',
    alt: 'DIEMEX precision tooling and engineering exhibition floor',
    width: '3200',
    height: '2400',
  },
  {
    side: 'left',
    noCaption: true,
    type: 'image',
    src: '/images/casestudy/Exhibition/Casestudy2.jpg',
    alt: 'IndiaMetExpo coordinate metrology and calibration showcase',
    width: '2048',
    height: '1352',
  },
  {
    side: 'left',
    breakout: true,
    noCaption: true,
    type: 'image',
    src: '/wp-content/uploads/2026/our-work/Outside2.webp',
    alt: 'DIEMEX international exhibitor stands and buyer meetings',
    width: '3200',
    height: '2400',
  },
  {
    side: 'right',
    noCaption: true,
    type: 'image',
    src: '/images/casestudy/Events/Casestudy5.jpg',
    alt: 'IndiaMetExpo and DIEMEX executive industry seminar',
    width: '2048',
    height: '1352',
  },
  {
    side: 'right',
    breakout: true,
    noCaption: true,
    type: 'image',
    src: '/wp-content/uploads/2026/our-work/Outside5.webp',
    alt: 'IndiaMetExpo precision measurement exhibition pavilion',
    width: '3200',
    height: '2400',
  },
  {
    side: 'right',
    noCaption: true,
    type: 'image',
    src: '/images/casestudy/Conference/Casestudy4.jpg',
    alt: 'IndiaMetExpo technical seminar and metrology theatre',
    width: '2048',
    height: '1352',
  },
];

/** Masonry photo showcase gallery section for `/our-work/defence-and-aerospace`. */
export default function DefenceGallerySection() {
  return (
    <MasonryImageGrid
      id="block-6a731a3421cf5"
      backgroundColor="transparent"
      items={DEFENCE_GALLERY_ITEMS}
    />
  );
}
