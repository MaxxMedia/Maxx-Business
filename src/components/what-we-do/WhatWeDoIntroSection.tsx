import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Two-column overview of Maxx Business Media's consultative service model. */
export default function WhatWeDoIntroSection() {
  return (
    <TwoColumnsBlock
      id="block-696a3c2fc7e6f"
      backgroundColor="#1e1a27"
      showDivider
      leftChildren={
        <>
          <h1>
            <span style={{ color: '#ffffff' }}>
              <strong>
                Bringing strategy, creativity and precision together across every event
              </strong>
            </span>
          </h1>
        </>
      }
      rightChildren={
        <>
          <p>
            <strong>
              <span style={{ color: '#e6e6e7' }}>
                Our service offerings are very diverse, but with an agile approach we are always
                able to craft the right team of skills and personalities to meet the individual
                needs of any client, brief or project.
              </span>{' '}
            </strong>
          </p>
          <p>
            <span style={{ color: '#e6e6e7' }}>
              We take a consultative approach with our clients, developing strategies and creative
              concepts resulting in the right connections that meet clear objectives. Measurable
              results guaranteed.
            </span>
          </p>
          <p>
            <span style={{ color: '#e6e6e7' }}>
              Our experienced project management team produces exceptional events, experiences and
              exhibitions around the globe. We love what we do, and pride ourselves on our honesty
              and the authenticity of our work, and we’re a fun bunch too!
            </span>
          </p>
        </>
      }
    />
  );
}
