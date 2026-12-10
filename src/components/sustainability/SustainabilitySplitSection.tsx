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
            Building upon this foundation, our continued purpose and passion of ‘Creating Powerful
            Business Connections’ will be sustained and enable us to continue to connect people and
            brands on a global scale.
          </p>
          <p>
            Our team’s open-minded, positive approach will enable us to utilise future innovations
            and technology to enhance our offering while always doing the right thing for our
            clients, partners, teams, and the planet.
          </p>
          <p>
            We deliver and manage sustainable award-winning conferences, events and exhibits across
            the globe.
          </p>
          <p>It all starts with a conversation.</p>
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
