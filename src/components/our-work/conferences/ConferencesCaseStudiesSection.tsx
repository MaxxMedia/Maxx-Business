import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const CONFERENCE_FILTERS = [{ label: 'Conferences', value: 'conferences' }];

const CONFERENCE_CASE_STUDIES = [
  {
    slug: 'renault-pro-conference',
    title: 'Fitness Fest Conference',
    cardImage: '/images/casestudy/Conference/Casestudy1.jpg',
    cardAlt: 'Renault Pro Conference',
  },
  {
    slug: 'pri-in-person-conference',
    title: 'Diemex Exhibition',
    cardImage: '/images/casestudy/Conference/Casestudy2.jpg',
    cardAlt: 'PRI-in-Person Conference',
  },
  {
    slug: 'renault-group-uk-dealer-conference',
        title: 'Diemex Exhibition',
        cardImage: '/images/casestudy/Conference/Casestudy3.jpg',
    cardAlt: 'Renault Group Dealer Conference',
  },
  {
    slug: 'cisco-world-of-solutions-live-theatres',
    title: 'Diemex Exhibition',
    cardImage: '/images/casestudy/Conference/Casestudy4.jpg',
    cardAlt: 'Cisco Event Theatres',
  },
  {
    slug: 'later-life-lending-summit',
    title: 'Diemex Exhibition',
    cardImage: '/images/casestudy/Conference/Casestudy5.jpg',
    cardAlt: 'Later Life Lending Summit stage',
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
