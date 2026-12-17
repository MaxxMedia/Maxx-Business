import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const EXHIBITION_FILTERS = [{ label: 'Exhibitions', value: 'exhibitions' }];

const EXHIBITION_CASE_STUDIES = [
  {
    slug: 'diemex-international-die-mould-exhibition',
    title: 'DIEMEX – International Die & Mould Exhibition',
    cardImage: '/images/casestudy/Exhibition/Casestudy1.jpg',
    cardAlt: 'DIEMEX International Die and Mould Exhibition stage presentation',
  },
  {
    slug: 'indiametexpo-precision-metrology-measurement-expo',
    title: 'IndiaMetExpo – Precision Metrology & Measurement Expo',
    cardImage: '/images/casestudy/Exhibition/Casestudy2.jpg',
    cardAlt: 'IndiaMetExpo precision metrology, coordinate measurement and calibration showcase',
  },
  {
    slug: 'diemex-smart-manufacturing-automation-showcase',
    title: 'DIEMEX Smart Manufacturing & Automation Showcase',
    cardImage: '/images/casestudy/Exhibition/Casestudy3.jpg',
    cardAlt: 'DIEMEX Smart Manufacturing and CNC Automation Showcase',
  },
  {
    slug: 'diemex-automotive-tooling-casting-pavilion',
    title: 'INDIAMET Automotive Tooling & Casting Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy4.jpg',
    cardAlt: 'DIEMEX automotive die-casting, stamping and EV component tooling pavilion',
  },
  {
    slug: 'diemex-custom-mould-engineering-pavilion',
    title: 'DIEMEX Custom Mould & Precision Engineering Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy5.jpg',
    cardAlt: 'DIEMEX pavilion showcasing precision dies and custom industrial moulds',
  },
  {
    slug: 'diemex-flagship-pavilion',
    title: 'DIEMEX Flagship Industrial Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy6.jpg',
    cardAlt: 'IndiaMetExpo and DIEMEX flagship industrial exhibition floor',
  },
  {
    slug: 'indiametexpo-quality-inspection-cmm-zone',
    title: 'IndiaMetExpo Quality Inspection & CMM Zone',
    cardImage: '/images/casestudy/Exhibition/Casestudy7.jpg',
    cardAlt: 'IndiaMetExpo coordinate measuring machine inspection zone',
  },
  {
    slug: 'toolingtrends-metrologyupdate-smart-tech-showcase',
    title: 'ToolingTrends & MetrologyUpdate Smart Tech Showcase',
    cardImage: '/images/casestudy/Exhibition/Casestudy8.jpg',
    cardAlt: 'ToolingTrends and MetrologyUpdate smart technology showcase at DIEMEX and IndiaMetExpo',
  },
  {
    slug: 'diemex-global-machinery-trade-partnerships-pavilion',
    title: 'DIEMEX Global Machinery & Trade Partnerships Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy9.jpg',
    cardAlt: 'DIEMEX global machinery and international trade partnerships pavilion',
  },
  {
    slug: 'indiametexpo-optical-inspection-testing-showcase',
    title: 'IndiaMetExpo Optical Inspection & Testing Showcase',
    cardImage: '/images/casestudy/Exhibition/Casestudy10.jpg',
    cardAlt: 'IndiaMetExpo non-contact optical inspection and testing showcase',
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
