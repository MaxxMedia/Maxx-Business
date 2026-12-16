import type { PolicyPageData } from '@/components/templates/PolicyPageTemplate';
import { br, eventHeroBanner, heading, list, p, policySection, spanColor } from './shared';

export const CORPORATE_SOCIAL_RESPONSIBILITY_DATA: PolicyPageData = {
  hero: eventHeroBanner('Corporate Social Responsibility', 1),
  sections: [
    policySection('block-698a1a2c90455', [
      p(
        'At Maxx Business Media Pvt. Ltd., we recognise the importance of operating in a manner that supports our people, our industry partners, and the communities around us. Building lasting B2B exhibitions, technical conferences, and media platforms requires a consistent commitment to ethical governance, workplace wellbeing, and environmental stewardship across six core pillars:'
      ),
      list(
        [
          ['Our employees'],
          ['Our exhibitors, sponsors, and clients'],
          ['Our suppliers and venue partners'],
          ['Workplace and event health & safety'],
          ['Environmental responsibility'],
          ['Community engagement and skill development'],
        ],
        true
      ),
      heading(3, spanColor('#fff', br(), '1. Our Employees')),
      p('Our workplace culture is guided by five core values:'),
      list([
        ['Do the right thing'],
        ['Open minded'],
        ['Team player'],
        ['Humbly confident'],
        ['Positive'],
      ]),
      p(
        'We prioritise open, straightforward communication across teams in Bengaluru and our exhibition cities so every team member understands their role and how their work contributes to successful events and publications.'
      ),
      p(
        'We invest in hands-on learning, regular performance feedback, and recognition based on contribution, initiative, and results, while fostering an inclusive, respectful workplace free from discrimination.'
      ),
      heading(3, spanColor('#fff', '2. Our Exhibitors, Sponsors & Clients')),
      p(
        'We are dedicated to delivering transparent, dependable service across DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, MetrologyUpdate.com, and Maxx Industrial Magazines. We aim to create genuine commercial value through clear deliverables, fair pricing, and responsive account support.'
      ),
      heading(3, spanColor('#fff', '3. Our Suppliers & Venue Partners')),
      p(
        'We partner with exhibition contractors, venue operators, printers, AV specialists, and logistics providers who share our commitment to quality, fair labour practices, and timely execution. We communicate our operational expectations clearly and honour fair, timely payment terms.'
      ),
      heading(3, spanColor('#fff', '4. Workplace & Event Health & Safety')),
      p(
        'We take active responsibility for maintaining safe, well-managed environments during exhibition build-up, live show days, dismantling, and day-to-day office operations. We work closely with exhibition centres and appointed contractors to uphold venue safety protocols, fire safety, and crowd-management practices.'
      ),
      heading(3, spanColor('#fff', '5. Environmental Responsibility')),
      p(
        'We continually seek practical ways to reduce the environmental footprint of our exhibitions and publishing activities—by encouraging modular and reusable stand structures, shifting exhibitor directories and B2B magazines toward digital-first formats where appropriate, minimising single-use display waste, and coordinating responsible waste handling with venue partners.'
      ),
      heading(3, spanColor('#fff', '6. Community Engagement & Industry Talent')),
      p(
        'We support local communities and industry knowledge-sharing across Bengaluru, Pune, and other manufacturing hubs by offering internships, mentoring emerging talent in event operations, sales, and B2B media, and collaborating with industry associations and technical institutes.'
      ),
    ]),
  ],
};
