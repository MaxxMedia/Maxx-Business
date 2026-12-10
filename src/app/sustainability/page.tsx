import type { Metadata } from 'next';
import Link from 'next/link';
import HeroBanner from '@/components/blocks/HeroBanner';
import { CommitmentBlock, FullwidthSplitBlock } from '@/components/blocks/TwoColumnsBlock';
import GlobalNetworkBlock from '@/components/blocks/GlobalNetworkBlock';

export const metadata: Metadata = {
  title: 'Sustainability | Maxx Business Media \'s approach to sustainability',
  description: 'Maxx Business Media  delivers sustainable events with measurable impact through responsible, ethical and environmentally focused practices.',
};

export default function SustainabilityPage() {
  return (
    <main>
      <HeroBanner
        id="block-698358d4dbdb1"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/02/image-10.png',
          alt: 'A green forest scene',
          width: '844',
          height: '606',
          srcSet: '/wp-content/uploads/2026/02/image-10.png 844w',
          sizes: '100vw',
        }}
        wideCol
        heading={{ level: 2, text: 'Our Commitment' }}
        cta={{ label: 'Explore our work', href: '/our-work' }}
      />
      <CommitmentBlock
        id="block-698a1ade00cd5"
        backgroundColor="#000000"
        subheading="Our commitment"
        heading="Award-winning conferences, events and exhibits across the globe"
        body={
          <>
            <p><strong>The Maxx Business Media  team is committed to integrating true environmental and socially responsible actions into every project we undertake.</strong></p>
            <p>Working in partnership, we can leave a positive legacy from our global projects for the planet and our people by reinventing corporate events.</p>
            <p>Maxx Business Media  is living up to our agency promise of accountability, with environmental impact you can track. We achieved ISO 20121 accreditation in 2016, a management system standard designed to help organisations in the events industry improve the sustainability of their event related activities, products and services.</p>
            <p>We are EcoVadis Silver Sustainability Accredited which places us in the top 15% of companies assessed by EcoVadis, recognising our efforts in reducing our carbon footprint, promoting fair labour practices and upholding ethical business standards.</p>
            <p>We also use TRACE, the definitive carbon measurement platform for sustainable events, to provide greater transparency and accountability on the environmental impact of event activities for live, hybrid, and digital events.</p>
          </>
        }
        cardTitle="We are committed to:"
        cardGlowing={false}
        commitments={[
          {
            iconSrc: '/wp-content/uploads/2026/03/Process.png',
            iconAlt: 'Process icon',
            content: (
              <>
                <h4><span style={{ color: '#f2c418' }}>Process</span></h4>
                <p>Embed sustainability into Maxx Business Media ’s business operations and processes</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Engagement.png',
            iconAlt: 'Engagement icon',
            content: (
              <>
                <h4><span style={{ color: '#f2c418' }}>Engagement</span></h4>
                <p>Maxx Business Media  will prioritise true engagement – two-way conversations, education and collaboration with the Maxx Business Media  ecosystem</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Suppliers.png',
            iconAlt: 'Supplier icon',
            content: (
              <>
                <h4><span style={{ color: '#f2c418' }}>Suppliers</span></h4>
                <p>Diversify our supply chain to include those suppliers meeting the criteria for quality, value, and services, while prioritising sustainability, diversity, and ethical sourcing</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Circular-economy.png',
            iconAlt: 'Circular economy icon',
            content: (
              <>
                <h4><span style={{ color: '#f2c418' }}>Circular Economy</span></h4>
                <p>Integrate Circular Economy thinking from the design phase all the way through to waste disposal</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Reporting.png',
            iconAlt: 'Reporting icon',
            content: (
              <>
                <h4><span style={{ color: '#f2c418' }}>Reporting</span></h4>
                <p>Embed measurement and reporting into projects and company operations, with measurable results guaranteed</p>
              </>
            ),
          },
        ]}
      />
      <FullwidthSplitBlock
        id="block-698b5488cf554"
        image={{
          src: '/wp-content/uploads/2026/02/image-10.png',
          alt: 'A green forest scene',
          parallaxSpeed: '.8',
        }}
        body={
          <>
            <p>Building upon this foundation, our continued purpose and passion of ‘Creating Powerful Business Connections’ will be sustained and enable us to continue to connect people and brands on a global scale.</p>
            <p>Our team’s open-minded, positive approach will enable us to utilise future innovations and technology to enhance our offering while always doing the right thing for our clients, partners, teams, and the planet.</p>
            <p>We deliver and manage sustainable award-winning conferences, events and exhibits across the globe.</p>
            <p>It all starts with a conversation.</p>
            <p><span style={{ color: '#c6d22d' }}><a href="#main-footer">Contact us{' '}</a>to discuss your next project!</span></p>
          </>
        }
      />
      <GlobalNetworkBlock
        id="block-6989f5a6b8551"
        backgroundColor="#1e1a27"
        mapImageSrc="/wp-content/uploads/2026/02/Maxx Business Media _Map-1-2-1.png"
        mapImageAlt="World Map"
      >
        <h2><strong><span style={{ color: '#f2c418' }}>Global, local, digital and physical</span></strong></h2>
        <p>Maxx Business Media  have an extensive network of global partnerships with event suppliers and associates.</p>
        <p>Our global network covers all aspects of event delivery, to include:</p>
        <ul>
          <li><p>Exhibition build</p></li>
          <li><p>Audio Visual (AV)</p></li>
          <li><p>Hospitality staff</p></li>
          <li><p>Graphic production</p></li>
          <li><p>Event technology</p></li>
          <li><p>Event services – furniture hire, floral, catering, etc.</p></li>
          <li><p>Transportation and freighting</p></li>
          <li><p>Destination Management Companies</p></li>
          <li><p>Storage</p></li>
        </ul>
        <p>The combination of our events industry knowledge and robust tender and procurement process means that we are able to assure quality and value.</p>
        <p>Our international event delivery has resulted in proven relationships with suppliers in the UK, Europe, Middle East, North America, Asia and Australasia.</p>
        <p><Link href="/sustainability/sustainability-policy"><span style={{ color: '#f2c418' }}>View our full sustainability policy</span></Link></p>
      </GlobalNetworkBlock>
    </main>
  );
}
