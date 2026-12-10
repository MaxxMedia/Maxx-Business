import TestimonialBlock from '@/components/blocks/TestimonialBlock';
import { OUR_APPROACH_TESTIMONIALS } from '@/data/our-approach';

/** Client testimonials slider at the bottom of the Our Approach page. */
export default function OurApproachTestimonialsSection() {
  return (
    <TestimonialBlock
      id="block-6980b39533deb"
      backgroundColor="#262154"
      heading="What our clients say"
      testimonials={OUR_APPROACH_TESTIMONIALS}
    />
  );
}
