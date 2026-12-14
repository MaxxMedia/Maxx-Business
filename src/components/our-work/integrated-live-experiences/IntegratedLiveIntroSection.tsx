import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Two-column introduction section for `/our-work/integrated-live-experiences`. */
export default function IntegratedLiveIntroSection() {
  return (
    <TwoColumnsBlock
      id="block-696a6f1c11e3e"
      backgroundColor="#05010f"
      leftChildren={
        <h2>
          <span style={{ color: '#ffffff' }}>
            Informing Industries. Connecting Businesses. Driving Growth.
          </span>
        </h2>
      }
      rightChildren={
        <>
          <p>
            <strong>
              Industry-focused media plays an important role in connecting businesses, sharing
              knowledge, showcasing innovations and keeping professionals informed about changing
              technologies and market developments.
            </strong>
          </p>
          <p>
            Maxx Business Media develops specialised industrial media platforms and publications
            that serve the manufacturing, engineering, tooling and metrology sectors. Through our
            digital platforms, industry magazines and targeted communication channels, we help
            businesses reach relevant audiences and strengthen their industry presence.
          </p>
        </>
      }
    />
  );
}
