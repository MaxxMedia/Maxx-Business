import type { ReactNode } from 'react';
import RichText, { renderButtonLink } from '@/components/RichText';
import type { ButtonLinkItem, RichNode } from '@/lib/block-types';

export interface ButtonBlockProps {
  id?: string;
  backgroundColor?: string;
  paddingTop?: string;
  paddingBottom?: string;
  buttons?: (RichNode | ButtonLinkItem)[];
  children?: ReactNode;
}

export default function ButtonBlock({
  id,
  backgroundColor,
  paddingTop,
  paddingBottom,
  buttons,
  children,
}: ButtonBlockProps) {
  return (
    <section
      id={id}
      className="py-8"
      style={{
        ...(backgroundColor ? { backgroundColor } : {}),
        ...(paddingTop ? { paddingTop } : {}),
        ...(paddingBottom ? { paddingBottom } : {}),
      }}
    >
      <div className="site-container">
        <div className="flex flex-wrap justify-center gap-6">
          {children}
          {buttons?.map((btn, idx) =>
            'type' in btn ? (
              <RichText key={idx} nodes={[btn]} />
            ) : (
              renderButtonLink(btn, idx)
            )
          )}
        </div>
      </div>
    </section>
  );
}
