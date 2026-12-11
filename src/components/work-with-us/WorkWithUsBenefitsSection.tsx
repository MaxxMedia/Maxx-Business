import FullWidthMediaBlock from '@/components/blocks/FullWidthMediaBlock';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Employee benefits list, career development details, and full-width team image. */
export default function WorkWithUsBenefitsSection() {
  return (
    <>
      <TwoColumnsBlock
        id="block-6985bf876cdbd"
        backgroundColor="#262154"
        whiteBorder
        leftChildren={
          <>
            <ul>
              <li>
                <p>Competitive salary packages based on role, experience and performance.</p>
              </li>
              <li>
                <p>
                  Learning and development opportunities to build professional skills and industry knowledge.
                </p>
              </li>
              <li>
                <p>
                  Career growth through hands-on experience in exhibitions, conferences, sales, marketing and industrial media.
                </p>
              </li>
              <li>
                <p>Collaborative work environment that encourages teamwork, creativity and new ideas.</p>
              </li>
            </ul>
          </>
        }
        rightChildren={
          <>
            <ul>
              <li>
                <p>Employee recognition for contributions, achievements and commitment.</p>
              </li>
              <li>
                <p>Professional exposure through interaction with leading companies, industry experts and business professionals.</p>
              </li>
              <li>
                <p>Work-life balance with reasonable flexibility and a supportive workplace.</p>
              </li>
              <li>
                <p>Time off in lieu, where applicable, for eligible work outside regular office hours during exhibitions and events.</p>
              </li>
                         </ul>
          </>
        }
      />
      <TwoColumnsBlock
        id="block-6985bf876ce45"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <h2>
              <strong>
                <span style={{ color: '#f2c418' }}>
                  Career & personal
                  <br /> development
                  <br />{' '}
                </span>
              </strong>
            </h2>
            <p>
              <strong>
                We believe in investing in our people and creating opportunities for continuous learning, professional growth and career advancement.
              </strong>
            </p>
            <ul>
              <li>
                <p>
                Regular performance reviews to discuss progress, recognise achievements and identify areas for improvement.                </p>
              </li>
              <li>
                <p>On-the-job learning through hands-on experience in exhibitions, conferences, sales, marketing and media.</p>
              </li>
              <li>
                <p>
                  Skill development opportunities to strengthen professional knowledge and workplace capabilities.
                </p>
              </li>
              <li>
                <p>Career growth opportunities based on individual performance, skills, initiative and organisational needs.</p>
              </li>
              <li>
                <p>
                  Guidance and mentoring to help employees build confidence, take on new responsibilities and achieve their career goals.
                </p>
              </li>
            </ul>
          </>
        }
        rightChildren={
          <>
            <p>
              <img
                src="/wp-content/uploads/2026/06/Emma_Maxx Business Media .jpg"
                alt=""
                width="620"
                height="620"
                srcSet="/wp-content/uploads/2026/06/Emma_Maxx Business Media .jpg 620w"
                sizes="auto, (max-width: 620px) 100vw, 620px"
                loading="lazy"
                decoding="async"
                className="h-auto max-w-full"
              />
            </p>
          </>
        }
        rightNoMarginBottom
      />
      <FullWidthMediaBlock
        id="block-6a86e38bc4970"
        mediaType="image"
        src="/wp-content/uploads/2026/03/Luke-Snowden-Maxx Business Media .jpg"
        alt="Maxx Business Media  team members"
        width="2048"
        height="745"
        srcSet="/wp-content/uploads/2026/03/Luke-Snowden-Maxx Business Media .jpg 2048w"
        sizes="auto, (max-width: 2048px) 100vw, 2048px"
      />
    </>
  );
}
