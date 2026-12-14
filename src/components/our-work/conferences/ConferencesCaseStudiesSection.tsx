import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const CONFERENCE_FILTERS = [{ label: 'Conferences', value: 'conferences' }];

const CONFERENCE_CASE_STUDIES = [
  {
    slug: 'renault-pro-conference',
    title: 'Renault Pro+ Conference',
    cardImage: '/wp-content/uploads/2026/06/Renault-Pro-Conference1-1024x676.jpg',
    cardAlt: 'Renault Pro Conference',
  },
  {
    slug: 'pri-in-person-conference',
    title: 'PRI in Person – Conference',
    cardImage: '/wp-content/uploads/2026/conference/concept development.webp',
    cardAlt: 'PRI-in-Person Conference',
  },
  {
    slug: 'renault-group-uk-dealer-conference',
    title: 'Renault Group Dealer Conference',
    cardImage: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-6-1024x789.jpg',
    cardAlt: 'Renault Group Dealer Conference',
  },
  {
    slug: 'cisco-world-of-solutions-live-theatres',
    title: 'Cisco World of Solutions – Live Theatres',
    cardImage: '/wp-content/uploads/2026/03/Cisco-Theatres-6-1024x789.jpg',
    cardAlt: 'Cisco Event Theatres',
  },
  {
    slug: 'later-life-lending-summit',
    title: 'Later Life Lending Summit',
    cardImage: '/wp-content/uploads/2026/03/LLLS-Sheffield-1024x789.jpg',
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
