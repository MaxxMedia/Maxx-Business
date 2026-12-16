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
            <p>
              Automotive die &amp; mould, press tool, sheet metal stamping and EV component tooling
              pavilions at DIEMEX
            </p>
          </li>
          <li>
            <p>
              OEM buyer-supplier meets, automotive engineering summits and technical conferences
            </p>
          </li>
          <li>
            <p>
              Precision dimensional metrology and quality inspection showcases at IndiaMetExpo
            </p>
          </li>
          <li>
            <p>
              Integrated industrial media promotion across ToolingTrends.com, MetrologyUpdate.com and
              print publications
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
              Focused B2B exhibition and conference delivery connecting automotive OEMs, Tier-1
              suppliers and toolmakers
            </p>
          </li>
          <li>
            <p>
              Targeted visitor acquisition backed by verified manufacturing databases and industry
              associations
            </p>
          </li>
          <li>
            <p>
              Practical, sustainable exhibition operations using modular stands and digital event
              directories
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
            <p>Direct meetings with automotive procurement heads, plant directors and tooling buyers</p>
          </li>
          <li>
            <p>Live machine, die-casting and metrology product demonstrations on the show floor</p>
          </li>
          <li>
            <p>Year-round brand visibility across Maxx Business Media’s B2B publishing channels</p>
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
      heading="Connecting automotive OEMs, Tier-1 suppliers and precision toolmakers"
      headingColor="#ffffff"
      intro={
        <p>
          Through DIEMEX and IndiaMetExpo, Maxx Business Media brings together automotive
          manufacturers, EV powertrain engineers, stamping specialists, die-casters and metrology
          providers across India’s key manufacturing hubs including Pune, Bengaluru and Chennai.
          From turnkey exhibitor pavilions and technical summits to year-round editorial coverage on
          ToolingTrends.com, we create high-value commercial connections across the automotive supply
          chain.
        </p>
      }
      items={AUTOMOTIVE_SERVICE_ITEMS}
    />
  );
}
