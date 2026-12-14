import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Two-column introduction section for `/our-work/sponsorship-activation`. */
export default function SponsorshipIntroSection() {
  return (
    <TwoColumnsBlock
      id="block-696a6f1c11e3e"
      backgroundColor="#05010f"
      leftChildren={
        <h2>
          <span style={{ color: '#ffffff' }}>
            Building Partnerships. Creating Brand Visibility.
          </span>
        </h2>
      }
      rightChildren={
        <>
          <p>
            <strong>
              Meaningful sponsorship opportunities that connect brands with the right industries,
              decision-makers and business audiences.
            </strong>
          </p>
          <p>
            Maxx Business Media offers sponsorship and brand partnership opportunities across its
            industrial exhibitions, conferences, summits and industry initiatives. We work with
            companies to identify suitable platforms and develop sponsorship packages that support
            their marketing, branding and business objectives.
          </p>
          <p>
            From title and presenting sponsorships to conference sessions, exhibition branding and
            promotional partnerships, we help sponsors strengthen their industry presence and build
            valuable connections with manufacturers, technology providers, buyers and industry
            professionals.
          </p>
        </>
      }
    />
  );
}
