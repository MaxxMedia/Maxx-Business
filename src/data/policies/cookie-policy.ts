import type { PolicyPageData, PolicySection } from '@/components/templates/PolicyPageTemplate';
import type { InlineNode } from '@/lib/block-types';
import { br, eventHeroBanner, heading, link, list, p, policySection, spanColor } from './shared';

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

function providerLink(href: string, label: string): InlineNode {
  return link(href, [label], { target: '_blank', rel: 'noopener' });
}

const hubspot = providerLink('https://legal.hubspot.com/privacy-policy', 'HubSpot');
const vimeo = providerLink('https://vimeo.com/privacy', 'Vimeo');
const cloudflare = providerLink('https://www.cloudflare.com/privacypolicy/', 'Cloudflare');
const linkedin = providerLink('https://www.linkedin.com/legal/privacy-policy', 'LinkedIn');
const cookiebot = providerLink('https://www.cookiebot.com/goto/privacy-policy/', 'Cookiebot');
const google = providerLink('https://business.safety.google/privacy/', 'Google');
const youtube = providerLink('https://business.safety.google/privacy/', 'YouTube');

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
    title: 'Necessary (18)',
    description:
      'Necessary cookies help make a website usable by enabling basic functions like page navigation and access to secure areas of the website. The website cannot function properly without these cookies.',
    cookies: [
      {
        name: '__cf_bm [x5]',
        provider: [
          hubspot,
          br(),
          ' landing.Maxx Business Media .com',
          br(),
          ' Maxx Business Media .com',
          br(),
          vimeo,
        ],
        purpose:
          'This cookie is used to distinguish between humans and bots. This is beneficial for the website, in order to make valid reports on the use of their website.',
        duration: '1 day',
        type: 'HTTP Cookie',
      },
      {
        name: '_cfuvid [x5]',
        provider: [
          cloudflare,
          br(),
          hubspot,
          br(),
          ' landing.Maxx Business Media .com',
          br(),
          vimeo,
        ],
        purpose: 'Pending',
        duration: 'Session',
        type: 'HTTP Cookie',
      },
      {
        name: 'bcookie',
        provider: [linkedin],
        purpose: 'Used in order to detect spam and improve the website’s security.',
        duration: '1 year',
        type: 'HTTP Cookie',
      },
      {
        name: 'cf.turnstile.u',
        provider: [cloudflare],
        purpose: 'This cookie is used to distinguish between humans and bots.',
        duration: 'Persistent',
        type: 'Persistent\tHTML Local Storage',
      },
      {
        name: 'CookieConsent [x2]',
        provider: ['landing.Maxx Business Media .com ', cookiebot],
        purpose: 'Stores the user’s cookie consent state for the current domain',
        duration: '1 year',
        type: 'HTTP Cookie',
      },
      {
        name: 'cookietest [x2]',
        provider: [hubspot],
        purpose:
          'This cookie is used to determine if the visitor has accepted the cookie consent box.',
        duration: 'Session',
        type: 'HTTP Cookie',
      },
      {
        name: 'li_gc',
        provider: [linkedin],
        purpose: 'Stores the user’s cookie consent state for the current domain',
        duration: '180 days',
        type: 'HTTP Cookie',
      },
      {
        name: 'wpEmojiSettingsSupports',
        provider: ['Maxx Business Media .com'],
        purpose:
          'This cookie is part of a bundle of cookies which serve the purpose of content delivery and presentation. The cookies keep the correct state of font, blog/picture sliders, color themes and other website settings.',
        duration: 'Session',
        type: 'HTML Local Storage',
      },
    ],
  },
  {
    id: 'block-69945a2b76ff0',
    title: 'Preferences (1)',
    description:
      'Preference cookies enable a website to remember information that changes the way the website behaves or looks, like your preferred language or the region that you are in.',
    cookies: [
      {
        name: 'lidc',
        provider: [linkedin],
        purpose:
          'Registers which server-cluster is serving the visitor. This is used in context with load balancing, in order to optimize user experience.',
        duration: '1 day',
        type: 'HTTP Cookie',
      },
    ],
  },
  {
    id: 'block-69945b1fc5685',
    title: 'Statistics (6)',
    description:
      'Statistic cookies help website owners to understand how visitors interact with websites by collecting and reporting information anonymously.',
    cookies: [
      {
        name: '__hssc',
        provider: [hubspot],
        purpose: 'Identifies if the cookie data needs to be updated in the visitor’s browser.',
        duration: '1 day',
        type: 'HTTP Cookie',
      },
      {
        name: '__hssrc',
        provider: [hubspot],
        purpose: 'Used to recognise the visitor’s browser upon reentry on the website.',
        duration: 'Session',
        type: 'HTTP Cookie',
      },
      {
        name: '__hstc',
        provider: [hubspot],
        purpose:
          'Sets a unique ID for the session. This allows the website to obtain data on visitor behaviour for statistical purposes.',
        duration: '180 days',
        type: 'HTTP Cookie',
      },
      {
        name: '_ga',
        provider: [google],
        purpose:
          'Registers a unique ID that is used to generate statistical data on how the visitor uses the website.',
        duration: '2 years',
        type: 'HTTP Cookie',
      },
      {
        name: 'hubspotutk',
        provider: [hubspot],
        purpose:
          'Sets a unique ID for the session. This allows the website to obtain data on visitor behaviour for statistical purposes.',
        duration: '180 days',
        type: 'HTTP Cookie',
      },
      {
        name: 'vuid',
        provider: [vimeo],
        purpose:
          'Collects data on the user’s visits to the website, such as which pages have been read.',
        duration: '2 years',
        type: 'HTTP Cookie',
      },
    ],
  },
  {
    id: 'block-69945b1fc570a',
    title: 'Marketing (21)',
    description:
      'Marketing cookies are used to track visitors across websites. The intention is to display ads that are relevant and engaging for the individual user and thereby more valuable for publishers and third party advertisers.',
    cookies: [
      {
        name: '__hmpl',
        provider: [hubspot],
        purpose:
          'Collects information on user preferences and/or interaction with web-campaign content – This is used on CRM-campaign-platform used by website owners for promoting events or products.',
        duration: 'Session',
        type: 'HTML Local Storage',
      },
      {
        name: '__ptq.gif',
        provider: [hubspot],
        purpose:
          'Sends data to the marketing platform Hubspot about the visitor’s device and behaviour. Tracks the visitor across devices and marketing channels.',
        duration: 'Session',
        type: 'Pixel Tracker',
      },
      {
        name: '__Secure-ROLLOUT_TOKEN',
        provider: [youtube],
        purpose: 'Used to track user’s interaction with embedded content.',
        duration: '180 days',
        type: 'HTTP Cookie',
      },
      {
        name: '__Secure-YEC',
        provider: [youtube],
        purpose: 'Stores the user’s video player preferences using embedded YouTube video',
        duration: 'Session',
        type: 'HTTP Cookie',
      },
      {
        name: '__Secure-YNID',
        provider: [youtube],
        purpose: 'Pending',
        duration: '180 days',
        type: 'HTTP Cookie',
      },
      {
        name: '_ga_#',
        provider: [google],
        purpose:
          'Used to send data to Google Analytics about the visitor’s device and behavior. Tracks the visitor across devices and marketing channels.',
        duration: '2 years',
        type: 'HTTP Cookie',
      },
      {
        name: 'HUBLYTICS_EVENTS_53',
        provider: [hubspot],
        purpose:
          'Collects data on visitor behaviour from multiple websites, in order to present more relevant advertisement – This also allows the website to limit the number of times that they are shown the same advertisement.',
        duration: 'Session',
        type: 'HTML Local Storage',
      },
      {
        name: 'LAST_RESULT_ENTRY_KEY',
        provider: [youtube],
        purpose: 'Used to track user’s interaction with embedded content.',
        duration: 'Session',
        type: 'HTTP Cookie',
      },
      {
        name: 'LogsDatabaseV2:V#||LogsRequestsStore',
        provider: [youtube],
        purpose: 'Used to track user’s interaction with embedded content.',
        duration: 'Persistent',
        type: 'IndexedDB',
      },
      {
        name: 'remote_sid',
        provider: [youtube],
        purpose:
          'Necessary for the implementation and functionality of YouTube video-content on the website.',
        duration: 'Session',
        type: 'HTTP Cookie',
      },
      {
        name: 'TESTCOOKIESENABLED',
        provider: [youtube],
        purpose: 'Used to track user’s interaction with embedded content.',
        duration: '1 day',
        type: 'HTTP Cookie',
      },
      {
        name: 'VISITOR_INFO1_LIVE',
        provider: [youtube],
        purpose:
          'Tries to estimate the users’ bandwidth on pages with integrated YouTube videos.',
        duration: '180 days',
        type: 'HTTP Cookie',
      },
      {
        name: 'YSC',
        provider: [youtube],
        purpose:
          'Registers a unique ID to keep statistics of what videos from YouTube the user has seen.',
        duration: 'Session',
        type: 'HTTP Cookie',
      },
      {
        name: 'YtIdbMeta#databases',
        provider: [youtube],
        purpose: 'Used to track user’s interaction with embedded content.',
        duration: 'Persistent',
        type: 'IndexedDB',
      },
      {
        name: 'yt-remote-cast-available',
        provider: [youtube],
        purpose: 'Stores the user’s video player preferences using embedded YouTube video',
        duration: 'Session',
        type: 'HTML Local Storage',
      },
      {
        name: 'yt-remote-cast-installed',
        provider: [youtube],
        purpose: 'Stores the user’s video player preferences using embedded YouTube video',
        duration: 'Session',
        type: 'HTML Local Storage',
      },
      {
        name: 'yt-remote-connected-devices',
        provider: [youtube],
        purpose: 'tores the user’s video player preferences using embedded YouTube video',
        duration: 'Persistent',
        type: 'HTML Local Storage',
      },
      {
        name: 'yt-remote-device-id',
        provider: [youtube],
        purpose: 'Stores the user’s video player preferences using embedded YouTube video',
        duration: 'Persistent',
        type: 'HTML Local Storage',
      },
      {
        name: 'yt-remote-fast-check-period',
        provider: [youtube],
        purpose: 'Stores the user’s video player preferences using embedded YouTube video',
        duration: 'Session',
        type: 'HTML Local Storage',
      },
      {
        name: 'yt-remote-session-app',
        provider: [youtube],
        purpose: 'Stores the user’s video player preferences using embedded YouTube video',
        duration: 'Session',
        type: 'HTML Local Storage',
      },
      {
        name: 'yt-remote-session-name',
        provider: [youtube],
        purpose: 'Stores the user’s video player preferences using embedded YouTube video',
        duration: 'Session',
        type: 'HTML Local Storage',
      },
    ],
  },
];

