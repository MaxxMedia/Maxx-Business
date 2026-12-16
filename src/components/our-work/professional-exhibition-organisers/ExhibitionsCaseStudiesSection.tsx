import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const EXHIBITION_FILTERS = [{ label: 'Exhibitions', value: 'exhibitions' }];

const EXHIBITION_CASE_STUDIES = [
  {
    slug: 'bae-systems-at-dsei',
    title: 'DIEMEX – International Die & Mould Exhibition',
    cardImage: '/images/casestudy/Exhibition/Casestudy1.jpg',
    cardAlt: 'DIEMEX International Die and Mould Exhibition stage presentation',
  },
  {
    slug: 'bae-systems-farnborough',
    title: 'DIEMEX Precision Die & Automotive Tooling Showcase',
    cardImage: '/images/casestudy/Exhibition/Casestudy2.jpg',
    cardAlt: 'Engineers inspecting precision automotive dies at DIEMEX',
  },
  {
    slug: 'alk-at-eaaci-2026',
    title: 'DIEMEX Automotive Stamping & Transfer Tooling Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy3.jpg',
    cardAlt: 'DIEMEX automotive body stamping and transfer tooling exhibit',
  },
  {
    slug: 'renault-at-commercial-vehicle-show',
    title: 'IndiaMetExpo – Precision Metrology & Measurement Expo',
    cardImage: '/images/casestudy/Exhibition/Casestudy4.jpg',
    cardAlt: 'IndiaMetExpo exhibition hall overhead branding and visitor floor',
  },
  {
    slug: 'wise',
    title: 'DIEMEX Custom Mould & Precision Engineering Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy5.jpg',
    cardAlt: 'DIEMEX pavilion showcasing precision dies and industrial moulds',
  },
  {
    slug: 'diemex-flagship-pavilion',
    title: 'IndiaMetExpo & DIEMEX Flagship Industrial Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy6.jpg',
    cardAlt: 'IndiaMetExpo and DIEMEX flagship industrial exhibition floor',
  },
  {
    slug: 'societe-generale',
    title: 'IndiaMetExpo Quality Inspection & CMM Zone',
    cardImage: '/images/casestudy/Exhibition/Casestudy7.jpg',
    cardAlt: 'IndiaMetExpo coordinate measuring machine inspection zone',
  },
  {
    slug: 'jabra-at-integrated-systems-europe-ise',
    title: 'IndiaMetExpo Precision Gauging & Metrology Showcase',
    cardImage: '/images/casestudy/Exhibition/Casestudy8.jpg',
    cardAlt: 'IndiaMetExpo precision probing and quality inspection demonstration',
  },
  {
    slug: 'banco-keve-bci',
    title: 'DIEMEX Smart Manufacturing & Automation Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy9.jpg',
    cardAlt: 'DIEMEX smart manufacturing and robotics automation showcase',
  },
  {
    slug: 'alk-at-eaaci-2025',
    title: 'DIEMEX CNC Machining & Precision Tooling Zone',
    cardImage: '/images/casestudy/Exhibition/Casestudy10.jpg',
    cardAlt: 'DIEMEX CNC machining and precision tooling exhibit',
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
