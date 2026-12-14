import MasonryImageGrid from '@/components/blocks/MasonryImageGrid';
import type { MasonryItem } from '@/lib/block-types';

const DEFENCE_GALLERY_ITEMS: MasonryItem[] = [
  {
    side: 'left',
    breakout: true,
    noCaption: true,
    type: 'image',
    src: '/wp-content/uploads/2026/08/aeroplane-office.jpg',
    width: '2528',
    height: '1696',
  },
  {
    side: 'left',
    noCaption: true,
    type: 'image',
    src: '/wp-content/uploads/2026/08/Aerospace-and-defence-2.jpg',
    width: '2048',
    height: '1352',
  },
  {
    side: 'left',
    breakout: true,
    noCaption: true,
    type: 'image',
    src: '/wp-content/uploads/2026/08/Farnboroiugh-Air-Show-2.jpg',
    width: '2048',
    height: '1352',
  },
  {
    side: 'right',
    noCaption: true,
    type: 'image',
    src: '/wp-content/uploads/2026/08/Aerospace-and-defence-3.jpg',
    width: '2048',
    height: '1352',
  },
  {
    side: 'right',
    breakout: true,
    noCaption: true,
    type: 'image',
    src: '/wp-content/uploads/2026/08/Aerospace-and-defence-1.jpg',
    width: '2048',
    height: '1352',
  },
  {
    side: 'right',
    noCaption: true,
    type: 'image',
    src: '/wp-content/uploads/2026/08/Farnborough-Air-Show-1.jpg',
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
