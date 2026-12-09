import Link from 'next/link';

export interface CaseStudyMetaBlockProps {
  id?: string;
  items: { label: string; links: { href: string; text: string }[] }[];
}

export default function CaseStudyMetaBlock({ id, items }: CaseStudyMetaBlockProps) {
  return (
    <section id={id} className="site-container py-14 lg:pt-0">
      <div className="mb-4 h-1 w-1/4 rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)]" />
      <div id="case-study-meta" className="flex flex-col gap-4">
        {items.map((grp, idx) => (
          <div key={idx}>
            <p className="mb-0 uppercase">
              <small>{grp.label}</small>
            </p>
            <div className="flex flex-wrap gap-3">
              {grp.links.map((a, aIdx) => (
                <Link
                  key={aIdx}
                  href={a.href}
                  className="font-bold text-white no-underline transition-colors duration-150 hover:text-[#ccc]"
                >
                  {a.text}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
