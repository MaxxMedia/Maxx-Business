import ButtonBlock from '@/components/blocks/ButtonBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';

/** Closing "Why Maxx Business Media" narrative and approach CTA. */
export default function HomeWhyMaxxSection() {
  return (
    <>
      <SingleColumnBlock id="block-69667186cfee4" backgroundColor="#1e1a27" pb24>
        <h2 className="text-center">
          <strong>
            <span style={{ color: '#ffffff' }}>Why Maxx Business Media </span>
          </strong>
        </h2>
        <p className="text-center">
          Maxx Business Media combines <strong>industry knowledge</strong>,{' '}
          <strong>creativity</strong> and <strong>professional expertise</strong> to deliver
          impactful exhibitions, conferences and public events. Our commitment to quality, strong
          industry relationships and customer-focused approach enables us to create valuable
          platforms that connect businesses, engage communities and drive growth.
        </p>
      </SingleColumnBlock>
      <ButtonBlock
        id="block-69ba83f05f551"
        backgroundColor="#1e1a27"
        paddingTop="8px"
        paddingBottom="50px"
        buttons={[
          {
            href: '/our-approach',
            label: 'Our approach',
            variant: 'light',
            className: 'min-w-[200px]',
          },
        ]}
      />
    </>
  );
}
