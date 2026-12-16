import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const EXHIBITION_FILTERS = [{ label: 'Exhibitions', value: 'exhibitions' }];

const EXHIBITION_CASE_STUDIES = [
  {
    slug: 'bae-systems-at-dsei',
    title: 'BAE Systems at DSEI',
    cardImage: '/images/casestudy/Exhibition/Casestudy1.jpg',
    cardAlt: '',
  },
  {
    slug: 'bae-systems-farnborough',
    title: 'BAE Systems Farnborough',
    cardImage: '/images/casestudy/Exhibition/Casestudy2.jpg',
    cardAlt: '',
  },
  {
    slug: 'alk-at-eaaci-2026',
    title: 'ALK at EAACI',
    cardImage: '/images/casestudy/Exhibition/Casestudy3.jpg',
    cardAlt: 'ALK Eaaci Rapier Group',
  },
  {
    slug: 'renault-at-commercial-vehicle-show',
    title: 'Renault at Commercial Vehicle Show',
    cardImage: '/images/casestudy/Exhibition/Casestudy4.jpg',
    cardAlt: 'A van at the CV show in Birmigham',
  },
  {
    slug: 'wise',
    title: 'Wise',
    cardImage: '/images/casestudy/Exhibition/Casestudy5.jpg',
    cardAlt: 'Wise exhibition stand st Sibos Miami',
  },
  {
    slug: 'diemex-flagship-pavilion',
    title: 'DIEMEX Flagship Industrial Pavilion & Live Zone',
    cardImage: '/images/casestudy/Exhibition/Casestudy6.jpg',
    cardAlt: 'DIEMEX Flagship Industrial Pavilion',
  },
  {
    slug: 'societe-generale',
    title: 'Société Générale',
    cardImage: '/images/casestudy/Exhibition/Casestudy7.jpg',
    cardAlt: 'Société Générale exhibition stand',
  },
  {
    slug: 'jabra-at-integrated-systems-europe-ise',
    title: 'Jabra at Integrated Systems Europe (ISE)',
    cardImage: '/images/casestudy/Exhibition/Casestudy8.jpg',
    cardAlt: 'Jabra exhibition stand',
  },
  {
    slug: 'banco-keve-bci',
    title: 'Banco KEVE & BCI',
    cardImage: '/images/casestudy/Exhibition/Casestudy9.jpg',
    cardAlt: 'BCI exhibition stand',
  },
  {
    slug: 'alk-at-eaaci-2025',
    title: 'ALK at EAACI',
    cardImage: '/images/casestudy/Exhibition/Casestudy10.jpg',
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
