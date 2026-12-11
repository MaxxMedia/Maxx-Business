import WorkHereBlock from '@/components/blocks/WorkHereBlock';
import { WORK_WITH_US_TEAM_CARDS } from '@/data/work-with-us';

/** "What it's like to work here" section featuring team member quotes. */
export default function WorkWithUsCultureSection() {
  return (
    <WorkHereBlock
      id="block-6984d64ac76f8"
      backgroundColor="#1e1a27"
      heading="What it’s like to work here"
      intro={
        <>
          <p>
            At Maxx Business Media , we’ve listened to our team to understand what makes this a
            great place to work – because happy people create the best experiences for our clients.
            Team feedback tells us it’s our straightforward, fun approach and positive culture that
            make us a joy to work with. We’re committed to creating an environment where people
            genuinely enjoy coming to work.
          </p>
        </>
      }
      bottom={
        <>
          <p>
            WWe encourage our team to learn, grow and achieve their best, both professionally and personally. At Maxx Business Media, we believe in teamwork, mutual respect and a collaborative approach. We value initiative, responsibility and a willingness to take on challenges. Every team member plays an important role in delivering successful exhibitions, conferences and media initiatives.
          </p>
          <p>
            We understand that organising exhibitions and events requires flexibility, coordination and commitment. We encourage a supportive work environment where people can contribute ideas, take ownership of their responsibilities and maintain a healthy work-life balance. Our goal is to build a motivated team that grows together while creating meaningful opportunities for the industries we serve.
          </p>
        </>
      }
      cards={WORK_WITH_US_TEAM_CARDS}
    />
  );
}
