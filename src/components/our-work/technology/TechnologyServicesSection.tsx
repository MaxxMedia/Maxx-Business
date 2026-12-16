import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import type { ServiceGridItem } from '@/lib/block-types';

const TECHNOLOGY_SERVICE_ITEMS: ServiceGridItem[] = [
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
              IndiaMetExpo showcases for CMMs, 3D laser scanners, optical metrology and automated
              inspection
            </p>
          </li>
          <li>
            <p>
              CAD/CAM software, CNC automation, robotics and Industry 4.0 smart manufacturing zones
              at DIEMEX
            </p>
          </li>
          <li>
            <p>
              Live metrology seminar theatres, technical keynotes and calibration workshops
            </p>
          </li>
          <li>
            <p>
              Always-on B2B digital publishing via MetrologyUpdate.com and ToolingTrends.com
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
            <p>Technical clarity connecting hardware innovators with shop-floor engineers</p>
          </li>
          <li>
            <p>Live demonstration theatres built for hands-on probing, scanning and software walkthroughs</p>
          </li>
          <li>
            <p>Integrated digital registration, lead capture and post-show media amplification</p>
          </li>
          <li>
            <p>Year-round B2B newsletters, product spotlights and industry news coverage</p>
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
            <p>Qualified product evaluations from QA heads, R&amp;D teams and automation buyers</p>
          </li>
          <li>
            <p>Higher technical seminar engagement and live booth demonstrations</p>
          </li>
          <li>
            <p>Sustained digital reach across India’s manufacturing and metrology ecosystem</p>
          </li>
        </ul>
      </>
    ),
  },
];

/** Industrial technology and metrology services grid section for `/our-work/technology`. */
export default function TechnologyServicesSection() {
  return (
    <ServiceGridBlock
      id="block-69ba84042fa07"
      heading="Industrial Technology, Precision Metrology & Digital Media Platforms"
      headingColor="#ffffff"
      intro={
        <p>
          Maxx Business Media bridges live industrial technology showcases and specialised digital
          media. Across IndiaMetExpo, DIEMEX, MetrologyUpdate.com and ToolingTrends.com, we help
          metrology leaders, robotics integrators, CAD/CAM developers and smart manufacturing
          pioneers demonstrate precision technology directly to engineering decision-makers.
        </p>
      }
      items={TECHNOLOGY_SERVICE_ITEMS}
    />
  );
}
