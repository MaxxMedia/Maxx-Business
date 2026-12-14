import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import type { ServiceGridItem } from '@/lib/block-types';

const PHARMACEUTICAL_SERVICE_ITEMS: ServiceGridItem[] = [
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
            <p>Exhibitions and global congress programmes</p>
          </li>
          <li>
            <p>Exhibition stand feature areas and brand events</p>
          </li>
          <li>
            <p>Event technology, data capture and compliant journeys (HCP/non‑HCP)</p>
          </li>
          <li>
            <p>Sustainability planning and circular build strategies</p>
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
              Simplifying complexity through cohesive visitor journeys tailored to scientific,
              clinical and patient audiences
            </p>
          </li>
          <li>
            <p>Evidence-led content pathways delivered with ISO-aligned processes and strict compliance standards</p>
          </li>
          <li>
            <p>Sustainability reporting and transparent governance built in from the outset</p>
          </li>
          <li>
            <p>A commitment to accuracy, accessibility and seamless delivery across every stage of event planning</p>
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
            <p>Clearer knowledge transfer that helps scientific and clinical audiences engage with confidence</p>
          </li>
          <li>
            <p>
              More qualified interactions and stronger post-event insight through structured data
              capture and analysis
            </p>
          </li>
          <li>
            <p>
              Reduced environmental impact supported by carbon measurement, sustainable design and
              consistent compliance
            </p>
          </li>
        </ul>
      </>
    ),
  },
];

/** Pharmaceutical and healthcare services grid section for `/our-work/pharmaceutical`. */
export default function PharmaceuticalServicesSection() {
  return (
    <ServiceGridBlock
      id="block-69ba84042fa07"
      heading="Pharmaceutical and healthcare congress experiences that put people first"
      headingColor="#ffffff"
      intro={
        <p>
          Whether it’s a global congress, symposia, exhibition or brand activations, we bring
          scientific accuracy, compliance discipline and human design together. We shape clear
          content pathways, accessible environments and efficient operations, so HCPs, patients
          and partners get exactly what they need, without friction.
        </p>
      }
      items={PHARMACEUTICAL_SERVICE_ITEMS}
    />
  );
}
