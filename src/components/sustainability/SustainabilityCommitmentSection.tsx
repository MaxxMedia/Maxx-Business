import { CommitmentBlock } from '@/components/blocks/TwoColumnsBlock';
import { SUSTAINABILITY_COMMITMENTS } from '@/data/sustainability';

/** ISO 20121, EcoVadis Silver, TRACE narrative paired with the five sustainability commitments. */
export default function SustainabilityCommitmentSection() {
  return (
    <CommitmentBlock
      id="block-698a1ade00cd5"
      backgroundColor="#000000"
      subheading="Our commitment"
      heading="Award-winning conferences, events and exhibits across the globe"
      body={
        <>
          <p>
            <strong>
              The Maxx Business Media  team is committed to integrating true environmental and
              socially responsible actions into every project we undertake.
            </strong>
          </p>
          <p>
            Working in partnership, we can leave a positive legacy from our global projects for the
            planet and our people by reinventing corporate events.
          </p>
          <p>
            Maxx Business Media  is living up to our agency promise of accountability, with
            environmental impact you can track. We achieved ISO 20121 accreditation in 2016, a
            management system standard designed to help organisations in the events industry improve
            the sustainability of their event related activities, products and services.
          </p>
          <p>
            We are EcoVadis Silver Sustainability Accredited which places us in the top 15% of
            companies assessed by EcoVadis, recognising our efforts in reducing our carbon
            footprint, promoting fair labour practices and upholding ethical business standards.
          </p>
          <p>
            We also use TRACE, the definitive carbon measurement platform for sustainable events, to
            provide greater transparency and accountability on the environmental impact of event
            activities for live, hybrid, and digital events.
          </p>
        </>
      }
      cardTitle="We are committed to:"
      cardGlowing={false}
      commitments={SUSTAINABILITY_COMMITMENTS}
    />
  );
}
