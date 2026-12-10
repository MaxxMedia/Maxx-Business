import type { PolicyPageData } from '@/components/templates/PolicyPageTemplate';
import { br, eventHeroBanner, heading, p, policySection, spanColor } from './shared';

export const TERMS_AND_CONDITIONS_DATA: PolicyPageData = {
  hero: eventHeroBanner('Terms and Conditions', 1),
  sections: [
    policySection('block-698a1b9bf421b', [
      p(
        'The following Terms and Conditions apply to your use of the website at www.Maxx Business Media .com.'
      ),
      heading(3, ' ', spanColor('#fff', ' Intellectual Property Rights ')),
      p(
        'The website is owned by Rapier Design Limited. The rights in the designs, the pictures, photographs and content of the website are owned by Rapier Design Limited, and are protected by intellectual property rights. You are permitted to print or download content for your own personal use only. You must not use any material on the website for any commercial purpose or any other website, unless prior written permission has been sought.'
      ),
      heading(3, spanColor('#fff', ' Copyright ')),
      p(
        'All material on this website is copyright of Rapier Design Limited, except where otherwise expressly stated.'
      ),
      heading(3, spanColor('#fff', 'Accuracy of information')),
      p(
        'The information contained in this website is for information purposes only. Whilst we make every effort to ensure that the information on the website is correct, no representation or warranty (express or implied) is given as to the accuracy, freedom from error or reliability of the information contained within the website.'
      ),
      heading(3, spanColor('#fff', 'Disclaimer for other websites')),
      p(
        'Rapier Design Limited offer hyperlinks to other websites for your convenience. In using one of these hyperlinks it is considered that you are leaving the website, therefore Rapier Design Limited do not endorse any other websites or offer any guarantees or accept any responsibility for any such websites.'
      ),
      heading(3, spanColor('#fff', 'Privacy and cookies policy')),
      p(
        'For information on cookies and privacy please see the separate privacy statement and cookie policy on this website.'
      ),
      heading(3, spanColor('#fff', 'Consent')),
      p(
        'You agree to use our website only for lawful purposes. You agree that you will not bring or use on our website any viruses or any other computer programming routine which damage, interfere with, surreptitiously intercept or expropriate any system, data or personal information.'
      ),
      p(
        'By agreeing to these terms and conditions you agree that all information provided by you is complete, accurate and honest and that you will at all times use the website with common sense and care. Rapier Design Limited reserves the right to change these terms and conditions from time to time.'
      ),
      p(
        'By continuing to use this website it is implied that you accept the terms and conditions including any amendments or updates.'
      ),
      heading(3, spanColor('#fff', 'Contacting the website')),
      p(
        'If you have any questions about this privacy statement, the practices of this website, data stored, or your dealings with this website, or if your IP address or contact information changes, or if you no longer wish to receive the information which you have requested, you should contact: hello@Maxx Business Media .com.'
      ),
      heading(3, spanColor('#fff', 'Governing law and jurisdiction')),
      p(
        'The terms and your use of this website are governed by and construed in accordance with the laws of England and Wales and any disputes will be decided only by the Courts of England and Wales.'
      ),
      heading(3, spanColor('#fff', 'Company Information – Rapier Design Limited (Maxx Business Media )')),
      p('Registered in England: No. 2245988'),
      heading(4, spanColor('#fff', 'Registered office:')),
      p(
        'The Old Barn',
        br(),
        ' Unit 1 Hillside Farm',
        br(),
        ' Great Amwell',
        br(),
        ' Ware',
        br(),
        ' Hertfordshire',
        br(),
        ' SG12 9FX'
      ),
    ]),
  ],
};
