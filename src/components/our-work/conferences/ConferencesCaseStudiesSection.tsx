import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const CONFERENCE_FILTERS = [{ label: 'Conferences', value: 'conferences' }];

const CONFERENCE_CASE_STUDIES = [
  {
    slug: 'fitness-fest-conference-wellness-forum',
    title: 'Fitness Fest Conference – Wellness, Strength & Industry Forum',
    cardImage: '/images/casestudy/Conference/Casestudy1.jpg',
    cardAlt: 'Fitness Fest Conference stage and audience',
  },
  {
    slug: 'diemex-technical-conference-precision-tooling',
    title: 'DIEMEX Technical Conference – Precision Tooling & Die Engineering',
    cardImage: '/images/casestudy/Conference/Casestudy2.jpg',
    cardAlt: 'DIEMEX Technical Conference stage and engineering delegates',
  },
  {
    slug: 'diemex-industry-summit-oems-toolmakers-buyer-meet',
    title: 'DIEMEX Industry Summit – OEMs, Toolmakers & Buyer Meet',
    cardImage: '/images/casestudy/Conference/Casestudy3.jpg',
    cardAlt: 'DIEMEX Industry Summit keynote and OEM buyer-supplier forum',
  },
  {
    slug: 'indiametexpo-technical-seminars-metrology-theatre',
    title: 'IndiaMetExpo Technical Seminars – Metrology & Quality Theatre',
    cardImage: '/images/casestudy/Conference/Casestudy4.jpg',
    cardAlt: 'IndiaMetExpo live metrology seminar theatre and speaker stage',
  },
  {
    slug: 'maxx-manufacturing-leadership-summit',
    title: 'Maxx Business Media Manufacturing Leadership Summit',
    cardImage: '/images/casestudy/Conference/Casestudy5.jpg',
    cardAlt: 'Maxx Business Media Manufacturing Leadership Summit stage',
  },
];

/** Filterable conference case studies grid section for `/our-work/conferences`. */
export default function ConferencesCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-69c13664a184d"
      backgroundColor="#05010f"
      description={
        <h2 className="text-center">
          <strong>
            <span style={{ color: '#f2c418' }}>Case studies</span>
          </strong>
        </h2>
      }
      initialCategory="conferences"
      filterSectors={[]}
      filters={CONFERENCE_FILTERS}
      initialItems={CONFERENCE_CASE_STUDIES}
    />
  );
}
