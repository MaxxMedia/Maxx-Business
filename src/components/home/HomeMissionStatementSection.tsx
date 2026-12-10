import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';

/** Centered positioning statement separating the exhibitor logos and awards sections. */
export default function HomeMissionStatementSection() {
  return (
    <SingleColumnBlock id="home-single-col" whiteBorder>
      <h3 className="text-center">
        We are a leading B2B exhibition, conference and media organisation, creating impactful
        business platforms across industries.
      </h3>
      <h3 className="text-center">
        <span style={{ color: '#f2c418' }}>
          We bring industries together, connect businesses and create opportunities for growth.
        </span>
      </h3>
    </SingleColumnBlock>
  );
}
