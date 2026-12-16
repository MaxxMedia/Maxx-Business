import Link from 'next/link';
import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import type { ServiceGridItem } from '@/lib/block-types';

const FINANCIAL_SERVICES_ITEMS: ServiceGridItem[] = [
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
            <p>Executive manufacturing summits, OEM leadership forums and association roundtables</p>
          </li>
          <li>
            <p>International machinery pavilions and hosted buyer-supplier matchmaking programmes</p>
          </li>
          <li>
            <p>Awards ceremonies, gala evenings and VIP stakeholder networking</p>
          </li>
          <li>
            <p>
              Streamlined delegate registration, sponsor fulfilment and integrated media coverage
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
              Our <Link href="/our-approach">structured delivery approach</Link> aligns every forum
              with measurable commercial outcomes
            </p>
          </li>
          <li>
            <p>Close collaboration with trade associations, chambers of commerce and OEM leaders</p>
          </li>
          <li>
            <p>Sustainable venue practices and digital-first delegate communications</p>
          </li>
          <li>
            <p>Transparent sponsorship deliverables and post-event engagement reporting</p>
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
            <p>High-value partnerships between industrial investors, OEMs and suppliers</p>
          </li>
          <li>
            <p>Stronger cross-border trade ties and international delegation participation</p>
          </li>
          <li>
            <p>Demonstrable sponsor visibility across live stages, print and digital portals</p>
          </li>
        </ul>
      </>
    ),
  },
];

/** Industrial business forums overview grid section for `/our-work/financial-services`. */
export default function FinancialServicesOverviewSection() {
  return (
    <ServiceGridBlock
      id="block-69ba84042fa07"
      heading="Industrial business forums, executive summits and trade partnerships that drive growth"
      headingColor="#ffffff"
      intro={
        <p>
          Maxx Business Media convenes manufacturing leaders, institutional buyers, machinery
          investors and industry associations across DIEMEX, IndiaMetExpo and dedicated B2B
          summits. From keynote leadership forums and international buyer delegations to industry
          awards galas and multi-channel media campaigns, we create structured environments where
          strategic partnerships and capital investments take shape.
        </p>
      }
      items={FINANCIAL_SERVICES_ITEMS}
    />
  );
}
