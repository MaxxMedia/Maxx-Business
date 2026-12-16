import type { PolicyPageData, PolicySection } from '@/components/templates/PolicyPageTemplate';
import type { InlineNode } from '@/lib/block-types';
import { eventHeroBanner, heading, link, list, p, policySection, spanColor } from './shared';

interface CookieTableRow {
  name: string;
  provider: InlineNode[];
  purpose: string;
  duration: string;
  type: string;
}

interface CookieCategoryTable {
  id: string;
  title: string;
  description: string;
  cookies: CookieTableRow[];
}

const COOKIE_TABLE_COLUMNS = [
  'Name',
  'Provider',
  'Purpose',
  'Maximum Storage Duration',
  'Type',
];

function cookieTableSection(category: CookieCategoryTable): PolicySection {
  return {
    kind: 'table',
    id: category.id,
    content: [
      {
        type: 'table',
        headers: [
          {
            cells: [
              {
                colSpan: 5,
                isTitleCell: true,
                text: [p(category.title), p(category.description)],
              },
            ],
          },
          {
            cells: COOKIE_TABLE_COLUMNS.map((column) => ({
              text: [p(column)],
            })),
          },
        ],
        rows: category.cookies.map((cookie) => ({
          cells: [
            { text: [p(cookie.name)] },
            { text: [p(...cookie.provider)] },
            { text: [p(cookie.purpose)] },
            { text: [p(cookie.duration)] },
            { text: [p(cookie.type)] },
          ],
        })),
      },
    ],
  };
}

const COOKIE_CATEGORIES: CookieCategoryTable[] = [
  {
    id: 'block-69945a2b76eca',
    title: 'Necessary',
    description:
      'Necessary cookies and browser storage help make www.maxxmedia.in usable by enabling core navigation, form submissions, and security protections.',
    cookies: [
      {
        name: 'maxx_session',
        provider: ['www.maxxmedia.in'],
        purpose:
          'Maintains essential session state and security continuity while navigating pages and submitting enquiries or job applications.',
        duration: 'Session',
        type: 'HTTP Cookie',
      },
      {
        name: 'maxx_csrf_token',
        provider: ['www.maxxmedia.in'],
        purpose:
          'Helps protect contact, newsletter, and career application forms against automated abuse and cross-site request forgery.',
        duration: 'Session',
        type: 'HTTP Cookie',
      },
    ],
  },
  {
    id: 'block-69945a2b76ff0',
    title: 'Preferences',
    description:
      'Preference cookies remember interface selections and settings so the website behaves consistently across visits.',
    cookies: [
      {
        name: 'maxx_cookie_preferences',
        provider: ['www.maxxmedia.in'],
        purpose:
          'Stores your cookie notice acknowledgement and preference choices for www.maxxmedia.in.',
        duration: '1 year',
        type: 'HTML Local Storage',
      },
    ],
  },
  {
    id: 'block-69945b1fc5685',
    title: 'Analytics & Performance',
    description:
      'Aggregated, non-intrusive performance metrics help us understand which exhibition, conference, and media pages visitors find most useful.',
    cookies: [
      {
        name: 'maxx_analytics_opt',
        provider: ['www.maxxmedia.in'],
        purpose:
          'Records whether anonymised website usage measurement is enabled to help improve page performance and navigation.',
        duration: '180 days',
        type: 'HTTP Cookie',
      },
    ],
  },
];

export const COOKIE_POLICY_DATA: PolicyPageData = {
  hero: eventHeroBanner('Cookie Policy', 1),
  sections: [
    policySection('block-698a1a2c90455', [
      heading(2, spanColor('#ffffff', 'Information about cookies')),
      p(
        'Maxx Business Media Pvt. Ltd. operates www.maxxmedia.in using a minimal set of non-intrusive cookies and browser storage mechanisms.'
      ),
      p(
        'Cookies are small text files placed on your device by websites you visit. They help websites function reliably, remember interface preferences, protect forms from misuse, and provide aggregated insights into site performance.'
      ),
      heading(2, spanColor('#ffffff', 'What types of cookies does www.maxxmedia.in use?')),
      p('We use essential and preference-related storage to:'),
      list([
        ['Enable core website navigation, enquiry submissions, and career application workflows'],
        ['Remember your browsing and cookie preference choices on www.maxxmedia.in'],
        [
          'Measure aggregated website performance so we can continually improve our exhibition, conference, and media pages.',
        ],
      ]),
      p(
        'None of your sensitive personal details are stored in these cookies. Where third-party links (such as LinkedIn, Instagram, or Google Maps) are opened from our site, those external platforms apply their own cookie and privacy policies.'
      ),
      p(
        'For details on how Maxx Business Media Pvt. Ltd. processes personal information, please read our ',
        spanColor('#ffffff', link('/privacy-policy', ['Privacy Policy'])),
        '. If you have questions about this Cookie Policy, contact us at ',
        spanColor('#ffffff', link('mailto:pad@maxxmedia.in', ['pad@maxxmedia.in'])),
        '.'
      ),
    ]),
    ...COOKIE_CATEGORIES.map(cookieTableSection),
    policySection('block-69945a2b77187', [
      heading(2, spanColor('#ffffff', 'Updating your browser settings')),
      p(
        'You can configure your browser to block or delete cookies at any time. If essential cookies are disabled, core browsing will remain available, though interactive forms or preference settings may be affected.'
      ),
      p(
        'To learn more about managing or deleting cookies across common browsers, visit ',
        link('https://www.allaboutcookies.org/', ['www.allaboutcookies.org'], {
          target: '_blank',
          rel: 'noopener noreferrer',
        }),
        '.'
      ),
    ]),
  ],
};
