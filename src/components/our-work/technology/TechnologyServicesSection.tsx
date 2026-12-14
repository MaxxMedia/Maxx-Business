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
            <p>Developer and partner conferences, tech forums, summits and roadshows</p>
          </li>
          <li>
            <p>Demo zones, hands‑on labs, sandboxes and certification hubs</p>
          </li>
          <li>
            <p>Keynote stagecraft, content design and live/broadcast production</p>
          </li>
          <li>
            <p>Event tech stack includes registration, apps, personal schedules, real‑time analytics</p>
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
            <p>Clarity over jargon</p>
          </li>
          <li>
            <p>Fast decisions, solid governance</p>
          </li>
          <li>
            <p>Sustainable choices measured and reported</p>
          </li>
          <li>
            <p>Global associate network gives you scale without complexity</p>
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
            <p>Higher session satisfaction and dwell time</p>
          </li>
          <li>
            <p>Stronger community engagement and NPS</p>
          </li>
          <li>
            <p>Clear product education metrics that support adoption</p>
          </li>
        </ul>
      </>
    ),
  },
];

/** Technology sector services grid section for `/our-work/technology`. */
export default function TechnologyServicesSection() {
  return (
    <ServiceGridBlock
      id="block-69ba84042fa07"
      heading="Technology conferences and events that turn adoption into advocacy"
      headingColor="#ffffff"
      intro={
        <p>
          For developer conferences, partner ecosystems, product demos and showcase labs, we
          translate complex technology into experiences people can grasp, enjoy and champion. We
          plan the content architecture, design intuitive spaces, and integrate digital tools into
          sessions, demos and data flow as one. We create powerful human experiences that help
          communities learn, connect and build.
        </p>
      }
      items={TECHNOLOGY_SERVICE_ITEMS}
    />
  );
}
