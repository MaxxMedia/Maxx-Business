import type { ReactNode } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface DisplayTextProps {
  id?: string;
  backgroundColor?: string;
  content?: RichSlot;
  children?: ReactNode;
}

export default function DisplayText({ id, backgroundColor, content, children }: DisplayTextProps) {
  return (
    <section
      id={id}
      className="py-12 md:py-20"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container">
        <div className="flex justify-center">
          <div className="w-full text-center lg:w-5/6">
            <div className="text-[1.484375rem] font-medium">
              {content ? <RichText nodes={content} /> : children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
