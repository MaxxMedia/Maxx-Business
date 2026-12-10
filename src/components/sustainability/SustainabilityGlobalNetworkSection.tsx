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
      mapImageAlt="World Map"
    >
      <h2>
        <strong>
          <span style={{ color: '#f2c418' }}>Global, local, digital and physical</span>
        </strong>
      </h2>
      <p>
        Maxx Business Media  have an extensive network of global partnerships with event suppliers
        and associates.
      </p>
      <p>Our global network covers all aspects of event delivery, to include:</p>
      <ul>
        {SUSTAINABILITY_GLOBAL_CAPABILITIES.map((item) => (
          <li key={item}>
            <p>{item}</p>
          </li>
        ))}
      </ul>
      <p>
        The combination of our events industry knowledge and robust tender and procurement process
        means that we are able to assure quality and value.
      </p>
      <p>
        Our international event delivery has resulted in proven relationships with suppliers in the
        UK, Europe, Middle East, North America, Asia and Australasia.
      </p>
      <p>
        <Link href="/sustainability/sustainability-policy">
          <span style={{ color: '#f2c418' }}>View our full sustainability policy</span>
        </Link>
      </p>
    </GlobalNetworkBlock>
  );
}
