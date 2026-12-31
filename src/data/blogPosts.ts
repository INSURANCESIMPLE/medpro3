/**
 * Weekly Medicare blog posts for /blog and /blog/:slug.
 * Add a new object to BLOG_POSTS to publish the next article.
 * /sitemap.xml is generated from this list, so new posts are included automatically.
 */

import { ZOOM_SCHEDULER_URL } from './scheduling';
import { TURNING_65_CHECKLIST_RESOURCE_TITLE } from '../utils/pdfGuideGenerators';

export const BLOG_SITE_ORIGIN = 'https://www.themedicare-professor.com';

export const BLOG_PHONE_DISPLAY = '(561) 770-7957';
export const BLOG_PHONE_TEL = '+15617707957';
export const BLOG_WEBSITE_DISPLAY = 'www.themedicare-professor.com';
export const BLOG_WEBSITE_URL = 'https://www.themedicare-professor.com';

/** Verbatim TPMO disclaimer required on Medicare marketing pages. */
export const BLOG_TPMO_DISCLAIMER =
  'Jason York is an independent insurance agent with Insurance Made Simple. We do not offer every plan available in your area. Currently we represent 11 organizations which offer 60 products in your area. Please contact Medicare.gov or 1-800-MEDICARE to get information on all of your options. Not affiliated with or endorsed by the U.S. government or the federal Medicare program.';

export const BLOG_INDEX_SEO_TITLE = 'Medicare Blog | The Medicare Professor';
export const BLOG_INDEX_DESCRIPTION =
  'Plain-English Medicare articles for Palm Beach County seniors, including yearly plan checkups, enrollment windows, costs, and side-by-side comparisons.';

