import type { PolicyPageData } from '@/components/templates/PolicyPageTemplate';
import {
  bold,
  exhibitionHeroBanner,
  heading,
  list,
  p,
  policySection,
  spanColor,
  strong,
} from './shared';

export const SUSTAINABILITY_POLICY_DATA: PolicyPageData = {
  hero: exhibitionHeroBanner('Sustainability Policy', 2),
  sections: [
    policySection('block-6977a2aa836ab', [
      heading(1, spanColor('#ffffff', strong('Practical Sustainability Across Exhibitions & Media'))),
      p(
        spanColor(
          '#e6e6e7',
          strong(
            'Maxx Business Media Pvt. Ltd.’s sustainability policy guides our team, exhibitors, contractors, and venue partners toward practical environmental responsibility across our exhibitions, conferences, and B2B publishing operations.'
          )
        )
      ),
      p('Our sustainability approach focuses on five practical priorities:'),
      list([
        ['Reusable modular exhibition infrastructure and reduced single-use stand waste'],
        ['Digital-first exhibitor directories, badges, and B2B publications to curb unnecessary print waste'],
        ['Responsible sourcing and local vendor partnerships around host cities'],
        ['Coordinated venue energy, lighting, and waste-segregation practices'],
        ['Transparent post-event review and continuous operational improvement'],
      ]),
      heading(2, spanColor('#ffffff', 'Our Key Objectives')),
      heading(3, spanColor('#ffffff', bold('Modular Design & Circular Reuse'))),
      p(
        'Trade exhibitions can generate significant material waste if booths and signage are built for one-time use. Across DIEMEX, IndiaMetExpo, and Fitness Fest, we encourage shell-scheme modularity, reusable aluminium framing, durable fabric graphics, and hired furniture so components return into circulation across multiple editions.'
      ),
      heading(3, spanColor('#ffffff', bold('Digital Media & Reduced Print Footprint'))),
      p(
        'Through ToolingTrends.com, MetrologyUpdate.com, digital editions of Maxx Industrial Magazines, QR-based visitor registration, and online exhibitor catalogues, we help attendees access product information digitally while keeping essential print runs targeted and responsibly produced.'
      ),
      heading(3, spanColor('#ffffff', bold('Responsible Venue & Supplier Partnerships'))),
      p(
        'We collaborate with exhibition venues such as Auto Cluster Exhibition Centre in Pune and regional contractors in Bengaluru and Chennai to prioritise local fabrication, consolidate freight movements where feasible, and support proper sorting and recycling of cardboard, metal, and packaging materials after show dismantling.'
      ),
      heading(3, spanColor('#ffffff', bold('Team & Stakeholder Engagement'))),
      p(
        'We share practical sustainability guidelines in exhibitor manuals and contractor briefings, encouraging every partner on the show floor to adopt cleaner materials, LED lighting, and thoughtful waste reduction.'
      ),
    ]),
  ],
};
