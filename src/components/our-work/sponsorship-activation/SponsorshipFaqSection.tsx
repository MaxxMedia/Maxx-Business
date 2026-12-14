import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const SPONSORSHIP_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What sponsorship opportunities does Maxx Business Media offer?',
    answer: (
      <p>
        Maxx Business Media offers sponsorship opportunities across industrial exhibitions,
        conferences, business summits, awards and industry initiatives. These may include title
        sponsorship, presenting sponsorship, platinum, gold, silver and supporting partner packages.
      </p>
    ),
  },
  {
    question: 'What is a presenting sponsor?',
    answer: (
      <p>
        A presenting sponsor receives prominent brand recognition and association with an event.
        Depending on the package, benefits may include presenting sponsor status, logo visibility
        across key event promotions, branding at the venue and recognition during conference
        sessions and ceremonies.
      </p>
    ),
  },
  {
    question: 'What is the difference between presenting, title and platinum sponsorship?',
    answer: (
      <p>
        These categories represent different levels of event association and brand visibility. The
        benefits depend on the event and sponsorship structure. Presenting or title sponsorship
        generally offers a prominent association with the event, while platinum sponsorship
        provides a high level of visibility and promotional benefits.
      </p>
    ),
  },
  {
    question: 'Can sponsorship packages be customised?',
    answer: (
      <p>
        Yes. We can discuss customised sponsorship packages based on your company’s marketing
        objectives, target audience, preferred promotional opportunities and sponsorship budget.
      </p>
    ),
  },
  {
    question: 'What branding benefits are available to sponsors?',
    answer: (
      <p>
        Depending on the sponsorship package, benefits may include event website branding, digital
        promotions, email campaigns, social media visibility, exhibition signage, stage backdrops,
        delegate materials and sponsor recognition at the venue.
      </p>
    ),
  },
  {
    question: 'Can companies sponsor conference sessions and technical presentations?',
    answer: (
      <p>
        Yes. Opportunities may include keynote sessions, conference tracks, panel discussions,
        technical presentations, knowledge partnerships and delegate engagement, subject to the event
        programme and agreed sponsorship package.
      </p>
    ),
  },
  {
    question: 'How does sponsorship help companies reach their target audience?',
    answer: (
      <p>
        Sponsorship provides opportunities to connect with manufacturers, engineers, industry
        professionals, technology providers, buyers and decision-makers. It helps companies build
        brand awareness, strengthen industry relationships and promote their products and
        solutions.
      </p>
    ),
  },
  {
    question: 'Does Maxx Business Media provide digital and media promotion for sponsors?',
    answer: (
      <p>
        Yes. Depending on the package, sponsor visibility can be extended through event websites,
        email campaigns, social media, ToolingTrends.com, MetrologyUpdate.com and our industrial
        magazine platforms.
      </p>
    ),
  },
  {
    question: 'How can a company become an event sponsor?',
    answer: (
      <p>
        Companies interested in sponsorship can contact Maxx Business Media with their marketing
        objectives and preferred event. Our team will share the available sponsorship
        opportunities, package details, benefits and commercial terms.
      </p>
    ),
  },
  {
    question: 'Can sponsors participate in more than one Maxx Business Media event?',
    answer: (
      <p>
        Yes. Companies can explore sponsorship opportunities across multiple exhibitions and industry
        events. We can discuss suitable combined or customised partnership proposals based on event
        relevance and availability.
      </p>
    ),
  },
  {
    question: 'How can I get the sponsorship proposal and pricing?',
    answer: (
      <p>
        Please contact Maxx Business Media with your company details and sponsorship interests. Our
        team will share the relevant event profile, audience information, sponsorship benefits and
        available packages.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/sponsorship-activation`. */
export default function SponsorshipFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={SPONSORSHIP_FAQ_ITEMS} />;
}
