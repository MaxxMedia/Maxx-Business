import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';

export const metadata: Metadata = {
  title: 'Sustainability Policy | Maxx Business Media ',
  description: 'Maxx Business Media \'s full sustainability policy details our commitment to sustainable events and exhibitions.',
};

export default function SustainabilitySustainabilityPolicyPage() {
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
        heading={{ level: 2, text: 'Sustainability Policy' }}
      />
      <SingleColumnBlock
        id="block-6977a2aa836ab"
        backgroundColor="#1e1a27"
      >
        <h1><span style={{ color: '#ffffff' }}><strong>Net Zero by 2050<br />{' '}</strong></span></h1>
        <p><span style={{ color: '#e6e6e7' }}><strong>Maxx Business Media ’s sustainability policy is designed as a comprehensive framework to guide our team, clients, and partners towards our environmental goals. By actioning our commitments, we will incorporate sustainability throughout our business practices to be Net Zero by 2050.</strong></span></p>
        <p>Our policy outlines our key commitments around:</p>
        <ul>
          <li><p>Stakeholder collaboration</p></li>
          <li><p>Embedding circular economy principles</p></li>
          <li><p>Sustainable procurement</p></li>
          <li><p>Measurement and reporting</p></li>
          <li><p>Reducing emissions from transport and travel</p></li>
        </ul>
        <p>It is underpinned by our ISO standards [ISO9001, ISO14001, ISO20121, ISO22301, ISO27001 and ISO45001], which provide a solid foundation for compliance and continuous improvement.</p>
        <p>With the support of our Sustainability Team, we are committed to innovative, adaptable strategies that respond to changing environmental standards and expectations.</p>
        <h2></h2>
        <h1><span style={{ color: '#ffffff' }}>Our key objectives</span></h1>
        <p>&nbsp;</p>
        <h3><span style={{ color: '#ffffff' }}><b>Stakeholder Collaboration</b></span></h3>
        <p>Acknowledging that meaningful change can only happen when we all work together, Maxx Business Media  prioritises collaboration with both internal and external stakeholders.</p>
        <p>We commit to empowering employees through education to foster a climate-conscious culture.</p>
        <p>As members of isla, we will support our staff with training and resources as well as participating in networking opportunities to build our knowledge through peer-to-peer learning.</p>
        <p>We endeavour to share these learnings with clients and our supply chain while fostering two-way communication, taking on board feedback and knowledge from our partners.</p>
        <h3><span style={{ color: '#ffffff' }}><b>Sustainable Procurement</b></span></h3>
        <p>Our environmental impact extends beyond Maxx Business Media  and into our supply chain. We are actively diversifying our roster of suppliers, prioritising partners who align with our standards for quality, value, and sustainability.</p>
        <p>Our first priority is to audit our existing suppliers and develop a procurement policy that enforces our sustainability criteria. The insights gained from this process will be used to introduce a weighted scoring system to help us prioritise suppliers who demonstrate strong commitments to sustainability, diversity, and ethical practices.</p>
        <h3><span style={{ color: '#ffffff' }}><b>Circular Economy</b></span></h3>
        <p>The Circular Economy is a system aimed at eliminating waste and ensuring the continual use of resources.</p>
        <p>The practice prioritises redesigning products and processes to reduce and eliminate waste. This is followed by reuse and repurposing of existing products or assets, before looking at alternative ways of using or processing products – like refurbishing.</p>
        <p>We have a 10-year target to begin designing zero waste events. We will reach this by integrating Circular Economy thinking from the design phase all the way through to waste disposal.</p>
        <p>To reach this gold standard we will:</p>
        <ul>
          <li><p>Identify educational needs within the team and build out resources and training</p></li>
          <li><p>Implement circular principles into each event, prioritising hired items and including an asset-end-of-life plan for materials</p></li>
          <li><p>Build local partnerships with organisations who can support enabling circularity across key event destinations</p></li>
          <li><p>Engage with venues and suppliers on waste management</p></li>
        </ul>
      </SingleColumnBlock>
    </main>
  );
}
