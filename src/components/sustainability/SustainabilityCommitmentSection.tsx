import { CommitmentBlock } from '@/components/blocks/TwoColumnsBlock';
import { SUSTAINABILITY_COMMITMENTS } from '@/data/sustainability';

/** ISO 20121, EcoVadis Silver, TRACE narrative paired with the five sustainability commitments. */
export default function SustainabilityCommitmentSection() {
  return (
    <CommitmentBlock
      id="block-698a1ade00cd5"
      backgroundColor="#000000"
      subheading="Our commitment"
      heading="Creating Impactful Exhibitions, Conferences & Business Experiences"
      body={
        <>
         <p>
  <strong>
    Maxx Business Media is committed to creating more sustainable exhibitions
    and conferences through responsible planning and environmentally conscious
    practices.
  </strong>
</p>
<p>
  We work closely with our exhibitors, visitors, suppliers and partners to
  encourage sustainability and minimise the environmental impact of our events.
</p>
<p>
  From efficient resource management and waste reduction to responsible
  sourcing, we continually seek ways to make our events more sustainable.
</p>
<p>
  We believe that successful events should create lasting business opportunities
  while making a positive contribution to society and the environment.
</p>
        </>
      }
      cardTitle="We are committed to:"
      cardGlowing={false}
      commitments={SUSTAINABILITY_COMMITMENTS}
    />
  );
}
