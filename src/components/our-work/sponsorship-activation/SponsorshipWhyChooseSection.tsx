import ButtonBlock from '@/components/blocks/ButtonBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import ThreeColumnsBlock from '@/components/blocks/ThreeColumnsBlock';

/** Why choose Maxx Business Media pillars and CTA section for `/our-work/sponsorship-activation`. */
export default function SponsorshipWhyChooseSection() {
  return (
    <>
      <SingleColumnBlock id="block-6989aee90018d" backgroundColor="#1e1a27">
        <h2 className="text-center">
          <span style={{ color: '#ffffff' }}>Why Choose Maxx Business Media  for Sponsorship?</span>
        </h2>
      </SingleColumnBlock>

      <ThreeColumnsBlock
        id="block-6967cd52f073c"
        backgroundColor="#1e1a27"
        columns={[
          <>
            <h4 className="text-center">
              <span style={{ color: '#f2c418' }}>Industry Relevance</span>
            </h4>
            <p className="text-center">
              We create meaningful opportunities that connect brands with the right industries,
              business audiences and decision-makers.
            </p>
          </>,
          <>
            <h4 className="text-center">
              <span style={{ color: '#f2c418' }}>Commitment &amp; Accountability</span>
            </h4>
            <p className="text-center">
              We believe in clear communication, transparent sponsorship packages, defined
              deliverables and professional execution at every stage.
            </p>
          </>,
          <>
            <h4 className="text-center">
              <span style={{ color: '#f2c418' }}>Long-Term Partnerships</span>
            </h4>
            <p className="text-center">
              We build lasting relationships with exhibitors, sponsors, industry associations and
              business partners to support mutual growth and industry development.als.
            </p>
          </>,
        ]}
      />

      <ButtonBlock
        id="block-69ba97c864e58"
        backgroundColor="#1e1a27"
        paddingTop="0px"
        paddingBottom="50px"
        buttons={[
          {
            href: '#main-footer',
            label: 'Contact us',
            variant: 'light',
            className: 'min-w-[200px]',
          },
        ]}
      />
    </>
  );
}
