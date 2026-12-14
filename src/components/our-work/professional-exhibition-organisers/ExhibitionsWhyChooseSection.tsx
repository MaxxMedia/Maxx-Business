import ButtonBlock from '@/components/blocks/ButtonBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import ThreeColumnsBlock from '@/components/blocks/ThreeColumnsBlock';

/** Why choose Maxx Business Media pillars and CTA section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsWhyChooseSection() {
  return (
    <>
      <SingleColumnBlock id="block-6989aee90018d" backgroundColor="#1e1a27">
        <h2 className="text-center">
          <span style={{ color: '#ffffff' }}>Why choose Maxx Business Media ?</span>
        </h2>
      </SingleColumnBlock>

      <ThreeColumnsBlock
        id="block-6967cd52f073c"
        backgroundColor="#1e1a27"
        columns={[
          <>
            <h4 className="text-center">
              <span style={{ color: '#f2c418' }}>Expertise &amp; Experience</span>
            </h4>
            <p className="text-center">
              Our understanding of diverse industries and business sectors enables us to organise
              focused exhibitions, conferences and public events that bring the right audiences,
              businesses and opportunities together.
            </p>
          </>,
          <>
            <h4 className="text-center">
              <span style={{ color: '#f2c418' }}>Industry Relationships</span>
            </h4>
            <p className="text-center">
              We build lasting relationships with exhibitors, sponsors, industry associations,
              partners and stakeholders through transparent communication, professional service and
              a commitment to delivering value.
            </p>
          </>,
          <>
            <h4 className="text-center">
              <span style={{ color: '#f2c418' }}>Innovation &amp; Impact</span>
            </h4>
            <p className="text-center">
              We combine strategic planning, effective marketing and innovative event concepts to
              create engaging platforms that showcase businesses, encourage collaboration and
              generate meaningful business opportunities.
            </p>
          </>,
        ]}
      />

      <ButtonBlock
        id="block-69ba9971ad6f1"
        backgroundColor="#1e1a27"
        paddingTop="0px"
        paddingBottom="100px"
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
