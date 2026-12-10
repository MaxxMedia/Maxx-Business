import ContentCardSidebarBlock from '@/components/blocks/ContentCardSidebarBlock';

/** Inclusivity promise card paired with policy and recruitment privacy links. */
export default function WorkWithUsPromiseSection() {
  return (
    <ContentCardSidebarBlock
      id="block-6985ef999ee56"
      mainContent={
        <>
          <h2>
            <strong>
              <span style={{ color: '#fff' }}>Our promise to our people</span>
            </strong>
          </h2>
          <p>
            We’re committed to creating an inclusive culture where everyone is valued for who they
            are. Differences are celebrated and contributions are recognised.
          </p>
          <p>
            Our recruitment and assessment processes are based entirely on skills and competencies.
            By recruiting on merit, we ensure no applicant is discriminated against—directly or
            indirectly.
          </p>
          <a
            href="#vacancies"
            className="inline-block cursor-pointer rounded-full px-6 py-[0.375rem] lg:px-8 text-center text-[1.1875rem] leading-[1.5] no-underline transition-all duration-150 border border-white text-white hover:bg-white hover:text-black min-w-[200px]"
          >
            Show vacancies
          </a>
        </>
      }
      sidebarContent={
        <>
          <h4>Want to know more?</h4>
          <p>
            View our{' '}
            <span style={{ color: '#cdcccf' }}>
              <a href="/modern-slavery-statement" target="_blank" rel="noopener">
                Modern Slavery Statement
              </a>
            </span>{' '}
            and{' '}
            <span style={{ color: '#cdcccf' }}>
              <a href="/corporate-social-responsibility" target="_blank" rel="noopener">
                Corporate Social Responsibility Policy
              </a>
            </span>
            .
          </p>
          <p>&nbsp;</p>
          <h4>Privacy</h4>
          <p>
            By submitting your application—whether for a specific role or speculatively—you consent
            to us processing your personal and sensitive data. We’ll keep your details on file for
            up to 12 months.
          </p>
          <p>
            For full details, please see our{' '}
            <span style={{ color: '#cdcccf' }}>
              <a href="/wp-content/uploads/2026/02/Maxx Business Media _Recruitment_Policy_May_2018.pdf">
                Recruitment Privacy Policy
              </a>
              .
            </span>
          </p>
        </>
      }
    />
  );
}
