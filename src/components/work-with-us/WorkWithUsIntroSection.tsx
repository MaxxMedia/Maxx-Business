import FullWidthMediaBlock from '@/components/blocks/FullWidthMediaBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Introduction to employee ownership, collaboration, and full-width team imagery. */
export default function WorkWithUsIntroSection() {
  return (
    <>
      <SingleColumnBlock id="block-6980d106d3080" backgroundColor="#05010f" pb24>
        <h4>
          <span style={{ color: '#f2c418' }}>Work for us</span>
        </h4>
        <h1>
          <span style={{ color: '#fff' }}>
            <strong>Join the Maxx Business Media  team</strong>
          </span>
        </h1>
      </SingleColumnBlock>
      <TwoColumnsBlock
        id="block-6980d106d34ab"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <p>
              At Maxx Business Media , we believe in creating extraordinary experiences through
              collaboration, creativity and commitment. Joining our team means working alongside
              passionate professionals who thrive on delivering exceptional events and experiences
              for world-class brands. We value curiosity, innovation and integrity, empowering every
              individual to grow, contribute, and make a real impact in an environment that
              celebrates ideas and rewards initiative.
            </p>
          </>
        }
        rightChildren={
          <>
            <p>
              We’re proud to be an <strong>Employee Ownership Trust</strong>. That means every
              colleague has a genuine stake in our success and a voice in how we grow – fuelling a
              culture of doing the right thing, being honest, trusted and agile, and staying focused
              on delivering measurable results for our clients. When you work with us, you’re not
              just part of a company; you’re part of a team that shares responsibility, celebrates
              achievements, and shapes the future together.
            </p>
          </>
        }
      />
      <FullWidthMediaBlock
        id="block-6a86e38bc42b4"
        innerBorder
        mediaType="image"
        src="/wp-content/uploads/2026/03/Maxx Business Media _Team.jpg"
        alt="Maxx Business Media  team members"
        width="2048"
        height="745"
        srcSet="/wp-content/uploads/2026/03/Maxx Business Media _Team.jpg 2048w"
        sizes="auto, (max-width: 2048px) 100vw, 2048px"
      />
    </>
  );
}
