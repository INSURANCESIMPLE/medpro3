/**
 * Privacy policy copy for /privacy and /PRIVACYPOLICY.
 * Section labels stay attached to their sentences so the page can render them
 * as bold lead-ins without changing the wording.
 */

export const SITE_DEFAULT_TITLE =
  'The Medicare Professor | 2027 Medicare Guidance & Plan Comparison';

export const PRIVACY_POLICY_DOCUMENT_TITLE =
  'Privacy Policy, Insurance Made Simple | The Medicare Professor';

export const PRIVACY_POLICY_DESCRIPTION =
  'How Insurance Made Simple, an independent insurance agency owned by Jason York, handles information collected through www.themedicare-professor.com, Facebook and Instagram lead forms, phone calls, texts, and email.';

export const PRIVACY_POLICY_HEADING =
  'Privacy Policy, Insurance Made Simple (Effective December 16, 2026)';

export const PRIVACY_POLICY_INTRO =
  'Insurance Made Simple ("we," "us") is an independent insurance agency owned by Jason York, a licensed insurance agent. This policy explains how we handle information collected through our website, www.themedicare-professor.com, our Facebook and Instagram lead forms, phone calls, texts and email.';

export const PRIVACY_POLICY_SECTIONS: ReadonlyArray<{ label: string; body: string }> = [
  {
    label: 'Information we collect.',
    body: 'Your name, phone number, email address, ZIP code, birth month, preferred contact time, and anything you choose to share with us when we speak.',
  },
  {
    label: 'How we use it.',
    body: 'To send you the materials you request (such as our Medicare checklist), to contact you about the Medicare questions or review you asked about, to schedule appointments, and to keep the records required by law and by the insurance companies we work with.',
  },
  {
    label: "What we don't do.",
    body: 'We do not sell, rent or trade your personal information. We do not share it with other agents, agencies or lead buyers. Mobile numbers and text-messaging consent are never shared with third parties for marketing.',
  },
  {
    label: 'Who may see it.',
    body: 'Service providers that help us run our business (for example, our email, CRM, scheduling and phone-recording tools) under confidentiality obligations; insurance companies, but only if you apply for coverage through us; and government authorities when required by law.',
  },
  {
    label: 'Call recording.',
    body: 'Medicare-related sales and enrollment calls are recorded as required by federal rules.',
  },
  {
    label: 'Your choices.',
    body: 'Reply STOP to any text to opt out, use the unsubscribe link in any email, or call or email us to update, correct or delete your information (except records we\'re legally required to keep).',
  },
  {
    label: 'Security and retention.',
    body: 'We use reasonable safeguards and keep information only as long as needed for the purposes above or as the law requires.',
  },
  {
    label: 'Contact.',
    body: 'Jason York, Insurance Made Simple, West Palm Beach, FL, (561) 770-7957, jason@medicare-professor.com',
  },
];

export const PRIVACY_POLICY_DISCLAIMER =
  'Not affiliated with or endorsed by the U.S. government or the federal Medicare program.';

export function normalizePathname(pathname: string): string {
  if (!pathname) return '/';
  if (pathname.length > 1) return pathname.replace(/\/+$/, '') || '/';
  return pathname;
}

/** /privacy and /PRIVACYPOLICY, including any letter casing and a trailing slash. */
export function isPrivacyPolicyPath(pathname: string): boolean {
  const normalized = normalizePathname(pathname).toLowerCase();
  return normalized === '/privacy' || normalized === '/privacypolicy';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPrivacyFallbackArticle(): string {
  const sections = PRIVACY_POLICY_SECTIONS.map(
    (section) =>
      `<p><strong>${escapeHtml(section.label)}</strong> ${escapeHtml(section.body)}</p>`
  ).join('');

  return `<article id="privacy-policy-fallback" style="max-width:48rem;margin:2rem auto;padding:1.5rem;font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.65;color:#0f172a;"><h1 style="font-size:1.875rem;line-height:1.25;margin:0 0 1rem;">${escapeHtml(PRIVACY_POLICY_HEADING)}</h1><p>${escapeHtml(PRIVACY_POLICY_INTRO)}</p>${sections}<p>${escapeHtml(PRIVACY_POLICY_DISCLAIMER)}</p></article>`;
}

/**
 * Put the policy in the initial HTML for clients that do not run JavaScript
 * (including Meta's privacy-policy fetch). Browsers with JavaScript ignore the
 * noscript block and render the React page instead.
 */
export function injectPrivacyDocument(html: string): string {
  const titleTag = `<title>${escapeHtml(PRIVACY_POLICY_DOCUMENT_TITLE)}</title>`;
  const metaTag = `<meta name="description" content="${escapeHtml(PRIVACY_POLICY_DESCRIPTION)}" />`;

  let next = html;
  if (/<title>[\s\S]*?<\/title>/i.test(next)) {
    next = next.replace(/<title>[\s\S]*?<\/title>/i, `${titleTag}\n    ${metaTag}`);
  } else {
    next = next.replace(/<\/head>/i, `    ${titleTag}\n    ${metaTag}\n  </head>`);
  }

  if (!/name=["']description["']/i.test(next)) {
    next = next.replace(/<\/head>/i, `    ${metaTag}\n  </head>`);
  }

  const fallback = `<noscript>${renderPrivacyFallbackArticle()}</noscript>`;
  if (next.includes('<div id="root">')) {
    next = next.replace('<div id="root">', `${fallback}\n    <div id="root">`);
  } else {
    next = next.replace(/<body([^>]*)>/i, `<body$1>\n    ${fallback}`);
  }

  return next;
}
