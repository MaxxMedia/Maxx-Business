import type { PolicyPageData } from '@/components/templates/PolicyPageTemplate';
import { eventHeroBanner, heading, list, p, policySection, spanColor } from './shared';

export const MODERN_SLAVERY_STATEMENT_DATA: PolicyPageData = {
  hero: eventHeroBanner('Ethical Labour & Modern Slavery Statement', 1),
  sections: [
    policySection('block-698a1acba06c0', [
      heading(2, spanColor('#ffffff', 'Our Ethical Labour & Anti-Slavery Commitment')),
      p(
        'Maxx Business Media Pvt. Ltd. is committed to upholding fair, safe, and ethical labour practices across our operations and supply chain. Forced labour, bonded labour, human trafficking, and exploitative child labour have no place in our business or among the contractors, venue partners, and suppliers we work with.'
      ),
      p('We strictly prohibit all forms of modern slavery and labour exploitation, including:'),
      list([
        ['Slavery or servitude – any form of ownership, coercion, or restriction of personal freedom.'],
        [
          'Forced, bonded, or compulsory labour – work or service extracted under threat, debt bondage, or penalty.',
        ],
        [
          'Human trafficking – recruiting, transporting, or harbouring individuals for exploitation.',
        ],
        [
          'Child labour – employing anyone below the statutory minimum working age or in work hazardous to health, safety, or education.',
        ],
      ]),
      p(
        'All employees, managers, and contractors are expected to remain vigilant against unethical labour practices across exhibition build-up, logistics, hospitality, printing, and office operations.'
      ),
      p(
        'The Company Leadership at Maxx Business Media Pvt. Ltd. oversees compliance with applicable Indian labour laws and ethical sourcing standards.'
      ),
      p(
        'We verify identity and age documentation prior to onboarding employees and maintain accurate employment records in accordance with statutory requirements. Internships and training placements are structured transparently with clear mentorship and safe working conditions.'
      ),
      p(
        'During induction, team members are briefed on workplace ethics, safety standards, and reporting channels. Any suspected concern involving employees, contractors, or suppliers must be reported promptly to Human Resources or senior management at pad@maxxmedia.in so that appropriate investigation and corrective action can be taken.'
      ),
      p(
        'Maxx Business Media Pvt. Ltd. maintains zero tolerance for forced or exploitative labour. Verified breaches by personnel or suppliers will result in disciplinary measures, contract termination, or escalation to relevant authorities where required.'
      ),
    ]),
  ],
};