export const COOKIE_POLICY_DATA: PolicyPageData = {
  hero: eventHeroBanner('Cookie Policy', 1),
  sections: [
    policySection('block-698a1a2c90455', [
      heading(2, spanColor('#ffffff', 'Information about cookies')),
      p('The Website uses a small number of non-intrusive cookies.'),
      p(
        'Cookies are small text files that are placed on your computer by websites that you visit. They are stored on your computer to collect information about the general use of the site in order to make the website work, or work more efficiently and to provide statistical data about users’ browsing actions and patterns.'
      ),
      heading(2, spanColor('#ffffff', 'What type of cookies does the website use?')),
      p('We use cookies to:'),
      list([
        ['remember your browsing preferences when you visit the site that can give you a better experience'],
        [
          'to collect anonymous statistical information about the way you use the website so that we can improve the way the website works.',
        ],
      ]),
      p(
        'These cookies are non-intrusive and are used on most web sites. None of your personal details are held in these cookies. The table below sets out details about the cookies we use and why.'
      ),
      p(
        'Cookies. Our site uses cookies for various reasons. By continuing to browse you agree to our use of these. For more information, check out our cookie policy.'
      ),
      p('Cookies are small text files that can be used by websites to make a user’s experience more efficient.'),
      p(
        'The law states that we can store cookies on your device if they are strictly necessary for the operation of this site. For all other types of cookies we need your permission.'
      ),
      p(
        'This site uses different types of cookies. Some cookies are placed by third party services that appear on our pages.'
      ),
      p('You can at any time change or withdraw your consent from the Cookie Declaration on our website.'),
      p(
        'Learn more about who we are, how you can contact us and how we process personal data in our Privacy Policy.'
      ),
      p('Please state your consent ID and date when you contact us regarding your consent.'),
      p('Your consent applies to the following domains: Maxx Business Media .com'),
      p(
        'Your current state: Allow all.',
        br(),
        ' Your consent ID: DMZF4qvnZt12qFNThXi5Vg5gCPduu1FsFxsEX/MHe5bEAEPkPw3LeQ==',
        br(),
        ' Consent date: Thursday, November 13, 2025 at 05:25:01 PM GMT'
      ),
      p(
        link('/cookie-policy', ['Change your consent']),
        ' | ',
        link('/cookie-policy', ['Withdraw your consent'])
      ),
      p(
        'Cookie declaration last updated on 1/29/26 by ',
        link('https://www.cookiebot.com/', ['Cookiebot']),
        ':'
      ),
    ]),
    ...COOKIE_CATEGORIES.map(cookieTableSection),
    policySection('block-69945a2b77187', [
      heading(2, spanColor('#ffffff', ' Updating your settings ')),
      p(
        'You do not need to allow your browser to accept cookies in order to browse much of our Website. If cookies are disabled then although the core features of the Website will work some of the functionality of the Website may be affected.'
      ),
      p(
        'To disable cookies select ‘Tools / Internet Options / Privacy’ from your Internet browser then select the ‘override automatic handling’ option from the advanced settings dialogue box.'
      ),
      p(
        'To find out more about the way cookies work, how to see what cookies have been set and how to manage and delete them, visit ',
        link('https://www.allaboutcookies.org/', ['www.allaboutcookies.org'], {
          target: '_blank',
          rel: 'noopener noreferrer',
        })
      ),
    ]),
  ],
};
