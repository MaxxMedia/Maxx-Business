import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Two-column introduction section for `/our-work/conferences`. */
export default function ConferencesIntroSection() {
  return (
    <TwoColumnsBlock
      id="block-696a6f1c11e3e"
      backgroundColor="#05010f"
      leftChildren={
        <h2>
          <span style={{ color: '#ffffff' }}>
            Where Industry Leaders Meet, Ideas Evolve and Business Moves Forward.
          </span>
        </h2>
      }
      rightChildren={
        <>
          <p>
            <span style={{ color: '#e6e6e7' }}>
              <strong>Bringing the right people, knowledge and opportunities together.</strong>
            </span>
          </p>
          <p>
            Maxx Business Media creates industry-focused conferences and summits that connect
            business leaders, technology experts and decision-makers. Our platforms encourage
            knowledge exchange, showcase emerging trends and foster meaningful industry connections.
          </p>
        </>
      }
    />
  );
}
