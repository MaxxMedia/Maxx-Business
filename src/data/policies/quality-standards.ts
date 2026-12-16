import type { PolicyPageData } from '@/components/templates/PolicyPageTemplate';
import {
  exhibitionHeroBanner,
  heading,
  link,
  list,
  p,
  policySection,
  spanColor,
  strong,
} from './shared';

export const QUALITY_STANDARDS_DATA: PolicyPageData = {
  hero: exhibitionHeroBanner('Quality Standards', 2),
  sections: [
    policySection('block-6977a2aa836ab', [
      heading(1, spanColor('#ffffff', strong('Delivering Reliable Exhibition, Conference & Media Quality'))),
      p(
        'Maxx Business Media Pvt. Ltd. is committed to maintaining high operational, editorial, and service standards across every exhibition, conference, live activation, and B2B publication we deliver.'
      ),
      p(
        'From DIEMEX and IndiaMetExpo to Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com, our workflows combine clear accountability, senior oversight, and structured pre-event and on-site checklists so exhibitors, sponsors, speakers, and visitors experience consistent reliability.'
      ),
      heading(2, spanColor('#ffffff', 'Our Core Quality Assurance Pillars')),
      list([
        [
          'Exhibitor & Sponsor Delivery – Clear floor-plan allocation, timely technical manuals, transparent deliverables, and dedicated on-site exhibitor support.',
        ],
        [
          'Conference & Technical Content – Rigorous agenda curation, speaker coordination, AV readiness, and verified editorial accuracy across our B2B portals and magazines.',
        ],
        [
          'Venue & Build-Up Safety – Structured contractor briefing, electrical and structural compliance checks with exhibition venues, and coordinated move-in/move-out management.',
        ],
        [
          'Data Protection & Privacy – Responsible handling of exhibitor, delegate, and subscriber records aligned with applicable Indian data protection laws and our Privacy Policy.',
        ],
        [
          'Post-Event Review & Continuous Improvement – Structured exhibitor feedback, attendance verification, and campaign performance reporting to continuously elevate each edition.',
        ],
      ]),
      p(
        'Take a look at ',
        spanColor('#ffffff', link('/our-work', ['our recent exhibitions and industry projects'])),
        '.'
      ),
    ]),
  ],
};