export type BlogRelatedTab = 'resources' | 'about';

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'checklist'; heading: string; items: string[] }
  | { type: 'cta'; heading: string; text: string }
  | {
      type: 'related';
      heading: string;
      links: Array<
        | { label: string; tab: BlogRelatedTab }
        | { label: string; href: string; external?: boolean }
        | { label: string; resourceTitle: string }
      >;
    };

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  datePublished: string;
  dateLabel: string;
  readTime: string;
  excerpt: string;
  imageAlt: string;
  blocks: BlogBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'medicare-snowbirds-travel-coverage-palm-beach-county',
    title:
      'Snowbirds and Travelers in Palm Beach County: How Medicare Coverage Works Away From Home',
    seoTitle: 'Medicare for Snowbirds & Travelers | Palm Beach County',
    description:
      'How Original Medicare, Medigap, Medicare Advantage, and Part D work out of state and overseas, plus a pre-trip checklist for Palm Beach County snowbirds.',
    datePublished: '2026-12-31',
    dateLabel: 'December 31, 2026',
    readTime: '4 min read',
    excerpt:
      'Palm Beach County snowbirds and travelers often ask whether Medicare coverage follows them away from home, and the answer depends on how Original Medicare, Medigap, Medicare Advantage, and Part D are set up.',
    imageAlt:
      'Medicare travel and snowbird coverage guide for Palm Beach County residents from The Medicare Professor',
    blocks: [
      {
        type: 'p',
        text: 'Every winter, Delray Beach, Palm Beach Gardens, and the rest of Palm Beach County welcome thousands of seasonal residents. Many split the year between Florida and a home up north, and many full-time residents love to travel once the holidays wind down. One question comes up again and again in our office: Does Medicare coverage follow along when the suitcase comes out?',
      },
      {
        type: 'p',
        text: 'The answer depends on how the coverage is set up. Here is a plain-English look at how each piece of Medicare works across state lines and overseas, plus a short checklist to review before the next trip.',
      },
      { type: 'h2', text: 'Original Medicare: Nationwide, With a Few Gaps' },
      {
        type: 'p',
        text: 'Original Medicare (Part A and Part B) works with any doctor or hospital in the United States that accepts Medicare. That makes it one of the most travel-friendly ways to receive Medicare benefits. A beneficiary can see a specialist in Palm Beach Gardens in January and a doctor in Ohio or New York in July without worrying about networks.',
      },
      {
        type: 'p',
        text: 'The gaps are financial. Original Medicare does not cap out-of-pocket costs, and Part B generally pays 80% of approved amounts after the deductible. Original Medicare also generally does not cover care outside the United States, apart from a few narrow exceptions.',
      },
      { type: 'h2', text: 'Medigap (Medicare Supplement): Pairing Well With Travel' },
      {
        type: 'p',
        text: 'Medicare Supplement plans are designed to help pay the costs Original Medicare leaves behind, such as coinsurance and deductibles. Because Medigap works alongside Original Medicare, it follows the beneficiary to any Medicare-accepting provider in the country.',
      },
      {
        type: 'p',
        text: 'Several standardized Medigap plans, including Plan G and Plan N, also include a **foreign travel emergency benefit**. That benefit helps pay for emergency care during the first 60 days of a trip outside the U.S., after a $250 deductible, at 80% up to a $50,000 lifetime limit. It is not a substitute for a full travel medical policy, but it is a helpful safety net for cruises and international vacations.',
      },
      { type: 'h2', text: 'Medicare Advantage: Know the Network Before Leaving' },
      {
        type: 'p',
        text: 'Medicare Advantage (Part C) plans are offered by private companies and usually use provider networks tied to a service area, such as Palm Beach County.',
      },
      {
        type: 'ul',
        items: [
          '**HMO plans** generally require in-network care, except for emergencies, urgent care, and out-of-area dialysis.',
          '**PPO plans** usually allow out-of-network care, often at a higher cost share.',
          '**Some plans offer travel or visitor programs** that extend certain benefits to another region for part of the year.',
        ],
      },
      {
        type: 'p',
        text: 'Emergency and urgently needed care are covered anywhere in the U.S. under Medicare Advantage. Routine checkups, scheduled procedures, and ongoing specialist visits are a different story, so it is worth confirming how a plan handles care in a second home state before heading north for the summer.',
      },
      { type: 'h2', text: 'Part D Prescription Drug Coverage on the Road' },
      {
        type: 'p',
        text: 'Prescription drug plans and the drug coverage inside Medicare Advantage plans rely on pharmacy networks. A few tips for seasonal travelers:',
      },
      {
        type: 'ul',
        items: [
          '**Check whether the plan uses a national pharmacy network** so prescriptions can be filled in both states.',
          '**Ask about mail-order options** that can ship a 90-day supply to a seasonal address.',
          '**Ask about vacation supply overrides** before a long trip.',
        ],
      },
      { type: 'h2', text: 'Splitting Time Between Two States: The Residency Question' },
      {
        type: 'p',
        text: "Medicare Advantage and Part D plans are tied to a permanent address. Moving permanently out of a plan's service area typically opens a Special Enrollment Period to choose new coverage. Spending part of the year elsewhere is different: plans may disenroll members who stay outside the service area for an extended period, often more than six months. Seasonal residents should decide which home is the primary residence and choose coverage that matches it.",
      },
      { type: 'h2', text: 'Pre-Trip Medicare Checklist' },
      {
        type: 'p',
        text: 'Before packing for the season, review:',
      },
      {
        type: 'ul',
        items: [
          'Which doctors and hospitals in the second home state accept the current coverage?',
          'Does the plan include a travel or visitor benefit?',
          'Can prescriptions be filled at pharmacies in both locations?',
          'Is there foreign travel emergency coverage for cruises or international trips?',
          'Is the permanent address on file correct with Medicare and the plan?',
        ],
      },
      { type: 'h2', text: 'Local Help for Palm Beach County Snowbirds and Travelers' },
      {
        type: 'p',
        text: 'Insurance Made Simple is an independent agency serving Delray Beach, Palm Beach Gardens, West Palm Beach, Boynton Beach, and all of Palm Beach County. We compare Original Medicare with Medigap, Medicare Advantage, and Part D options side by side, with a focus on how each one fits a travel-heavy lifestyle. There is no cost for our help.',
      },
      {
        type: 'p',
        text: '**Schedule a free, no-obligation Medicare travel review at www.themedicare-professor.com or call (561) 770-7957.**',
      },
      {
        type: 'related',
        heading: 'Helpful Medicare Professor pages',
        links: [
          { label: 'Resource Hub and checklist downloads', tab: 'resources' },
          { label: 'Turning 65 Medicare checklist', resourceTitle: TURNING_65_CHECKLIST_RESOURCE_TITLE },
          { label: 'Schedule a consultation', href: ZOOM_SCHEDULER_URL, external: true },
          { label: 'About The Medicare Professor', tab: 'about' },
        ],
      },
      {
        type: 'cta',
        heading: 'Schedule a Free Medicare Travel Review',
        text: 'Schedule a free, no-obligation Medicare travel review at **www.themedicare-professor.com** or call **(561) 770-7957**.',
      },
    ],
  },
  {
    slug: '2027-medicare-advantage-open-enrollment-palm-beach-county',
    title:
      '2027 Medicare Advantage Open Enrollment in Palm Beach County: What Beneficiaries Can and Cannot Change (January 1–March 31)',
    seoTitle: '2027 Medicare Advantage Open Enrollment | Palm Beach County',
    description:
      'Already in a Medicare Advantage plan? Learn what Palm Beach County beneficiaries can and cannot change Jan 1–Mar 31, 2027, and when changes start.',
    datePublished: '2026-12-23',
    dateLabel: 'December 23, 2026',
    readTime: '6 min read',
    excerpt:
      'Already enrolled in a Medicare Advantage plan? Here is who can use the January 1–March 31 Medicare Advantage Open Enrollment Period, the one change it allows, and what it does not allow.',
    imageAlt:
      '2027 Medicare Advantage Open Enrollment guide for Palm Beach County beneficiaries from The Medicare Professor',
    blocks: [
      {
        type: 'p',
        text: 'The fall Medicare Open Enrollment Period ended on December 7, and 2027 coverage begins on January 1. For many Palm Beach County beneficiaries, the first doctor visits, prescription refills, and plan statements of the new year are when the real-world details of a 2027 plan start to show. A specialist may have left the network, a preferred pharmacy may charge more, or a copay may look different than expected.',
      },
      {
        type: 'p',
        text: 'For beneficiaries who are already enrolled in a Medicare Advantage plan, there is a second window early in the year: the Medicare Advantage Open Enrollment Period, which runs from January 1 through March 31. It is useful, but it is narrower than the fall window, and the rules are easy to misunderstand. This guide explains, in plain English, who can use it, the one change it allows, what it does not allow, and a few details worth checking before making a switch.',
      },
      { type: 'h2', text: 'Medicare Advantage Open Enrollment vs. Fall Open Enrollment' },
      {
        type: 'p',
        text: 'These two periods are often confused, yet they work very differently.',
      },
      {
        type: 'table',
        headers: [
          'Feature',
          'Fall Open Enrollment (Oct 15–Dec 7)',
          'Medicare Advantage Open Enrollment (Jan 1–Mar 31)',
        ],
        rows: [
          ['Who can use it', 'Everyone with Medicare', 'Only beneficiaries already in a Medicare Advantage plan'],
          ['Number of changes', 'Multiple changes allowed before the deadline', 'Only one change per year'],
          [
            'When the change starts',
            'January 1 of the next year',
            'The first day of the month after the plan receives the request',
          ],
          ['Original Medicare to Medicare Advantage', 'Allowed', 'Not allowed'],
        ],
      },
      {
        type: 'p',
        text: 'In short, the January-to-March window is a chance to adjust a Medicare Advantage choice that is not working out, not a second fall Open Enrollment.',
      },
      { type: 'h2', text: 'Who Qualifies for the January 1–March 31 Window' },
      {
        type: 'p',
        text: 'According to Medicare.gov, the Medicare Advantage Open Enrollment Period is available only to beneficiaries who are already in a Medicare Advantage plan. That includes Medicare Advantage plans with prescription drug coverage and plans without it.',
      },
      {
        type: 'p',
        text: "Beneficiaries with Original Medicare (Part A and Part B), whether or not they also have a Medicare Supplement plan or a standalone Part D drug plan, cannot use this window to make changes. For those households, the next broad opportunity to change plans is generally the fall Open Enrollment Period, unless a Special Enrollment Period applies because of a specific life situation, such as moving outside a plan's service area.",
      },
      { type: 'h2', text: 'The One Change Allowed' },
      {
        type: 'p',
        text: 'Medicare allows only one change each year during this period. For an eligible Medicare Advantage member, that one change can be either:',
      },
      {
        type: 'ul',
        items: [
          'Switch to a different Medicare Advantage plan, with or without drug coverage; or',
          'Drop the Medicare Advantage plan and return to Original Medicare. Beneficiaries who take this route can also join a separate Medicare Part D drug plan.',
        ],
      },
      {
        type: 'p',
        text: 'When a beneficiary returns to Original Medicare and joins a standalone drug plan, there is no need to separately contact the Medicare Advantage plan to leave it. Medicare disenrolls the member from the Medicare Advantage plan automatically once the drug plan enrollment goes through.',
      },
      { type: 'h2', text: 'What This Window Does Not Allow' },
      {
        type: 'p',
        text: 'Beneficiaries with Original Medicare cannot use the January 1–March 31 period to:',
      },
      {
        type: 'ul',
        items: [
          'Switch from Original Medicare to a Medicare Advantage plan',
          'Join a Medicare drug plan',
          'Switch from one Medicare drug plan to another',
        ],
      },
      {
        type: 'p',
        text: 'This is one of the most common points of confusion in January, especially among residents who hear "open enrollment" and assume any kind of change is possible.',
      },
      { type: 'h2', text: 'When a Change Takes Effect' },
      {
        type: 'p',
        text: 'Unlike the fall window, where changes start on January 1, a change made during the Medicare Advantage Open Enrollment Period takes effect on the first day of the month after the plan receives the request:',
      },
      {
        type: 'ul',
        items: [
          'A request received in January starts February 1',
          'A request received in February starts March 1',
          'A request received in March starts April 1',
        ],
      },
      {
        type: 'p',
        text: 'Because only one change is allowed, it helps to review the details carefully before submitting a request rather than switching quickly and discovering a new problem a month later.',
      },
      { type: 'h2', text: 'Before Switching: A Few Details Worth Checking' },
      {
        type: 'p',
        text: '**Doctors and hospitals.** Confirm that preferred physicians, specialists, and hospital systems, such as Baptist Health, Cleveland Clinic, or HCA Florida facilities, are in network for the plan being considered for 2027.',
      },
      {
        type: 'p',
        text: "**Prescriptions and pharmacies.** Check that each medication is on the new plan's 2027 formulary and compare costs at the preferred pharmacy. For 2027, Medicare.gov notes that no Medicare drug plan may have a deductible higher than $700, and yearly out-of-pocket spending on covered Part D drugs is capped at $2,400, after which covered drugs cost nothing for the rest of the calendar year.",
      },
      {
        type: 'p',
        text: "**Out-of-pocket costs.** Look beyond the monthly premium at copays, coinsurance, and the plan's maximum out-of-pocket limit. For context, the standard 2027 Medicare Part B premium is $209.40 per month, and the 2027 Part B deductible is $292.",
      },
      {
        type: 'p',
        text: '**Medicare Supplement (Medigap) availability.** Returning to Original Medicare does not automatically guarantee the ability to buy a Medigap policy without health questions. Outside of certain guaranteed-issue situations, Medigap insurers may use medical underwriting. One important exception: beneficiaries who joined a Medicare Advantage plan for the first time may have a trial right to buy a Medigap policy if they return to Original Medicare within 12 months of joining. Checking Medigap eligibility before leaving a Medicare Advantage plan can prevent an unwelcome surprise.',
      },
      {
        type: 'p',
        text: '**Seasonal residents.** Palm Beach County is home to many residents who spend part of the year in another state. It is worth confirming how a plan handles care outside its service area and whether urgent or emergency care is covered while away.',
      },
      {
        type: 'checklist',
        heading: 'January-to-March Review Checklist',
        items: [
          'Confirm current enrollment is in a Medicare Advantage plan (the window does not apply to Original Medicare)',
          'Review January plan statements, Explanation of Benefits notices, and pharmacy receipts',
          'Check doctors, specialists, and hospitals in the network for 2027',
          'Verify prescriptions on the 2027 formulary and preferred pharmacy pricing',
          'Compare premiums, copays, and out-of-pocket maximums',
          'If considering Original Medicare, check Medicare Supplement eligibility and any trial rights first',
          'Remember: only one change is allowed, and it starts the first of the following month',
        ],
      },
      { type: 'h2', text: 'Local Help for Palm Beach County Beneficiaries' },
      {
        type: 'p',
        text: 'Early-year Medicare decisions can feel rushed, especially when only one change is allowed. As an independent Medicare broker, Jason York, The Medicare Professor with Insurance Made Simple, helps beneficiaries across West Palm Beach, Boynton Beach, Delray Beach, Palm Beach Gardens, and all of Palm Beach County compare 2027 Medicare Advantage and Original Medicare options side by side in plain English, at no extra cost.',
      },
      {
        type: 'p',
        text: 'To review whether a January-to-March change makes sense, visit **www.themedicare-professor.com**, book a time at https://scheduler.zoom.us/medicare-professor, or call Jason York at **(561) 770-7957** for a free, no-obligation consultation.',
      },
      {
        type: 'related',
        heading: 'Helpful Medicare Professor pages',
        links: [
          { label: 'Resource Hub and checklist downloads', tab: 'resources' },
          { label: 'Turning 65 Medicare checklist', resourceTitle: TURNING_65_CHECKLIST_RESOURCE_TITLE },
          { label: 'Schedule a consultation', href: ZOOM_SCHEDULER_URL, external: true },
          { label: 'About The Medicare Professor', tab: 'about' },
        ],
      },
      {
        type: 'cta',
        heading: 'Review a January-to-March Medicare Change',
        text: 'To review whether a January-to-March change makes sense, visit **www.themedicare-professor.com** or call Jason York at **(561) 770-7957** for a free, no-obligation consultation.',
      },
    ],
  },
  {
    slug: 'turning-65-medicare-timeline-working-past-65-palm-beach-county',
    title:
      'Turning 65 in Palm Beach County: The Medicare Timeline and Working Past 65 Guide',
    seoTitle: 'Turning 65 Medicare Timeline & Working Past 65 | Palm Beach',
    description:
      'Approaching 65 in Palm Beach County? Learn the 7-month Medicare enrollment timeline, the 20-employee rule, HSA timing, and local plan options in Boynton & Delray.',
    datePublished: '2026-12-21',
    dateLabel: 'December 21, 2026',
    readTime: '5 min read',
    excerpt:
      'Approaching 65 in Palm Beach County? Learn the 7-month Medicare enrollment timeline, the 20-employee rule, HSA timing, and local plan options in Boynton and Delray.',
    imageAlt:
      'Turning 65 Medicare enrollment timeline guide for Palm Beach County residents from The Medicare Professor',
    blocks: [
      {
        type: 'p',
        text: 'Turning 65 is a milestone that brings plenty of celebration—and a surprising stack of mailers. For residents across Boynton Beach, Delray Beach, West Palm Beach, and Palm Beach Gardens, sorting through Medicare enrollment rules before that 65th birthday can prevent costly lifetime penalties and unexpected gaps in medical coverage.',
      },
      {
        type: 'p',
        text: 'Understanding the enrollment calendar—and how Medicare coordinates with an employer health plan—makes the entire transition far simpler.',
      },
      { type: 'h2', text: 'The 7-Month Initial Enrollment Period (IEP)' },
      {
        type: 'p',
        text: 'Medicare does not use a single enrollment date for everyone. Instead, each person gets a seven-month **Initial Enrollment Period (IEP)** tied to their 65th birthday month:',
      },
      {
        type: 'ul',
        items: [
          '**3 months before** the 65th birthday month',
          '**The birthday month** itself',
          '**3 months after** the 65th birthday month',
        ],
      },
      {
        type: 'p',
        text: '(One helpful detail: when a birthday falls on the very first day of a month, Medicare treats the birthday as occurring in the previous month, shifting the entire seven-month window one month earlier.)',
      },
      {
        type: 'p',
        text: 'Enrolling during the first three months of the window ensures coverage starts on the first day of the 65th birthday month. Waiting until the birthday month or later can still work, and coverage generally begins the first day of the month after signing up. Missing the seven-month window without qualifying employer coverage, however, can mean waiting for the General Enrollment Period (January 1 through March 31) and facing permanent late-enrollment penalties.',
      },
      { type: 'h2', text: 'Working Past 65: The 20-Employee Rule' },
      {
        type: 'p',
        text: "Many Palm Beach County professionals and part-time workers stay employed past 65 or remain covered under a working spouse's group health plan. Whether enrolling in Medicare Part B right away is necessary depends largely on the size of the employer:",
      },
      {
        type: 'ul',
        items: [
          '**20 or more employees:** The employer group plan is generally **primary**, and Medicare is secondary. In this situation, many people delay Medicare Part B (and its monthly premium) without penalty while actively covered through current employment. When that job or group coverage eventually ends, an **8-month Special Enrollment Period** opens to enroll in Part B penalty-free.',
          '**Fewer than 20 employees:** Medicare is generally **primary**, and the small-group plan pays second. Skipping Part B at 65 under a small employer plan can leave major medical claims unpaid and trigger late penalties down the road.',
        ],
      },
      {
        type: 'p',
        text: "COBRA and retiree health plans do **not** count as active-employment coverage for delaying Part B. Confirming creditable drug coverage with the employer's HR department each year is equally important to avoid a Part D penalty later.",
      },
      { type: 'h2', text: 'Watch Out for the HSA 6-Month Rule' },
      {
        type: 'p',
        text: 'Anyone contributing to a Health Savings Account (HSA) through a high-deductible employer plan should pay close attention to timing. Once enrolled in any part of Medicare—including premium-free Part A—IRS rules prohibit new HSA contributions.',
      },
      {
        type: 'p',
        text: 'Because enrolling in Medicare Part A after age 65 can apply retroactively up to six months (though never earlier than the 65th birthday month), workers planning to delay Medicare typically stop HSA contributions **at least six months before** applying for Medicare or Social Security benefits to avoid excess-contribution tax penalties.',
      },
      { type: 'h2', text: 'Comparing Coverage Options Once Parts A and B Are Set' },
      {
        type: 'p',
        text: 'Original Medicare (Part A for hospital care and Part B for outpatient medical care) leaves out prescription drug coverage and does not cap annual out-of-pocket spending. Once Parts A and B are in place, Palm Beach County beneficiaries generally compare two main paths:',
      },
      {
        type: 'ul',
        items: [
          '**Original Medicare + a Medicare Supplement (Medigap) plan + a standalone Part D drug plan:** Popular with residents who want predictable out-of-pocket costs, freedom to see any doctor or hospital nationwide that accepts Medicare, and flexibility for seasonal travel outside Florida.',
          '**Medicare Advantage (Part C):** An all-in-one plan offered by private insurers that bundles Parts A and B—and usually Part D—often with local Palm Beach County provider networks and extra benefits like dental, vision, or hearing allowances.',
        ],
      },
      {
        type: 'p',
        text: 'Neither option is automatically "best" for every household. The right fit depends on preferred local doctors and hospital systems—such as Baptist Health, Cleveland Clinic, or HCA Florida facilities—along with prescription formularies and travel habits.',
      },
      { type: 'h2', text: 'Get Local, Unbiased Guidance in Palm Beach County' },
      {
        type: 'p',
        text: 'Sorting through enrollment windows, employer HR letters, and plan comparisons does not have to feel overwhelming. Working with an independent local broker allows residents across Boynton Beach, Delray Beach, West Palm Beach, Palm Beach Gardens, and all of Palm Beach County to compare multiple Medicare carriers side by side at no extra cost.',
      },
      {
        type: 'related',
        heading: 'Helpful Medicare Professor pages',
        links: [
          { label: 'Resource Hub and checklist downloads', tab: 'resources' },
          { label: 'Turning 65 Medicare checklist', resourceTitle: TURNING_65_CHECKLIST_RESOURCE_TITLE },
          { label: 'Schedule a consultation', href: ZOOM_SCHEDULER_URL, external: true },
          { label: 'About The Medicare Professor', tab: 'about' },
        ],
      },
      {
        type: 'cta',
        heading: 'Review a Personalized Turning 65 Timeline',
        text: 'To review a personalized Turning 65 timeline or compare local Medicare plans, visit **www.themedicare-professor.com** or call Jason York at **(561) 770-7957** for a free, no-obligation consultation.',
      },
    ],
  },
  {
    slug: '2027-medicare-checkup-palm-beach-county',
    title:
      '2027 Medicare Checkup for Palm Beach County Seniors: What Changes Every Year (and How to Compare Plans)',
    seoTitle: '2027 Medicare Checkup for Palm Beach County Seniors',
    description:
      "Plans change every year. Here's what Palm Beach County beneficiaries should review for 2027: plan notices, doctors, prescriptions, costs, and IRMAA.",
    datePublished: '2026-12-19',
    dateLabel: 'December 19, 2026',
    readTime: '6 min read',
    excerpt:
      'Plans change every year. Here is what Palm Beach County beneficiaries should review for 2027: Annual Notice of Change, doctors, prescriptions, costs, IRMAA, and how to compare options.',
    imageAlt:
      '2027 Medicare checkup guide for Palm Beach County seniors from The Medicare Professor',
    blocks: [
      {
        type: 'p',
        text: 'Every fall, Medicare Advantage and Part D prescription drug plans send members an Annual Notice of Change (ANOC) outlining what will be different in the coming year. Premiums, deductibles, copays, doctor and hospital networks, drug formularies, and extra benefits can all shift from one January to the next, even when the plan name stays the same.',
      },
      {
        type: 'p',
        text: 'For seniors across West Palm Beach, Boynton Beach, Delray Beach, Palm Beach Gardens, and the rest of Palm Beach County, a short yearly checkup helps make sure a plan still fits. Here is a plain-English guide to what changes, what to review, and how to compare 2027 options side by side.',
      },
      { type: 'h2', text: 'Why a Yearly Medicare Checkup Matters' },
      {
        type: 'p',
        text: 'A plan that worked well in 2026 may look different in 2027. Common changes include:',
      },
      {
        type: 'ul',
        items: [
          'A higher or lower monthly premium or deductible',
          'A doctor, specialist, or hospital group leaving (or joining) the network',
          'A prescription moving to a different cost tier or needing prior authorization',
          'A preferred pharmacy no longer offering the lowest copays',
          'Changes to dental, vision, hearing, or over-the-counter allowances',
        ],
      },
      {
        type: 'p',
        text: 'Doing nothing is a choice too, but it can mean paying more or losing access to a preferred provider without realizing it until a bill arrives.',
      },
      { type: 'h2', text: 'Step 1: Read the Annual Notice of Change' },
      {
        type: 'p',
        text: 'The ANOC arrives by mail (or electronically, if chosen) each fall. It summarizes 2027 changes in costs and benefits. A few pages deserve extra attention:',
      },
      {
        type: 'ul',
        items: [
          '**Monthly premium and deductibles** for medical and drug coverage',
          '**Copays and coinsurance** for primary care, specialists, urgent care, and hospital stays',
          '**Maximum out-of-pocket limit** for Medicare Advantage plans',
          '**Changes to extra benefits** such as dental, vision, hearing, and fitness',
        ],
      },
      {
        type: 'p',
        text: 'If the notice never arrived or was set aside, the plan can send another copy, and Medicare.gov lists plan details as well.',
      },
      { type: 'h2', text: 'Step 2: Check Doctors and Hospitals in Palm Beach County' },
      {
        type: 'p',
        text: 'Provider networks are local, and they can change every year. Palm Beach County residents often see several health systems and many independent practices, so it pays to confirm:',
      },
      {
        type: 'ul',
        items: [
          'Primary care doctors and specialists are still in network for 2027',
          'Preferred hospitals and outpatient centers remain in network',
          'Any referral or prior authorization rules have changed',
          'For Medicare Supplement (Medigap) members, whether any doctor accepts Medicare assignment',
        ],
      },
      {
        type: 'p',
        text: 'A quick call to each office, asking specifically about the 2027 plan, is the most reliable check.',
      },
      { type: 'h2', text: 'Step 3: Review Prescriptions, Formularies, and Pharmacies' },
      {
        type: 'p',
        text: 'Drug coverage changes are some of the most common, and the most costly when missed.',
      },
      {
        type: 'ul',
        items: [
          "Is each medication still on the plan's 2027 formulary (covered drug list)?",
          'Has any drug moved to a higher tier, or picked up a new prior authorization or quantity limit?',
          'Is the usual pharmacy still a preferred pharmacy, where copays are often lower?',
          'Would mail order lower costs for maintenance medications?',
        ],
      },
      {
        type: 'p',
        text: 'Comparing the same drug list across plans can reveal meaningful differences in yearly costs.',
      },
      { type: 'h2', text: 'Step 4: Know the 2027 Medicare Costs' },
      {
        type: 'p',
        text: 'According to the Centers for Medicare & Medicaid Services (CMS), for 2027:',
      },
      {
        type: 'ul',
        items: [
          'The **standard Part B premium is $209.40 per month** (up from $202.90 in 2026).',
          'The **Part B annual deductible is $292** (up from $283 in 2026).',
          'The **Part A inpatient hospital deductible is $1,776** per benefit period.',
        ],
      },
      {
        type: 'p',
        text: 'Beneficiaries with higher incomes may also pay an Income-Related Monthly Adjustment Amount (IRMAA) on top of the standard Part B and Part D premiums. For 2027, IRMAA begins above **$112,000** in modified adjusted gross income for single filers and above **$224,000** for married couples filing jointly, generally based on the 2025 tax return. IRMAA is based on income from two years earlier, and certain life-changing events, such as retirement or the loss of a spouse, may qualify for an appeal.',
      },
      { type: 'h2', text: 'Step 5: Compare 2027 Plans Side by Side' },
      {
        type: 'p',
        text: 'The Annual Enrollment Period runs from **October 15 to December 7** each year, with changes taking effect January 1. That fall window is the main time for a yearly plan review. After January 1, the **Medicare Advantage Open Enrollment Period** runs from **January 1 to March 31**, when a person already enrolled in a Medicare Advantage plan can switch to another Medicare Advantage plan or return to Original Medicare. A side-by-side comparison looks at the full picture, not just the premium:',
      },
      {
        type: 'table',
        headers: ['What to compare', 'Why it matters'],
        rows: [
          ['Monthly premium', 'Only one part of total yearly cost'],
          ['Deductibles, copays, out-of-pocket max', 'Drives costs when care is needed'],
          ['Doctor and hospital network', 'Keeps preferred local providers'],
          ['Drug formulary and pharmacy', 'Affects prescription costs'],
          ['Extra benefits', 'Dental, vision, hearing, and more'],
          ['Plan type and travel needs', 'HMO vs. PPO vs. Medicare Supplement'],
        ],
      },
      {
        type: 'checklist',
        heading: 'Quick Yearly Review Checklist',
        items: [
          'Read the Annual Notice of Change',
          'Confirm doctors, specialists, and hospitals for 2027',
          'Check each prescription on the 2027 formulary',
          'Verify the preferred pharmacy status',
          'Review premiums, deductibles, and out-of-pocket limits',
          'Note any income changes that could affect IRMAA',
          'Compare alternatives during the October 15–December 7 Annual Enrollment Period, or during the January 1–March 31 Medicare Advantage Open Enrollment Period',
        ],
      },
      {
        type: 'related',
        heading: 'Helpful Medicare Professor pages',
        links: [
          { label: 'Resource Hub and checklist downloads', tab: 'resources' },
          { label: 'Turning 65 Medicare checklist', resourceTitle: TURNING_65_CHECKLIST_RESOURCE_TITLE },
          { label: 'Schedule a consultation', href: ZOOM_SCHEDULER_URL, external: true },
          { label: 'About The Medicare Professor', tab: 'about' },
        ],
      },
      {
        type: 'cta',
        heading: 'Get a Free Side-by-Side 2027 Comparison',
        text: 'Jason York, The Medicare Professor with Insurance Made Simple, helps Palm Beach County residents review Medicare options in plain English. For a free side-by-side comparison of 2027 plans, visit **www.themedicare-professor.com** or call **(561) 770-7957**.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const normalized = slug.trim().toLowerCase();
  return BLOG_POSTS.find((post) => post.slug === normalized);
}

export function blogPostPath(slug: string): string {
  return `/blog/${slug}`;
}

export function blogPostCanonicalUrl(slug: string): string {
  return `${BLOG_SITE_ORIGIN}${blogPostPath(slug)}`;
}

export function blogIndexCanonicalUrl(): string {
  return `${BLOG_SITE_ORIGIN}/blog`;
}
