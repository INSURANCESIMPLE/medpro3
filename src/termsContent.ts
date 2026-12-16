/**
 * Existing Terms of Service copy, shared by the /terms-of-service page.
 * Wording matches the terms that were already in the project.
 */

export const TERMS_DOCUMENT_TITLE = 'Terms of Service | The Medicare Professor';

export const TERMS_DESCRIPTION =
  'Terms of Service for www.medicare-professor.com, operated by Medicare Professor, an insurance made simple company, including the SMS/text messaging program.';

export const TERMS_SECTIONS: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: 'Agreement to Terms',
    body: 'These Terms of Service ("Terms") govern your use of www.medicare-professor.com (the "Site"), operated by Medicare Professor an insurance made simple company ("we," "us," or "our"), including our SMS/text messaging program. By using the Site, submitting a form, or opting in to receive text messages from us, you agree to these Terms. If you do not agree, please do not use the Site or opt in to our messaging program.',
  },
  {
    title: 'Use of the Site',
    body: 'You agree to use the Site only for lawful purposes and to provide accurate information when submitting any form. You may not use the Site to submit false or misleading contact information, attempt to disrupt, damage, or gain unauthorized access to the Site, or use automated tools (bots, scrapers) to interact with the Site without our permission.',
  },
  {
    title: 'SMS / Text Messaging Terms',
    body: `This section describes the text messaging program offered through the Site (the "Program") and applies to anyone who opts in to receive text messages from us.
Description: By opting in, you agree to receive SMS text messages from Medicare Professor related to your inquiry, such as: confirmations of a quote request or appointment, follow-up on questions you submitted, and reminders and requested plan or coverage information.
How to opt in: You opt in by checking the consent box on a Site form and submitting your phone number, or by another method that clearly indicates your consent.
Message frequency: Message frequency varies depending on your interaction with us and the information you request.
Cost: Message and data rates may apply, depending on your mobile carrier and plan.
How to opt out: You can opt out of the Program at any time by replying STOP to any message you receive from us. After you send STOP, we will send a confirmation message and you will not receive further texts from us unless you opt in again.
How to get help: Reply HELP to any message, or contact us at support@medicare-professor.com, for assistance.
Supported carriers are not liable for delayed or undelivered messages.
No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties for any purpose. See our Privacy Policy for full details on how your information is used and protected.
Consenting to receive text messages is not a condition of purchasing any product or service.`,
  },
  {
    title: 'No Insurance or Medicare Advice',
    body: 'Content on the Site is for general informational purposes only and does not constitute insurance, medical, financial, or legal advice, and is not a guarantee of coverage, eligibility, or plan availability. Plan availability and details vary by location and change over time; please confirm details with a licensed agent or the relevant plan provider before making a decision.',
  },
  {
    title: 'Disclaimer of Warranties',
    body: 'The Site and its content are provided "as is" and "as available," without warranties of any kind, express or implied, including accuracy, completeness, or fitness for a particular purpose.',
  },
  {
    title: 'Limitation of Liability',
    body: 'To the fullest extent permitted by law, Medicare Professor shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Site or the Program.',
  },
  {
    title: 'Changes to These Terms',
    body: 'We may update these Terms from time to time. Continued use of the Site or the Program after changes are posted constitutes acceptance of the revised Terms.',
  },
  {
    title: 'Governing Law',
    body: 'These Terms are governed by the laws of the state in which Medicare Professor operates, without regard to conflict-of-law principles.',
  },
  {
    title: 'Contact Us',
    body: `Questions about these Terms or the text messaging Program can be sent to Medicare Professor an insurance made simple company.
Email: support@medicare-professor.com
Website: www.medicare-professor.com`,
  },
];

export function isTermsPath(pathname: string): boolean {
  const normalized = !pathname
    ? '/'
    : pathname.length > 1
      ? pathname.replace(/\/+$/, '') || '/'
      : pathname;
  const lower = normalized.toLowerCase();
  return lower === '/terms' || lower === '/terms-of-service';
}
