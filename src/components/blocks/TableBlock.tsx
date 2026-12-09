import type { ReactNode } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface TableBlockProps {
  id?: string;
  backgroundColor?: string;
  content?: RichSlot;
  children?: ReactNode;
}

export default function TableBlock({ id, backgroundColor, content, children }: TableBlockProps) {
  return (
    <section
      id={id}
      className="bg-rapier-secondary py-6"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container">
        <div className="w-full overflow-x-auto">
          {content ? <RichText nodes={content} /> : children}
        </div>
      </div>
    </section>
  );
}
