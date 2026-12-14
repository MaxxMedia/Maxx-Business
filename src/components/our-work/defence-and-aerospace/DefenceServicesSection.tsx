import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import type { ServiceGridItem } from '@/lib/block-types';

const DEFENCE_SERVICE_ITEMS: ServiceGridItem[] = [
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
            <p>
              International air show activations, exhibition booth design and build, chalet &amp;
              pavilion design, fit out and management
            </p>
          </li>
          <li>
            <p>
              Leadership conferences, stakeholder engagement events, capability showcases and
              executive briefings
            </p>
          </li>
          <li>
            <p>
              VIP hospitality, chalet management, hosted buyer programmes and customer engagement
              experiences
            </p>
          </li>
          <li>
            <p>
              Integrated digital solutions including registration, event apps, lead capture, live
              content and audience engagement
            </p>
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
              Simple, human and results-driven agency delivering strategic thinking, creative
              excellence and flawless execution in complex, security-conscious environments
            </p>
          </li>
          <li>
            <p>
              Sustainability embedded throughout, from responsible build methodologies and material
              reuse to measurable carbon reduction initiatives
            </p>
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
            <p>Increased engagement with government, military and industry decision-makers</p>
          </li>
          <li>
            <p>Stronger brand presence at major air shows and defence exhibitions</p>
          </li>
          <li>
            <p>Better qualified opportunities, measurable business outcomes and post-event intelligence</p>
          </li>
        </ul>
      </>
    ),
  },
];

/** Aerospace and defence services overview grid section for `/our-work/defence-and-aerospace`. */
export default function DefenceServicesSection() {
  return (
    <ServiceGridBlock
      id="block-69ba84042fa07"
      heading="Aerospace & Defence Events, Exhibitions and Experiences Built for Complex Environments"
      headingColor="#ffffff"
      intro={
        <>
          <p>
            From international air shows and defence exhibitions to leadership conferences, VIP
            hospitality programmes and stakeholder engagement events, we design and deliver
            Industrial Media &amp; Publishing for the aerospace, defence and aviation sectors
            worldwide.
          </p>
          <p>
            Our heritage is firmly rooted in aerospace and defence. Originally focused on
            exhibition stand design and project management, we supported industry-leading
            organisations at some of the world’s most respected industry events, including
            Farnborough International Airshow, Paris Air Show, DSEI, IDEX, AUSA and Dubai Airshow.
          </p>
          <p>
            Today, we continue to create powerful human experiences that help aerospace and defence
            organisations engage customers, partners, stakeholders and decision-makers.
          </p>
        </>
      }
      items={DEFENCE_SERVICE_ITEMS}
    />
  );
}
