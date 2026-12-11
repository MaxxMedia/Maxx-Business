import { FullwidthSplitBlock } from '@/components/blocks/TwoColumnsBlock';

/** Full-width parallax forest split section leading to the footer contact CTA. */
export default function SustainabilitySplitSection() {
  return (
    <FullwidthSplitBlock
      id="block-698b5488cf554"
      image={{
        src: '/wp-content/uploads/2026/02/image-10.png',
        alt: 'A green forest scene',
        parallaxSpeed: '.8',
      }}
      body={
        <>
          <p>
             Building on our passion for creating powerful business connections, Maxx
  Business Media continues to bring industries, businesses and people together
  through impactful exhibitions, conferences and media platforms.
          </p>
          <p>
            With an open-minded approach and a focus on innovation, we embrace new ideas
  and technologies to enhance our services while creating value for our clients,
  partners, exhibitors and visitors.
          </p>
          <p>
             We are committed to delivering professionally managed exhibitions and
  conferences that inspire collaboration, encourage innovation and create
  meaningful business opportunities.
          </p>
          <p>Every great partnership begins with a conversation.</p>
          <p>
            <span style={{ color: '#c6d22d' }}>
              <a href="#main-footer">Contact us </a>to discuss your next project!
            </span>
          </p>
        </>
      }
    />
  );
}
