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
                Our service offerings span exhibitions, conferences, live events, sponsorships and
                industrial media—and with an agile approach we assemble the right specialists to
                meet the objectives of every exhibitor, sponsor, or programme brief.
              </span>{' '}
            </strong>
          </p>
          <p>
            <span style={{ color: '#e6e6e7' }}>
              We take a consultative approach with our partners, developing exhibition strategies,
              technical programmes and media campaigns that create the right industry connections
              with measurable results guaranteed.
            </span>
          </p>
          <p>
            <span style={{ color: '#e6e6e7' }}>
              Our experienced operations and editorial teams deliver trade exhibitions, conferences,
              live festivals and B2B publishing platforms across India and international markets. We
              take pride in our industry knowledge, transparency and the authenticity of every
              partnership.
            </span>
          </p>
        </>
      }
    />
  );
}
