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
            <p>Flagship forums, leadership summits and investor events</p>
          </li>
          <li>
            <p>Branded environments for global exhibitions and conferences</p>
          </li>
          <li>
            <p>Networking and hospitality that strengthen connections</p>
          </li>
          <li>
            <p>Secure registration, data stewardship and compliant audience journeys</p>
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
              Our <Link href="/our-approach">Proven Process</Link> guides every project to success
            </p>
          </li>
          <li>
            <p>Disciplined delivery ensures seamless, governed execution</p>
          </li>
          <li>
            <p>Sustainability and accessibility run through every decision</p>
          </li>
          <li>
            <p>Transparent reporting and open‑book processes</p>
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
            <p>Stronger stakeholder relationships and reputation</p>
          </li>
          <li>
            <p>Higher quality conversations and investor confidence</p>
          </li>
          <li>
            <p>Sponsor value proven by data, not just visibility</p>
          </li>
        </ul>
      </>
    ),
  },
];

/** Financial services overview grid section for `/our-work/financial-services`. */
export default function FinancialServicesOverviewSection() {
  return (
    <ServiceGridBlock
      id="block-69ba84042fa07"
      heading="Financial services event management, conferences and forums that build trust"
      headingColor="#ffffff"
      intro={
        <p>
          We help global banks, payment companies and fintechs convene their most important
          conversations, securely, accessibly and at scale. From C‑suite forums and investor summits
          to global industry conferences, we design content‑rich programmes, craft environments that
          invite dialogue, and orchestrate seamless production across exhibitions, conferences and
          events. Our approach is human‑first, expertly simple, and focused on measurable outcomes.
        </p>
      }
      items={FINANCIAL_SERVICES_ITEMS}
    />
  );
}
