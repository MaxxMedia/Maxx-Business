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
                <p>Flexible working around core hours, plus working from home</p>
              </li>
              <li>
                <p>
                  Corporate discount scheme for every employee, offering discounts at multiple
                  retailers and leisure companies
                </p>
              </li>
              <li>
                <p>
                  Competitive private pension, life assurance and childcare voucher schemes for all
                  employees
                </p>
              </li>
              <li>
                <p>We also offer time off in lieu, following events during non-office hours</p>
              </li>
            </ul>
          </>
        }
        rightChildren={
          <>
            <ul>
              <li>
                <p>Employee-owned, employees empowered to share the future</p>
              </li>
              <li>
                <p>Competitive salaries</p>
              </li>
              <li>
                <p>25 days annual holiday (plus bank holidays)</p>
              </li>
              <li>
                <p>Cycle to work scheme</p>
              </li>
              <li>
                <p>Career and personal development</p>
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
                We’re passionate about helping you make the most of your time with us and setting
                you up for future success. Here’s how we support your growth:
              </strong>
            </p>
            <ul>
              <li>
                <p>
                  Comprehensive induction and probation review&nbsp;to get you off to a great start
                </p>
              </li>
              <li>
                <p>Bi-annual development meetings&nbsp;with your line manager to keep you on track</p>
              </li>
              <li>
                <p>
                  Project secondments&nbsp;for hands-on experience, plus structured coaching and
                  mentoring
                </p>
              </li>
              <li>
                <p>Access to e-learning platforms&nbsp;to build new skills at your own pace</p>
              </li>
              <li>
                <p>
                  Career development reviews&nbsp;to map out your future and provide the support you
                  need to achieve your goals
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
