import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Two-column introduction highlighting Maxx Business Media's core mission. */
export default function HomeIntroSection() {
  return (
    <TwoColumnsBlock
      id="block-69663a243c5c2"
      backgroundColor="#1e1a27"
      pt5
      showDivider
      leftChildren={
        <h2>
          <span style={{ color: '#ffffff' }}>
            <strong>Connecting Industries. Building Business Relationships.</strong>
          </span>
        </h2>
      }
      rightChildren={
        <>
          <p>
            At Maxx Business Media, we bring businesses, industry leaders and professionals together
            through impactful exhibitions, conferences and industry-focused media. We work closely
            with our partners to understand their goals and create platforms that encourage
            collaboration, showcase innovation and generate meaningful business opportunities.
          </p>
          <p>&nbsp;</p>
          <p>
            <strong>
              From exhibition planning and conference management to industry media and brand
              promotion, our services are designed to connect businesses, strengthen industry
              relationships and drive growth.
            </strong>
          </p>
        </>
      }
      rightNoMarginBottom
    />
  );
}
