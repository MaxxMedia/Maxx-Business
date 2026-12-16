import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const PHARMACEUTICAL_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do DIEMEX and IndiaMetExpo serve medical and pharmaceutical manufacturers?',
    answer: (
      <p>
        DIEMEX showcases precision multi-cavity injection moulds, medical plastics tooling,
        hot-runner technologies and automated assembly systems, while IndiaMetExpo highlights
        optical inspection, machine vision, calibration and quality assurance solutions vital for
        medical and pharma compliance.
      </p>
    ),
  },
  {
    question: 'What inspection and metrology technologies are featured for healthcare manufacturing?',
    answer: (
      <p>
        Exhibitors demonstrate non-contact vision measuring systems, optical CMMs, laser profile
        scanners, surface roughness testers, automated sorting cameras and traceable calibration
        standards used on medical device and pharma packaging production lines.
      </p>
    ),
  },
  {
    question: 'Can medical tooling and automation brands run live technical demos at the shows?',
    answer: (
      <p>
        Yes. Exhibitors can operate live robotic cells, vision inspection stations and precision
        moulding samples directly on the exhibition floor alongside speaking slots in our technical
        seminars.
      </p>
    ),
  },
  {
    question: 'How does Maxx Business Media reach QA and R&D decision-makers in this sector?',
    answer: (
      <p>
        We combine targeted visitor campaigns, industry association outreach and dedicated editorial
        features on MetrologyUpdate.com and ToolingTrends.com to attract quality assurance managers,
        packaging engineers and medtech manufacturing heads.
      </p>
    ),
  },
  {
    question: 'How can our company exhibit or sponsor a precision tooling or inspection zone?',
    answer: (
      <p>
        Reach out via our Contact page to request the upcoming DIEMEX 2027 and IndiaMetExpo 2027
        floor plans, exhibitor packages and integrated B2B media sponsorship options.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/pharmaceutical`. */
export default function PharmaceuticalFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={PHARMACEUTICAL_FAQ_ITEMS} />;
}
