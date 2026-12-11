import Link from 'next/link';
import GlobalNetworkBlock from '@/components/blocks/GlobalNetworkBlock';
import { SUSTAINABILITY_GLOBAL_CAPABILITIES } from '@/data/sustainability';

/** Global supplier network map and full sustainability policy link. */
export default function SustainabilityGlobalNetworkSection() {
  return (
    
<GlobalNetworkBlock
  id="block-6989f5a6b8551"
  backgroundColor="#1e1a27"
  mapImageSrc="/wp-content/uploads/2026/02/Maxx Business Media _Map-1-2-1.png"
  mapImageAlt="Maxx Business Media Global Network"
>
  <h2>
    <strong>
      <span style={{ color: '#f2c418' }}>Connecting Industries Across Borders</span>
    </strong>
  </h2>
  <p>
    Maxx Business Media brings together businesses, industry leaders and
    professionals through a growing network of international partnerships
    and business connections.
  </p>
  <p>Our global network enables us to deliver:</p>
  <ul>
    {[
      'International Exhibitor and Visitor Engagement',
      'Global Sales and Marketing Partnerships',
      'International Industry Collaborations',
      'Exhibition and Conference Management',
      'Business Networking and B2B Opportunities',
      'Strategic Partnerships and Market Development',
    ].map((item) => (
      <li key={item}>
        <p>{item}</p>
      </li>
    ))}
  </ul>
  <p>
    With strong industry knowledge, collaborative partnerships and
    a commitment to quality, we create platforms that help businesses
    explore new markets, build relationships and expand their reach.
  </p>
  <p>
    Our connections across India and international markets help bring
    together manufacturers, technology providers, industry associations
    and decision-makers to create meaningful business opportunities.
  </p>
  <p>
    <Link href="/contact">
      <span style={{ color: '#f2c418' }}>Connect with our team</span>
    </Link>
  </p>
</GlobalNetworkBlock>

  );
}
