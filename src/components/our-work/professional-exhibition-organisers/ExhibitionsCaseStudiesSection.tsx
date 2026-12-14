import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const EXHIBITION_FILTERS = [{ label: 'Exhibitions', value: 'exhibitions' }];

const EXHIBITION_CASE_STUDIES = [
  {
    slug: 'bae-systems-at-dsei',
    title: 'BAE Systems at DSEI',
    cardImage: '/wp-content/uploads/2026/08/BAE-Systems-6-1024x676.jpg',
    cardAlt: '',
  },
  {
    slug: 'bae-systems-farnborough',
    title: 'BAE Systems Farnborough',
    cardImage: '/wp-content/uploads/2026/08/BAE-Systems-1-1024x676.jpg',
    cardAlt: '',
  },
  {
    slug: 'alk-at-eaaci-2026',
    title: 'ALK at EAACI',
    cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Rapiergroup-6-1024x676.jpg',
    cardAlt: 'ALK Eaaci Rapier Group',
  },
  {
    slug: 'renault-at-commercial-vehicle-show',
    title: 'Renault at Commercial Vehicle Show',
    cardImage: '/wp-content/uploads/2026/05/Renault-CV-Show-1-1024x676.jpg',
    cardAlt: 'A van at the CV show in Birmigham',
  },
  {
    slug: 'wise',
    title: 'Wise',
    cardImage: '/wp-content/uploads/2026/11/Wise5-1024x676.jpg',
    cardAlt: 'Wise exhibition stand st Sibos Miami',
  },
  {
    slug: 'swift-stand-at-sibos',
    title: 'Swift Stand at Sibos',
    cardImage: '/wp-content/uploads/2026/03/SS03-1024x789.jpg',
    cardAlt: 'Swift stand at Sibos',
  },
  {
    slug: 'societe-generale',
    title: 'Société Générale',
    cardImage: '/wp-content/uploads/2025/10/Societe-Generale-3-1024x789.jpg',
    cardAlt: 'Société Générale exhibition stand',
  },
  {
    slug: 'jabra-at-integrated-systems-europe-ise',
    title: 'Jabra at Integrated Systems Europe (ISE)',
    cardImage: '/wp-content/uploads/2026/04/Jabra-3-1024x789.jpg',
    cardAlt: 'Jabra exhibition stand',
  },
  {
    slug: 'banco-keve-bci',
    title: 'Banco KEVE & BCI',
    cardImage: '/wp-content/uploads/2026/Networking/Sponsorship Development.webp',
    cardAlt: 'BCI exhibition stand',
  },
  {
    slug: 'alk-at-eaaci-2025',
    title: 'ALK at EAACI',
    cardImage: '/wp-content/uploads/2026/Networking/concept development.webp',
    cardAlt: 'ALK exhibition stand',
  },
];

/** Filterable exhibition case studies grid section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-69c5278b79a46"
      backgroundColor="#05010f"
      initialCategory="exhibitions"
      filterSectors={[]}
      filters={EXHIBITION_FILTERS}
      initialItems={EXHIBITION_CASE_STUDIES}
    />
  );
}
