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
            <p>
              Cleanroom injection moulds, multi-cavity medical device tooling and pharma packaging
              mould showcases at DIEMEX
            </p>
          </li>
          <li>
            <p>
              Non-contact optical inspection, machine vision and dimensional calibration systems at
              IndiaMetExpo
            </p>
          </li>
          <li>
            <p>
              Technical seminars on precision manufacturing, quality assurance and regulatory
              traceability
            </p>
          </li>
          <li>
            <p>
              Targeted B2B audience campaigns and product spotlights via MetrologyUpdate.com and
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
              Curated exhibition zones connecting medical plastics processors, packaging engineers
              and tooling specialists
            </p>
          </li>
          <li>
            <p>
              Dedicated live inspection demonstration bays for sensitive optical, laser and CMM
              equipment
            </p>
          </li>
          <li>
            <p>
              Structured trade visitor outreach across pharmaceutical packaging, medtech and life
              sciences manufacturers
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
              Direct engagement with medical device OEMs, pharmaceutical packaging plants and QA
              directors
            </p>
          </li>
          <li>
            <p>
              Clear demonstration of repeatable micron-level tooling and automated defect inspection
            </p>
          </li>
          <li>
            <p>
              Stronger technical credibility across live exhibitions, print magazines and digital
              portals
            </p>
          </li>
        </ul>
      </>
    ),
  },
];

/** Medical and pharma tooling services grid section for `/our-work/pharmaceutical`. */
export default function PharmaceuticalServicesSection() {
  return (
    <ServiceGridBlock
      id="block-69ba84042fa07"
      heading="Cleanroom Moulds, Medical Device Tooling & Precision Healthcare Metrology"
      headingColor="#ffffff"
      intro={
        <p>
          Medical device components and pharmaceutical packaging demand ultra-clean moulding,
          zero-defect surface finishes and 100% dimensional traceability. Through DIEMEX and
          IndiaMetExpo, Maxx Business Media connects high-precision mould makers, hot-runner
          specialists, automation integrators and non-contact inspection leaders with India’s
          fast-growing medtech and pharmaceutical manufacturing sector.
        </p>
      }
      items={PHARMACEUTICAL_SERVICE_ITEMS}
    />
  );
}
