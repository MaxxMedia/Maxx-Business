import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Two-column introduction section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsIntroSection() {
  return (
    <TwoColumnsBlock
      id="block-696a6f1c11e3e"
      backgroundColor="#05010f"
      leftChildren={
        <h2>
          <span style={{ color: '#ffffff' }}>
            Creating Business Platforms. Connecting Industries.
          </span>
        </h2>
      }
      rightChildren={
        <>
          <p>
            <strong>
              Exhibitions are powerful business platforms that bring industries together, showcase
              innovations, facilitate meaningful connections and create new market opportunities.
            </strong>
          </p>
          <p>
            With extensive experience in B2B media, trade exhibitions and industry engagement, Maxx
            Business Media specialises in organising professional exhibitions, international trade
            shows and industry-focused conferences that connect manufacturers, technology providers,
            buyers and business leaders.
          </p>
        </>
      }
    />
  );
}
