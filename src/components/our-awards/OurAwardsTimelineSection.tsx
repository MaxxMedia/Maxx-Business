import AwardsTimelineBlock from '@/components/blocks/AwardsTimelineBlock';
import {
  OUR_AWARDS_BRACKETS,
  OUR_AWARDS_LEFT_IMAGES,
  OUR_AWARDS_RIGHT_IMAGES,
} from '@/data/our-awards';

/** Multi-year interactive awards timeline flanked by event photography. */
export default function OurAwardsTimelineSection() {
  return (
    <AwardsTimelineBlock
      id="block-697a5095a30c4"
      backgroundColor="#1e1a27"
      leftSideImages={OUR_AWARDS_LEFT_IMAGES}
      rightSideImages={OUR_AWARDS_RIGHT_IMAGES}
      brackets={OUR_AWARDS_BRACKETS}
    />
  );
}
