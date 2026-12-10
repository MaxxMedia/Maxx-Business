import ButtonBlock from '@/components/blocks/ButtonBlock';
import ImageGalleryBlock from '@/components/blocks/ImageGalleryBlock';
import { HOME_WORK_GALLERY } from '@/data/home';

/** Featured exhibition and event gallery paired with the portfolio CTA. */
export default function HomeWorkSection() {
  return (
    <>
      <ImageGalleryBlock
        id="block-69724b5c621a1"
        backgroundColor="#05010f"
        title="Our Work"
        subtitle="We bring industries and communities together through impactful exhibitions, conferences and festivals that create connections and opportunities."
        items={HOME_WORK_GALLERY}
      />
      <ButtonBlock
        id="block-69b810351a2f4"
        backgroundColor="#05010f"
        paddingTop="15px"
        paddingBottom="60px"
        buttons={[
          {
            href: '/our-work',
            label: 'View more of our work',
            variant: 'outline-light',
            className: 'min-w-[200px]',
          },
        ]}
      />
    </>
  );
}
