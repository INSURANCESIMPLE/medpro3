import React, { useLayoutEffect } from 'react';
import {
  PRIVACY_POLICY_DESCRIPTION,
  PRIVACY_POLICY_DISCLAIMER,
  PRIVACY_POLICY_DOCUMENT_TITLE,
  PRIVACY_POLICY_HEADING,
  PRIVACY_POLICY_INTRO,
  PRIVACY_POLICY_SECTIONS,
  SITE_DEFAULT_TITLE,
} from '../privacyPolicyContent';

export const PrivacyPolicyPage: React.FC = () => {
  useLayoutEffect(() => {
    document.title = PRIVACY_POLICY_DOCUMENT_TITLE;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const created = !meta;
    const previousDescription = meta?.getAttribute('content') ?? null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', PRIVACY_POLICY_DESCRIPTION);

    return () => {
      document.title = SITE_DEFAULT_TITLE;
      if (
        created ||
        previousDescription == null ||
        previousDescription === PRIVACY_POLICY_DESCRIPTION
      ) {
        meta?.remove();
      } else {
        meta?.setAttribute('content', previousDescription);
      }
    };
  }, []);

  return (
    <article
      id="privacy-policy"
      className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl"
    >
      <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
        {PRIVACY_POLICY_HEADING}
      </h1>

      <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
        <p>{PRIVACY_POLICY_INTRO}</p>

        {PRIVACY_POLICY_SECTIONS.map((section) => (
          <p key={section.label}>
            <strong className="font-extrabold text-slate-900">{section.label}</strong>{' '}
            {section.body}
          </p>
        ))}

        <p className="text-sm text-slate-500 border-t border-slate-200 pt-4">
          {PRIVACY_POLICY_DISCLAIMER}
        </p>
      </div>
    </article>
  );
};
