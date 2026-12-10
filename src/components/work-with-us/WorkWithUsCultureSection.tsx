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
            We challenge and support our team to achieve their best, both professionally and
            personally. Egos don’t belong here, our focus is on collaboration, service excellence
            and getting the job done. Our people value being trusted and empowered, and everyone is
            ready to roll up their sleeves when needed.
          </p>
          <p>
            Flexibility is key in events and conferences, so we offer the same to our team. If
            you’re local to our Hertfordshire office, you’ll work on a hybrid basis. For those
            living further away, we also offer fully remote roles. Either way, there’s no daily
            London commute, giving you more time for what matters. We also provide flexible start
            and finish times because we know work is just one of many plates you’re spinning.
          </p>
        </>
      }
      cards={WORK_WITH_US_TEAM_CARDS}
    />
  );
}
