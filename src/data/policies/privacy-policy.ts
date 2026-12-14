import type { PolicyPageData } from '@/components/templates/PolicyPageTemplate';
import {
  br,
  heading,
  link,
  list,
  p,
  policySection,
  sibosHeroBanner,
  spanColor,
  strong,
} from './shared';

const CONTACT_EMAIL_HREF = 'mailto:hello@Maxx Business Media .com';
const CONTACT_EMAIL_TEXT = 'hello@Maxx Business Media .com';
const NBSP = '\u00a0';

export const PRIVACY_POLICY_DATA: PolicyPageData = {
  hero: sibosHeroBanner('Privacy statement', 2),
  sections: [
    policySection('block-6977a2aa836ab', [
      heading(1, spanColor('#ffffff', strong('Who we are'))),
      p(
        spanColor(
          '#e6e6e7',
          strong(
            'Maxx Business Media Pvt. Ltd. is an India-based business-to-business (B2B) exhibition, conference and media company. We organise trade exhibitions, industry conferences and business events, and publish industry-focused magazines and digital content. Our business office is at T8/T9, Swastik Manandi Arcade, Seshadripuram, Bengaluru, Karnataka, India. For our registered-office details or corporate identification details, please contact us.'
          )
        )
      ),
      p(
        'We handle personal data in accordance with applicable Indian laws, including the Digital Personal Data Protection Act, 2023 and the rules and provisions brought into force under it, together with other applicable information technology and privacy requirements. We aim to process personal data lawfully, fairly and transparently, and to use it only for clear and legitimate business purposes. Where a legal provision has a phased commencement, our practices will be aligned with the provisions applicable at the relevant time.'
      ),
      list([
        ['Using information in a way that people would reasonably expect'],
        ['Thinking about the impact of our processing'],
        ['Being transparent and ensuring that people know how we’ll use their information.'],
      ]),
      p(
        'This statement (together with our ',
        spanColor('#ffffff', link('/terms-and-conditions', [`Terms${NBSP}and Conditions`])),
        ' and',
        spanColor('#ffffff', NBSP),
        link('/cookie-policy', [spanColor('#ffffff', 'Cookie Policy')]),
        `), may be amended from time to time by updates on this page, sets out the basis on which any personal data we collect from you, or that you provide to us, will be processed by us, as${NBSP}data controller${NBSP}and a${NBSP}data processor. Please read the following carefully to understand our views and practices regarding your personal data and how we will treat it.`
      ),
      heading(2, spanColor('#ffffff', 'What this Privacy Statement covers')),
      p(
        'This statement covers how we treat any personal information that we collect and receive either from our website or as part of our broader operating processes.'
      ),
      p(
        'We do not sell personal data. We use information shared with us to operate, administer and improve our exhibitions, conferences, publishing, advertising and related business services. Depending on the activity, Maxx Business Media Pvt. Ltd. may determine the purposes and means of processing (as a Data Fiduciary under the DPDP Act) or process information on behalf of an event partner or client under documented instructions.'
      ),
      p(
        'This statement tells you what information we collect, the steps we take to protect and secure it, how we use and share information, and finally, how you can contact us with questions or concerns.'
      ),
      heading(2, spanColor('#ffffff', 'Information we collect')),
      p(
        spanColor('#e6e6e7', '(a) Personal Information.'),
        ' We collect personal information (e.g., name, email address, phone number, etc.) when you:'
      ),
      list([
        ['Sign up to our newsletter'],
        ['Send us an enquiry through our website*'],
        ['Email us'],
        ['Work with us as a customer, supplier or employee'],
        [
          'Exhibit at an event where we are appointed to organise and / or manage operations and “official contractor” services',
        ],
        [
          'Sign-up to participate / attend an event where we are appointed to manage the registration process',
        ],
      ]),
      p(
        '*Note: This website is not intended for children and we do not knowingly collect data relating to children.',
        br(),
        ' We may maintain business contact records containing professional names, designations, company details and business contact information to identify relevant exhibitors, sponsors, advertisers, speakers, suppliers and industry professionals. We use such information only where we have an appropriate lawful basis and provide a way to opt out of promotional communications.'
      ),
      p(
        spanColor('#e6e6e7', '(b) Other User Information.'),
        ' When you access and use our services, we may collect additional contextual information about your company as well as your design and aesthetics preferences. We do not link this additional data to any other information we collect about you and do not undertake any profiling activity from this type of data.'
      ),
      p(
        spanColor('#e6e6e7', '(c) Billing Information.'),
        ' If you contract us for event services, we will require your billing information in order to process the transaction. Billing information includes your name, address, telephone number, credit, debit or bank details and other information necessary to process the transaction.',
        br(),
        ` We do not store credit card numbers; this information is discarded after your transaction has${NBSP} been processed.`
      ),
      p(
        spanColor('#e6e6e7', '(d) Use of our website'),
        br(),
        ' The personal data or personal information we collect about you is made up of the information you give us or from which you can be identified during the use of the website and our communications with you.',
        br(),
        ' You can access and browse our website without disclosing your personal data. However, there are some exceptions to this which are detailed in the table below.',
        br(),
        ' Our website uses email for visitors to request or share information with us. We collect visitor contact information (i.e. name, email address and phone numbers) and unique identifiers (if applicable).',
        br(),
        ' Our website does not enable our visitors to communicate with others or to post information to be accessed by others.'
      ),
      p(
        spanColor('#e6e6e7', '(e) IP Addresses and Cookies.'),
        ' We may collect information about your computer, including where available your IP address, operating system and browser type, for system administration. This is statistical data about our users’ browsing actions and patterns, and does not identify any individual. For the same reason, we may obtain information about your general internet usage by using a cookie file which is stored on the hard drive of your computer.',
        br(),
        ' You can view our full ',
        spanColor('#ffffff', link('/cookie-policy', ['cookie policy']), '.'),
      ),
      heading(2, spanColor('#ffffff', 'Uses made of the information')),
      p('We may use personal data for the following purposes, as relevant to your interaction with us:'),
      list([
        ['To ensure that content from our site is presented in the most effective manner to you and to your computer'],
        [
          'To send event updates, exhibitor and visitor information, industry news, magazine information, advertising opportunities and other relevant business communications where permitted by applicable law; you may opt out of promotional messages',
        ],
        ['To allow you to participate in interactive features of our service, when you choose to do so'],
        [
          'To verify registrations, bookings, payment status, exhibitor or visitor eligibility and other information necessary to administer an event or service',
        ],
        ['To notify you about changes to our service.'],
      ]),
      p(
        'We may contact you by email, telephone, SMS, messaging services or post, subject to applicable law and your communication preferences. We will handle any sensitive or specially protected information only where permitted by applicable law, for the specific purpose for which it was provided, and with appropriate safeguards.'
      ),
      p(
        'You can opt out of promotional communications at any time by using the unsubscribe or opt-out mechanism in the message or by emailing ',
        spanColor('#ffffff', link(CONTACT_EMAIL_HREF, [CONTACT_EMAIL_TEXT])),
        ' (see also below). We strive to provide you with choices regarding certain personal data uses, particularly around marketing and advertising.'
      ),
      p(
        'The purpose for which we process personal data and the applicable legal basis will depend on the service, event or interaction. Where required, we will provide a notice describing the data collected, the purpose of processing, the manner of exercising your rights and the contact details for grievances.'
      ),
      p(
        'Please email ',
        spanColor('#ffffff', link(CONTACT_EMAIL_HREF, [CONTACT_EMAIL_TEXT])),
        ' if you have a question about how we use your personal data or the basis on which it is processed.'
      ),
      p(
        'Please note that at the time you contact us, it may be the case that we no longer process, hold or store your personal information/data as data processor, in which case we would advise you of this and the need to contact the data controller.'
      ),
      heading(2, spanColor('#ffffff', 'Disclosure of this information')),
      p('We may disclose your personal information to third parties:'),
      list([
        [
          'If we need to do so to our selected suppliers to enable us to deal with your request Further information is available upon request at ',
          spanColor('#ffffff', link(CONTACT_EMAIL_HREF, [CONTACT_EMAIL_TEXT])),
        ],
        [
          'If our business or any part of it is reorganised, merged, transferred or acquired, personal data may be transferred as part of that transaction, subject to applicable law and appropriate safeguards.',
        ],
        [
          'If we are under a duty to disclose or share your personal data in order to comply with any legal obligation, or in order to enforce or apply our Terms and Conditions and other agreements; or to protect the rights, property, or safety of our clients, customers or others.',
        ],
        [
          `Our site may, from time to time, contain links to and from the websites of our partner networks, clients, affiliates or other external websites. If you follow a link to any of these websites, please note that these websites have their own privacy policies and that we do not accept any responsibility or liability for these privacy policies. Before you submit any personal data to our site, you may want to check the policies of the relevant event organiser or service provider, where applicable. In the absence of any details being listed on our site, you may contact us at${NBSP}pad@maxxmedia.in.`,
        ],
      ]),
      heading(2, spanColor('#ffffff', 'Information Use, Legal Basis, Sharing, Disclosure, and Retention')),
      p(
        spanColor('#e6e6e7', '(a) Use and Legal Basis.'),
        br(),
        ` Sales and Service Delivery.${NBSP} Maxx Business Media Pvt. Ltd. uses contact, booking and transaction information to respond to enquiries, prepare proposals, enter into agreements, allocate exhibition space, deliver conferences and publishing or advertising services, and fulfil contractual and legal obligations.`
      ),
      p(
        spanColor('#e6e6e7', 'Marketing Emails.'),
        ` Maxx Business Media Pvt. Ltd. may send relevant B2B updates about its exhibitions, conferences, publications and services where permitted by applicable law and, where required, on the basis of consent. Every promotional email will include an unsubscribe or opt-out facility.`
      ),
      p(
        'Where a person subscribes to a newsletter or requests marketing information, we use the details provided for that purpose and provide a practical way to withdraw consent or opt out.'
      ),
      p(
        spanColor('#e6e6e7', strong('Reminder / Engagement Emails to Third Party Exhibitors.')),
        ` Where Maxx Business Media Pvt. Ltd. is appointed to organise or manage an event, it may use exhibitor and visitor information to communicate event schedules, registration details, operational deadlines, venue instructions, safety information and relevant service-provider options. We use such information only for event administration and related purposes authorised by the event organiser and applicable law.`
      ),
      p(
        spanColor('#e6e6e7', strong('Engagement Emails and Vital Information to Event Registrants.'), NBSP),
        ` We collect attendee registration details for events organised by us or, where appointed, on behalf of an event partner. Registration information may include name, company, designation, contact details and attendance preferences. Any dietary, accessibility or other sensitive information will be requested only where genuinely necessary, handled with appropriate safeguards and shared with the relevant event organiser or service provider only where authorised and necessary.`
      ),
      p(
        spanColor('#e6e6e7', strong('Administrative and Legal.')),
        ' We process employee, consultant and subcontractor information for recruitment, onboarding, payroll, benefits, workplace administration, contractual obligations, statutory compliance and workplace safety. Any sensitive information is restricted to authorised personnel and handled only where legally permitted and necessary.'
      ),
      p(
        spanColor('#e6e6e7', '(b) ', strong('Sharing'), '.'),
        ` Maxx Business Media Pvt. Ltd. does not sell, rent or trade personal data. It may share relevant information with event venues, registration platforms, technology providers, payment processors, printers, logistics providers, professional advisers, contractors and event partners where required to deliver a service or operate an event. Where we process data for an event partner, we may share the relevant information with that partner in accordance with the agreed arrangements and applicable law.`,
        br(),
        ' Employee and contractor information may be shared with payroll, accounting, insurance, professional and statutory service providers where necessary.',
        br(),
        ` We may also disclose information to government departments, regulators, courts, law-enforcement authorities or other persons where required by law or necessary to protect our legal rights. Payment transactions may be processed by third-party payment providers under their applicable terms and privacy policies.`
      ),
      p(
        spanColor('#e6e6e7', '(c) ', strong('Disclosure.')),
        ' Maxx Business Media Pvt. Ltd.may disclose personal information under the following circumstances:'
      ),
      list([
        [
          'In certain situations, we may disclose personal data in response to lawful requests by public authorities, including but not limited to national security or law enforcement requests. We may also disclose your personal information as required by law, such as to respond to court orders, or similar legal processes, to establish or exercise our legal rights or, defend against legal claims, or if in our judgment in such circumstances disclosure is required or appropriate.',
        ],
        [
          'If we believe it is necessary in order to investigate, prevent, or take action regarding illegal activities, suspected fraud, situations involving potential threats to the physical safety of any person, violations of our various terms of use, or as otherwise required by law.',
        ],
      ]),
      p(
        spanColor('#e6e6e7', '(d) Retention.'),
        ` We retain personal data only for as long as reasonably necessary for the purpose for which it was collected, including event administration, contractual obligations, accounting, statutory compliance, dispute resolution and the establishment or defence of legal claims. Business contact information used for promotional communication will be reviewed periodically and suppressed or deleted when no longer required or when a valid opt-out request is received, subject to lawful retention requirements.`
      ),
      p('Details of retention periods for different aspects of your personal data are available upon request from us.'),
      heading(2, spanColor('#ffffff', 'Confidentiality and Security')),
      p(
        `We use physical, electronic, and procedural safeguards to protect personal information – Our IT arrangements aspire to “Data Protection by Design” and should be able to detect a significant data breach. Where such a breach could result in discrimination, damage to reputation, financial loss, loss of confidentiality or any other significant economic or social disadvantage we will notify the relevant person, client or authority as required by applicable Indian law and the contractual arrangements governing the processing.${NBSP}${NBSP} Where a breach is likely to result in a high risk to the rights and freedoms of individual data subjects, we will also notify those concerned directly and at the earliest practical opportunity. We will investigate security incidents and take reasonable corrective action to reduce the risk of recurrence.`
      ),
      p(
        'By using our services or providing personal information to us, you are consenting to Maxx Business Media Pvt. Ltd.communicating with you electronically regarding security, privacy, and administrative issues related to your use of our services. We may post a notice on our website if a security breach occurs. In these circumstances, we may also send an email to you at the email address you have provided to us.'
      ),
      p(
        'Data transmissions over the Internet are not 100% secure. Consequently, we cannot guarantee or warrant the security of any information you transmit to us and you do so at your own risk. Once we receive your transmission, we use reasonable efforts to ensure security on our systems.'
      ),
      heading(2, spanColor('#ffffff', 'Your Privacy Rights')),
      p(
        'Subject to the commencement and applicability of the relevant provisions of the Digital Personal Data Protection Act, 2023 and other applicable Indian laws, you may have the right to:'
      ),
      list([
        ['Obtain information about the personal data being processed and the processing activities, as provided under applicable law.'],
        ['Request correction or updating of inaccurate or incomplete personal data.'],
        ['Request erasure of personal data where the law permits, subject to information that we are required or permitted to retain.'],
        ['Withdraw consent where processing is based on consent. Withdrawal will not affect the lawfulness of processing carried out before withdrawal.'],
        ['Raise a grievance with Maxx Business Media Pvt. Ltd. regarding the processing of your personal data.'],
        ['Nominate another individual to exercise your rights in the event of death or incapacity, where provided by applicable law.']
      ]),
      p(
        'To exercise a privacy right or submit a grievance, email ',
        spanColor('#ffffff', link(CONTACT_EMAIL_HREF, [CONTACT_EMAIL_TEXT])),
        '. We may need to verify your identity before acting on your request. We will respond within the period prescribed by applicable law. Certain information may need to be retained where required by law, for contractual purposes or to establish, exercise or defend legal claims.'
      ),
      heading(2, spanColor('#ffffff', 'Marketing Preferences')),
      p(
        'You may opt out of promotional emails at any time by clicking the unsubscribe link in the email or by contacting us at ',
        spanColor('#ffffff', link(CONTACT_EMAIL_HREF, [CONTACT_EMAIL_TEXT])),
        '. Even if you opt out of marketing, we may still send non-promotional communications relating to an active booking, event registration, transaction, service or legal obligation.'
      ),
      heading(2, spanColor('#ffffff', 'Children’s Personal Data')),
      p(
        'Our websites, exhibitions and business services are intended primarily for business and industry audiences. We do not knowingly seek to collect personal data from children except where an event or programme specifically permits participation and the required parental or lawful guardian consent and safeguards are in place.'
      ),
      heading(2, spanColor('#ffffff', 'Changes to this Privacy Statement')),
      p(
        'Maxx Business Media Pvt. Ltd. may revise or update this Privacy Policy from time to time. The updated version will be published on this website with a revised effective date. We encourage you to review this page periodically.'
      ),
      heading(2, spanColor('#ffffff', 'Contacting Maxx Business Media ')),
      p(
        'If you have a privacy question, request or grievance concerning Maxx Business Media Pvt. Ltd. or this Privacy Policy, please contact us at ',
        spanColor('#ffffff', link(CONTACT_EMAIL_HREF, [CONTACT_EMAIL_TEXT]))
      ),
    ]),
  ],
};
