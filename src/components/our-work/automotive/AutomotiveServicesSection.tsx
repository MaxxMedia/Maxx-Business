import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import type { ServiceGridItem } from '@/lib/block-types';

const AUTOMOTIVE_SERVICE_ITEMS: ServiceGridItem[] = [
  {
    content: (
      <>
        <h5>
          <strong>
            <span style={{ color: '#ffffff' }}>What we deliver</span>
          </strong>
        </h5>
        <ul>
          <li>
            <p>Product launches, experiential campaigns, press &amp; media activations, ride &amp; drive programmes</p>
          </li>
          <li>
            <p>Dealer network conferences, leadership summits, and training</p>
          </li>
          <li>
            <p>Exhibitions, sponsorship activations, and hospitality environments</p>
          </li>
          <li>
            <p>Integrated digital solutions – registration, apps, live content and test-drive management</p>
          </li>
        </ul>
      </>
    ),
  },
  {
    content: (
      <>
        <h5>
          <strong>
            <span style={{ color: '#ffffff' }}>How we work</span>
          </strong>
        </h5>
        <ul>
          <li>
            <p>
              Simple, human and results-driven agency with a delivery built on clear strategy,
              confident creative and operational excellence
            </p>
          </li>
          <li>
            <p>Sustainability embedded throughout, from circular build choices to measurable carbon reduction</p>
          </li>
          <li>
            <p>Supported by audited ISO standards and our EcoVadis Silver rating</p>
          </li>
        </ul>
      </>
    ),
  },
  {
    content: (
      <>
        <h5>
          <strong>
            <span style={{ color: '#ffffff' }}>Outcomes that matter</span>
          </strong>
        </h5>
        <ul>
          <li>
            <p>Sharper launches and media coverage</p>
          </li>
          <li>
            <p>Higher dealer engagement and learning retention</p>
          </li>
          <li>
            <p>Better qualified leads, clearer ROI, and post‑event insight</p>
          </li>
        </ul>
      </>
    ),
  },
];

/** Automotive sector services overview grid section for `/our-work/automotive`. */
export default function AutomotiveServicesSection() {
  return (
    <ServiceGridBlock
      id="block-69ba84042fa07"
      heading="Automotive events, experiences and exhibitions that move people"
      headingColor="#ffffff"
      intro={
        <p>
          From model launches and press drives to dealer conferences and sponsorship activations, we
          design and deliver Industrial Media &amp; Publishing that put your brand in the driving
          seat. Our teams combine audience insight, creative direction and meticulous operations to
          create moments that inform, inspire and convert on the stand, on stage and out on the
          road. We create powerful human experiences that turn interest into lasting advocacy.
        </p>
      }
      items={AUTOMOTIVE_SERVICE_ITEMS}
    />
  );
}
