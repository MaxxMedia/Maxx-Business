import HeroBanner from '@/components/blocks/HeroBanner';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import TableBlock, { type TableBlockProps } from '@/components/blocks/TableBlock';
import type { HeroBannerProps, SingleColumnBlockProps } from '@/lib/block-types';

export type PolicySection =
  | ({ kind: 'single-column' } & SingleColumnBlockProps)
  | ({ kind: 'table' } & TableBlockProps);

export interface PolicyPageData {
  hero: HeroBannerProps;
  sections: PolicySection[];
}

export default function PolicyPageTemplate({ data }: { data: PolicyPageData }) {
  return (
    <main>
      <HeroBanner {...data.hero} />
      {data.sections.map((section, idx) => {
        switch (section.kind) {
          case 'single-column': {
            const { kind: _, ...props } = section;
            return <SingleColumnBlock key={idx} {...props} />;
          }
          case 'table': {
            const { kind: _, ...props } = section;
            return <TableBlock key={idx} {...props} />;
          }
        }
      })}
    </main>
  );
}
