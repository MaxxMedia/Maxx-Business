import type { Metadata } from 'next';
import Link from 'next/link';
import HeroBanner from '@/components/blocks/HeroBanner';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';

export const metadata: Metadata = {
  title: 'Quality Standards - Maxx Business Media ',
  description: 'Learn how Maxx Business Media  maintains the highest quality standards, ensuring consistency, compliance and excellence across every event, exhibition and experience.',
};

export default function OurApproachQualityStandardsPage() {
  return (
    <main>
      <HeroBanner
        id="block-6980c9b88db63"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/01/Rectangle-10.png',
          alt: 'Sibos food hall',
          width: '1728',
          height: '559',
          srcSet: '/wp-content/uploads/2026/01/Rectangle-10.png 1728w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Quality Standards' }}
      />
      <SingleColumnBlock
        id="block-6977a2aa836ab"
        backgroundColor="#1e1a27"
      >
        <h1><span style={{ color: '#ffffff' }}><strong>A leader in the field of quality</strong></span></h1>
        <p>Maxx Business Media  is committed to helping both our event and exhibitor clients as well as our suppliers comply with the regulations and ensure that processes are effective whilst not unnecessarily complicated.</p>
        <p>Whilst uptake across the industry has been mixed, we pride ourselves as a leader in this field and have taken the decision to apply the principles of the regulations to all of our projects across the globe, with the aim to continually raise the standards within the industry.</p>
        <h2><span style={{ color: '#ffffff' }}>We’re proud to have achieved and maintained six ISO quality standards</span></h2>
        <ul>
          <li><p>ISO 9001 – Implementing quality management system requirements for all areas of the business, including facilities, people, training, services and equipment.</p></li>
          <li><p>ISO 20121 – a management system standard designed to help organisations in the events industry improve the sustainability of their event related activities, products and services.</p></li>
          <li><p>ISO 14001 – provides assurance to company management and employees as well as external stakeholders that environmental impact is being measured and improved.</p></li>
          <li><p>ISO 45001 – intended to help organisations control occupational health and safety risks.</p></li>
          <li><p>ISO 27001 is the international standard for Information Security Management Systems (ISMS), providing security controls and processes to safeguard both our own and clients’ information, data, and other intellectual assets.</p></li>
          <li><p>ISO 22301 is the international standard for Business Continuity Management Systems (BCMS), designed to protect businesses from potential disruption due to unforeseen incidents including extreme weather, fire, flood, natural disaster, theft, IT outage, staff illness, and terrorist incident.</p></li>
        </ul>
        <p>Take a look at{' '}<span style={{ color: '#ffffff' }}><Link href="/our-work">some of our recent work</Link></span>.</p>
      </SingleColumnBlock>
    </main>
  );
}
