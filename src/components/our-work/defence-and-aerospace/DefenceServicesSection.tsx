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
              High-tolerance tooling, composite mould and precision machining showcases at DIEMEX
            </p>
          </li>
          <li>
            <p>
              Coordinate measuring machines (CMM), 3D laser scanning and NDT inspection zones at
              IndiaMetExpo
            </p>
          </li>
          <li>
            <p>
              Invite-only executive industry seminars, VIP networking evenings and buyer-supplier
              roundtables
            </p>
          </li>
          <li>
            <p>
              Technical media spotlights and editorial coverage across MetrologyUpdate.com and
              ToolingTrends.com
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
              Structured, detail-oriented exhibition and seminar management tailored to high-precision
              engineering brands
            </p>
          </li>
          <li>
            <p>
              Curated B2B matchmaking connecting aerospace Tier-1 contractors, tooling suppliers and
              calibration specialists
            </p>
          </li>
          <li>
            <p>
              Responsible modular booth infrastructure, digital lead capture and streamlined venue
              operations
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
            <span style={{ color: '#ffffff' }}>Outcomes that matter</span>
          </strong>
        </h5>
        <ul>
          <li>
            <p>
              Direct engagement with aerospace, defence and precision engineering procurement
              decision-makers
            </p>
          </li>
          <li>
            <p>
              Credible technical visibility for mission-critical tooling, inspection and calibration
              capabilities
            </p>
          </li>
          <li>
            <p>
              Qualified commercial pipelines and ongoing media presence after the exhibition floor
              closes
            </p>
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
      heading="Precision Tooling, Metrology & Manufacturing Forums for Aerospace & Defence"
      headingColor="#ffffff"
      intro={
        <>
          <p>
            Aerospace and defence manufacturing demands zero-defect tolerances, traceable
            calibration and specialist tooling partnerships. Across DIEMEX and IndiaMetExpo, Maxx
            Business Media connects precision toolmakers, multi-axis CNC innovators and dimensional
            metrology leaders with aerospace and defence supply-chain buyers.
          </p>
          <p>
            From high-specification exhibition zones and live 3D inspection demonstrations to
            executive seminars and leadership networking evenings, we provide trusted B2B platforms
            that accelerate indigenous manufacturing and global technology exchange.
          </p>
        </>
      }
      items={DEFENCE_SERVICE_ITEMS}
    />
  );
}
