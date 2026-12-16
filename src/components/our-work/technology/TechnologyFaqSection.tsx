import FaqAccordionBlock, { type FaqItem } from '@/components/blocks/FaqAccordionBlock';

const TECHNOLOGY_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What industrial technologies are showcased at IndiaMetExpo and DIEMEX?',
    answer: (
      <p>
        IndiaMetExpo and DIEMEX feature coordinate measuring machines (CMM), 3D laser scanning,
        optical and vision inspection, calibration instruments, CAD/CAM/CAE software, robotics,
        additive manufacturing, EDM/wire-cut systems and Industry 4.0 shop-floor automation.
      </p>
    ),
  },
  {
    question: 'How do MetrologyUpdate.com and ToolingTrends.com support technology brands?',
    answer: (
      <p>
        MetrologyUpdate.com and ToolingTrends.com provide year-round B2B publishing through
        technical news, product launch announcements, sponsored articles, digital banners and
        targeted email newsletters reaching manufacturing and quality assurance professionals.
      </p>
    ),
  },
  {
    question: 'Can technology providers present live demos or technical seminars at IndiaMetExpo?',
    answer: (
      <p>
        Yes. Exhibitors and sponsors can run live hardware demonstrations on the exhibition floor
        and lead technical sessions inside the IndiaMetExpo Metrology &amp; Quality Seminar Theatre.
      </p>
    ),
  },
  {
    question: 'When and where is the next edition of IndiaMetExpo?',
    answer: (
      <p>
        IndiaMetExpo 2027 is scheduled for May 13–15, 2027 at the Auto Cluster Exhibition Centre in
        Pune, Maharashtra, India—bringing precision metrology, testing and quality engineering
        brands together with industrial buyers.
      </p>
    ),
  },
  {
    question: 'How can companies combine exhibition sponsorship with digital media visibility?',
    answer: (
      <p>
        Maxx Business Media offers integrated packages combining exhibition booths, conference
        sponsorships and digital media campaigns across MetrologyUpdate.com, ToolingTrends.com and
        Maxx Industrial Magazines for continuous pre-show, on-site and post-show reach.
      </p>
    ),
  },
];

/** Frequently asked questions accordion section for `/our-work/technology`. */
export default function TechnologyFaqSection() {
  return <FaqAccordionBlock heading="Frequently Asked Questions" items={TECHNOLOGY_FAQ_ITEMS} />;
}
