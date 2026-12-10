import type { Metadata } from 'next';
import Link from 'next/link';
import HeroBanner from '@/components/blocks/HeroBanner';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';
import FullWidthMediaBlock from '@/components/blocks/FullWidthMediaBlock';
import VacanciesBlock, { type VacancyCard } from '@/components/blocks/VacanciesBlock';
import CompanyHistoryBlock from '@/components/blocks/CompanyHistoryBlock';
import WorkHereBlock from '@/components/blocks/WorkHereBlock';
import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import ContentCardSidebarBlock from '@/components/blocks/ContentCardSidebarBlock';
import { EMPLOYMENT_TYPE_LABELS } from '@/components/careers/CareersView';
import { fetchJobPostings } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Work For Us | Maxx Business Media  - Building Empowered Teams',
  description:
    'We’ve have learned from our team to make Maxx Business Media  a great place to work. Happy employees deliver the best experiences for our clients. Learn more here.',
};

const VACANCY_FILTER_OPTIONS = [
  { value: '', label: 'All employment types' },
  { value: 'FULL_TIME', label: 'Full-time' },
  { value: 'PART_TIME', label: 'Part-time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'FREELANCE', label: 'Freelance' },
  { value: 'INTERNSHIP', label: 'Internship' },
];

export default async function WorkWithUsPage() {
  const jobsRes = await fetchJobPostings({ page: 1, pageSize: 20 });
  const activeJobs = jobsRes.data?.items ?? [];

  const vacancyCards: VacancyCard[] =
    activeJobs.length > 0
      ? activeJobs.map((job) => {
          const typeLabel =
            EMPLOYMENT_TYPE_LABELS[job.employmentType] || job.employmentType;
          const applyHref =
            job.applyUrl ||
            (job.applyEmail
              ? `mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`
              : undefined);

          return {
            employmentType: job.employmentType,
            applyHref,
            applyLabel: applyHref ? 'Apply now' : undefined,
            content: (
              <>
                <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                  <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-3 py-1 font-[Mulish,sans-serif] text-[0.78rem] font-semibold tracking-wider text-white uppercase">
                    {job.department}
                  </span>
                  <span className="inline-flex rounded-full border border-white/25 px-3 py-0.5 text-[0.82rem] text-rapier-whitish">
                    {typeLabel}
                  </span>
                  <span className="text-[0.9rem] text-rapier-whitish">
                    {job.location} • {job.workplaceType}
                  </span>
                  {job.salaryRange && (
                    <span className="text-[0.9rem] font-semibold text-rapier-warm-yellow">
                      • {job.salaryRange}
                    </span>
                  )}
                </div>
                <h3 className="mb-2 text-[1.4rem] font-bold text-white">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="text-white no-underline hover:text-rapier-warm-yellow"
                  >
                    {job.title}
                  </Link>
                </h3>
                <p className="mb-3 text-rapier-whitish">{job.summary}</p>
                <p className="mb-0">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="font-semibold text-rapier-warm-yellow underline"
                  >
                    View role details
                  </Link>
                </p>
              </>
            ),
          };
        })
      : [
          {
            content: jobsRes.backendUnavailable ? (
              <>
                <p>
                  Our live vacancies feed is temporarily unavailable. Please visit our{' '}
                  <Link href="/careers" className="font-semibold text-rapier-warm-yellow underline">
                    Careers page
                  </Link>{' '}
                  or check back shortly.
                </p>
              </>
            ) : (
              <>
                <p>
                  We don’t have any current vacancies, but we’re always interested in hearing from
                  talented people.
                </p>
                <p>
                  Follow us on LinkedIn for future opportunities and updates from the team or provide
                  your details below.
                </p>
              </>
            ),
          },
        ];

  return (
    <main>
      <HeroBanner
        id="block-6980d106d2c83"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/Maxx Business Media -team.jpg',
          alt: 'Maxx Business Media  team members',
          width: '2048',
          height: '745',
          srcSet: '/wp-content/uploads/2026/03/Maxx Business Media -team.jpg 2048w',
          sizes: '100vw',
        }}
        overlayOpacity={0.5}
        wideCol
        heading={{ level: 2, text: 'Working at Maxx Business Media ' }}
        cta={{ label: 'View our current vacancies', href: '#vacancies' }}
      />
      <SingleColumnBlock
        id="block-6980d106d3080"
        backgroundColor="#05010f"
        pb24
      >
        <h4><span style={{ color: '#f2c418' }}>Work for us</span></h4>
        <h1><span style={{ color: '#fff' }}><strong>Join the Maxx Business Media  team</strong></span></h1>
      </SingleColumnBlock>
      <TwoColumnsBlock
        id="block-6980d106d34ab"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <p>At Maxx Business Media , we believe in creating extraordinary experiences through collaboration, creativity and commitment. Joining our team means working alongside passionate professionals who thrive on delivering exceptional events and experiences for world-class brands. We value curiosity, innovation and integrity, empowering every individual to grow, contribute, and make a real impact in an environment that celebrates ideas and rewards initiative.</p>
          </>
        }
        rightChildren={
          <>
            <p>We’re proud to be an{' '}<strong>Employee Ownership Trust</strong>. That means every colleague has a genuine stake in our success and a voice in how we grow – fuelling a culture of doing the right thing, being honest, trusted and agile, and staying focused on delivering measurable results for our clients. When you work with us, you’re not just part of a company; you’re part of a team that shares responsibility, celebrates achievements, and shapes the future together.</p>
          </>
        }
      />
      <FullWidthMediaBlock
        id="block-6a86e38bc42b4"
        innerBorder
        mediaType="image"
        src="/wp-content/uploads/2026/03/Maxx Business Media _Team.jpg"
        alt="Maxx Business Media  team members"
        width="2048"
        height="745"
        srcSet="/wp-content/uploads/2026/03/Maxx Business Media _Team.jpg 2048w"
        sizes="auto, (max-width: 2048px) 100vw, 2048px"
      />
      <VacanciesBlock
        id="vacancies"
        title="Our current vacancies"
        description={
          <>
            <p>Join a team where creativity meets collaboration. At Maxx Business Media , we’re passionate about delivering exceptional experiences and empowering our people to thrive.</p>
            <div className="mt-5">
              <Link
                href="/careers"
                className="inline-block rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-[1rem] font-semibold text-white no-underline transition-opacity hover:opacity-90"
              >
                Explore all careers &amp; search roles
              </Link>
            </div>
          </>
        }
        filterOptions={activeJobs.length > 0 ? VACANCY_FILTER_OPTIONS : []}
        cards={vacancyCards}
      />
      <SingleColumnBlock
        id="block-6980d106d3766"
        backgroundColor="#05010f"
        pb24
      >
        <h2 className="text-center"><strong><span style={{ color: '#ffffff' }}>We’re always on the lookout for future talent</span></strong></h2>
      </SingleColumnBlock>
      <CompanyHistoryBlock
        id="block-6980d106d3b57"
        backgroundColor="#05010f"
        variant="pb3"
        sections={[
          {
            borderClass: 'border-rapier-sepia',
            bgSecondary: true,
            flexWithBtn: true,
            content: (
              <>
                <h4 className="text-left"><span style={{ color: '#f2c418' }}>Future talent</span></h4>
                <p>If there are no roles above that are quite right for you, give us your details by clicking below and we’ll be in touch if we have a position we think you could be perfect for.</p>
                <a href="https://talent.sage.hr/jobs/5046f6a7-b3cf-4d02-a424-7658363e4afa" target="_blank" rel="noopener noreferrer" className="inline-block cursor-pointer rounded-full px-6 py-[0.375rem] lg:px-8 text-center text-[1.1875rem] leading-[1.5] no-underline transition-all duration-150 border border-rapier-warm-yellow bg-transparent text-white hover:bg-rapier-warm-yellow hover:border-transparent min-w-[200px]">Give us your details</a>
              </>
            ),
          },
          {
            borderClass: 'border-rapier-sepia',
            bgSecondary: true,
            flexWithBtn: true,
            content: (
              <>
                <h4><span style={{ color: '#f2c418' }}>Are you a freelancer?</span></h4>
                <p>We’d love to work with you! Add your details to our freelance database and we’ll be in touch when the right opportunity comes along.</p>
                <a href="https://talent.sage.hr/jobs/07822b6e-8d1c-416b-b6d7-a58603cb16ad" target="_blank" rel="noopener noreferrer" className="inline-block cursor-pointer rounded-full px-6 py-[0.375rem] lg:px-8 text-center text-[1.1875rem] leading-[1.5] no-underline transition-all duration-150 border border-rapier-warm-yellow bg-transparent text-white hover:bg-rapier-warm-yellow hover:border-transparent min-w-[200px]">Join Our Freelance Network</a>
              </>
            ),
          },
        ]}
      />
      <WorkHereBlock
        id="block-6984d64ac76f8"
        backgroundColor="#1e1a27"
        heading="What it’s like to work here"
        intro={
          <>
            <p>At Maxx Business Media , we’ve listened to our team to understand what makes this a great place to work – because happy people create the best experiences for our clients. Team feedback tells us it’s our straightforward, fun approach and positive culture that make us a joy to work with. We’re committed to creating an environment where people genuinely enjoy coming to work.</p>
          </>
        }
        bottom={
          <>
            <p>We challenge and support our team to achieve their best, both professionally and personally. Egos don’t belong here, our focus is on collaboration, service excellence and getting the job done. Our people value being trusted and empowered, and everyone is ready to roll up their sleeves when needed.</p>
            <p>Flexibility is key in events and conferences, so we offer the same to our team. If you’re local to our Hertfordshire office, you’ll work on a hybrid basis. For those living further away, we also offer fully remote roles. Either way, there’s no daily London commute, giving you more time for what matters. We also provide flexible start and finish times because we know work is just one of many plates you’re spinning.</p>
          </>
        }
        cards={[
          {
            slideDirection: 'left',
            photoSrc: '/wp-content/uploads/2026/03/Kerry-Maxx Business Media .jpg',
            photoAlt: 'Kerry Oldern Mentern',
            quote: (
              <>
                <p>“I love creating visually inspiring, informative spaces where thoughtful graphics and clear communication elevate the visitor experience and help people navigate with confidence.”</p>
              </>
            ),
            name: 'Kerry Oldham-Mentern',
            role: 'Senior Graphic Designer',
          },
          {
            slideDirection: 'left',
            photoSrc: '/wp-content/uploads/2026/02/Phil_Armstrong-Maxx Business Media .jpg',
            photoAlt: 'Phil Armstrong',
            quote: (
              <>
                <p>“Maxx Business Media  do things in the way I believe things should be done; with honesty, encouragement, integrity, and an open-minded approach.”</p>
              </>
            ),
            name: 'Phil Armstrong',
            role: 'Head of Project Delivery',
          },
          {
            slideDirection: 'right',
            photoSrc: '/wp-content/uploads/2026/02/Natalie-Parker.jpg',
            photoAlt: 'Natalie Parker',
            quote: (
              <>
                <p>“After six years at Maxx Business Media , I’ve grown not just in my career but as a person. Building trusted relationships, overcoming challenges with calm confidence, and creating meaningful moments that truly matter.”</p>
              </>
            ),
            name: 'Natalie Parker',
            role: 'Senior Project Manager',
          },
          {
            slideDirection: 'right',
            photoSrc: '/wp-content/uploads/2026/03/Rajvi-Maxx Business Media .jpg',
            photoAlt: 'Rajvi from Maxx Business Media ',
            quote: (
              <>
                <p>“At Maxx Business Media , I get to push creative boundaries through 3D and spatial design, turning concepts into impactful physical environments.”</p>
              </>
            ),
            name: 'Rajvi Patel',
            role: 'Senior 3D Designer',
          },
        ]}
      />
      <ServiceGridBlock
        id="block-6980d106d3d5b"
        backgroundColor="#05010f"
        heading="Our values and culture"
        intro={
          <>
            <p><span style={{ color: '#e6e6e7' }}>Our people live and breathe our core values every day, shaping the positive, collaborative culture that makes Maxx Business Media  such a great place to work.</span></p>
          </>
        }
        items={[
          {
            content: (
              <>
                <p><img src="/wp-content/uploads/2026/03/DoTheRightThing.png" alt="" width="120" height="120" loading="lazy" decoding="async" className="h-auto max-w-full" /></p>
                <h4><span style={{ color: '#f2c418' }}>Do the right thing</span></h4>
                <p>We do what we say we are going to do and what is expected of us in our roles. We know in our hearts the right thing to do, whatever the situation, and we do it without being asked.</p>
              </>
            ),
          },
          {
            content: (
              <>
                <p><img src="/wp-content/uploads/2026/03/OpenMinded.png" alt="" width="120" height="120" loading="lazy" decoding="async" className="h-auto max-w-full" /></p>
                <h4><span style={{ color: '#f2c418' }}>Open minded</span></h4>
                <p>We welcome each other’s ideas and embrace change.</p>
              </>
            ),
          },
          {
            content: (
              <>
                <p><img src="/wp-content/uploads/2026/03/TeamPlayer.png" alt="" width="120" height="120" loading="lazy" decoding="async" className="h-auto max-w-full" /></p>
                <h4><span style={{ color: '#f2c418' }}>Team player</span></h4>
                <p>We help each other and have each other’s backs. We act as a team and do not leave anyone behind.</p>
                <p>&nbsp;</p>
              </>
            ),
          },
          {
            content: (
              <>
                <p><img src="/wp-content/uploads/2026/03/HumblyConfident.png" alt="" width="120" height="120" loading="lazy" decoding="async" className="h-auto max-w-full" /></p>
                <h4><span style={{ color: '#f2c418' }}>Humbly confident</span></h4>
                <p>We act for the greater good of the company, so everything we say and do is for that purpose and no other. We are no-nonsense, straight talking, no fuss, no ego.</p>
              </>
            ),
          },
          {
            content: (
              <>
                <p><img src="/wp-content/uploads/2026/03/Positive.png" alt="" width="120" height="120" loading="lazy" decoding="async" className="h-auto max-w-full" /></p>
                <h4><span style={{ color: '#f2c418' }}>Positive</span></h4>
                <p>We approach our days with ‘can do’ attitudes and do our utmost to bring our best self to work every day.</p>
              </>
            ),
          },
          {
            content: (
              <>
                <p>&nbsp;</p>
                <h3 className="text-center"><span style={{ color: '#f2c418' }}>Like what you see?</span></h3>
                <p className="text-center">If this sounds like a culture you’d enjoy being part of, explore our current opportunities and see where you might fit.</p>
                <a href="#vacancies" className="inline-block cursor-pointer rounded-full px-6 py-[0.375rem] lg:px-8 text-center text-[1.1875rem] leading-[1.5] no-underline transition-all duration-150 border border-white/20 text-white bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] hover:bg-[linear-gradient(162deg,#ac3c73,#262154)] hover:border-white/30">Current vacancies</a>
              </>
            ),
          },
        ]}
      />
      <TwoColumnsBlock
        id="block-6985bf876cdbd"
        backgroundColor="#262154"
        whiteBorder
        leftChildren={
          <>
            <ul>
              <li><p>Flexible working around core hours, plus working from home</p></li>
              <li><p>Corporate discount scheme for every employee, offering discounts at multiple retailers and leisure companies</p></li>
              <li><p>Competitive private pension, life assurance and childcare voucher schemes for all employees</p></li>
              <li><p>We also offer time off in lieu, following events during non-office hours</p></li>
            </ul>
          </>
        }
        rightChildren={
          <>
            <ul>
              <li><p>Employee-owned, employees empowered to share the future</p></li>
              <li><p>Competitive salaries</p></li>
              <li><p>25 days annual holiday (plus bank holidays)</p></li>
              <li><p>Cycle to work scheme</p></li>
              <li><p>Career and personal development</p></li>
            </ul>
          </>
        }
      />
      <TwoColumnsBlock
        id="block-6985bf876ce45"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <h2><strong><span style={{ color: '#f2c418' }}>Career & personal<br />{' '}development<br />{' '}</span></strong></h2>
            <p><strong>We’re passionate about helping you make the most of your time with us and setting you up for future success. Here’s how we support your growth:</strong></p>
            <ul>
              <li><p>Comprehensive induction and probation review&nbsp;to get you off to a great start</p></li>
              <li><p>Bi-annual development meetings&nbsp;with your line manager to keep you on track</p></li>
              <li><p>Project secondments&nbsp;for hands-on experience, plus structured coaching and mentoring</p></li>
              <li><p>Access to e-learning platforms&nbsp;to build new skills at your own pace</p></li>
              <li><p>Career development reviews&nbsp;to map out your future and provide the support you need to achieve your goals</p></li>
            </ul>
          </>
        }
        rightChildren={
          <>
            <p><img src="/wp-content/uploads/2026/06/Emma_Maxx Business Media .jpg" alt="" width="620" height="620" srcSet="/wp-content/uploads/2026/06/Emma_Maxx Business Media .jpg 620w" sizes="auto, (max-width: 620px) 100vw, 620px" loading="lazy" decoding="async" className="h-auto max-w-full" /></p>
          </>
        }
        rightNoMarginBottom
      />
      <FullWidthMediaBlock
        id="block-6a86e38bc4970"
        mediaType="image"
        src="/wp-content/uploads/2026/03/Luke-Snowden-Maxx Business Media .jpg"
        alt="Maxx Business Media  team members"
        width="2048"
        height="745"
        srcSet="/wp-content/uploads/2026/03/Luke-Snowden-Maxx Business Media .jpg 2048w"
        sizes="auto, (max-width: 2048px) 100vw, 2048px"
      />
      <ContentCardSidebarBlock
        id="block-6985ef999ee56"
        mainContent={
          <>
            <h2><strong><span style={{ color: '#fff' }}>Our promise to our people</span></strong></h2>
            <p>We’re committed to creating an inclusive culture where everyone is valued for who they are. Differences are celebrated and contributions are recognised.</p>
            <p>Our recruitment and assessment processes are based entirely on skills and competencies. By recruiting on merit, we ensure no applicant is discriminated against—directly or indirectly.</p>
            <a href="#vacancies" className="inline-block cursor-pointer rounded-full px-6 py-[0.375rem] lg:px-8 text-center text-[1.1875rem] leading-[1.5] no-underline transition-all duration-150 border border-white text-white hover:bg-white hover:text-black min-w-[200px]">Show vacancies</a>
          </>
        }
        sidebarContent={
          <>
            <h4>Want to know more?</h4>
            <p>View our{' '}<span style={{ color: '#cdcccf' }}><a href="/modern-slavery-statement" target="_blank" rel="noopener">Modern Slavery Statement</a></span>{' '}and{' '}<span style={{ color: '#cdcccf' }}><a href="/corporate-social-responsibility" target="_blank" rel="noopener">Corporate Social Responsibility Policy</a></span>.</p>
            <p>&nbsp;</p>
            <h4>Privacy</h4>
            <p>By submitting your application—whether for a specific role or speculatively—you consent to us processing your personal and sensitive data. We’ll keep your details on file for up to 12 months.</p>
            <p>For full details, please see our{' '}<span style={{ color: '#cdcccf' }}><a href="/wp-content/uploads/2026/02/Maxx Business Media _Recruitment_Policy_May_2018.pdf">Recruitment Privacy Policy</a>.</span></p>
          </>
        }
      />
    </main>
  );
}
