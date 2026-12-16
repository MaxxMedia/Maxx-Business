import FullWidthMediaBlock from '@/components/blocks/FullWidthMediaBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Introduction to collaboration, teamwork, and full-width team imagery at Maxx Business Media. */
export default function WorkWithUsIntroSection() {
  return (
    <>
      <SingleColumnBlock id="block-6980d106d3080" backgroundColor="#05010f" pb24>
        <h4>
          <span style={{ color: '#f2c418' }}>Work for us</span>
        </h4>
        <h1>
          <span style={{ color: '#fff' }}>
            <strong>Join the Maxx Business Media team</strong>
          </span>
        </h1>
      </SingleColumnBlock>
      <TwoColumnsBlock
        id="block-6980d106d34ab"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <p>
              At Maxx Business Media, we bring industries together through exhibitions, conferences and industrial media. We believe in teamwork, commitment and continuous learning, creating an environment where people can contribute ideas, develop their skills and grow professionally.
            </p>
          </>
        }
        rightChildren={
          <>
            <p>
              We value initiative, integrity and collaboration. If you are passionate about business events, marketing, sales, communications or industrial media, join our team and be part of creating meaningful industry connections and business opportunities.
            </p>
          </>
        }
      />
      <FullWidthMediaBlock
        id="block-6a86e38bc42b4"
        innerBorder
        mediaType="image"
        src="/images/team/team-2.jpeg"
        alt="Maxx Business Media team members"
        width="2048"
        height="745"
        srcSet="/images/team/team-2.jpeg 2048w"
        sizes="auto, (max-width: 2048px) 100vw, 2048px"
      />
    </>
  );
}
