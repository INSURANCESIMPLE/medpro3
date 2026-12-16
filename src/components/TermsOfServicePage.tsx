import React, { useLayoutEffect } from 'react';
import { SITE_DEFAULT_TITLE } from '../privacyPolicyContent';
import { TERMS_DESCRIPTION, TERMS_DOCUMENT_TITLE, TERMS_SECTIONS } from '../termsContent';

export const TermsOfServicePage: React.FC = () => {
  useLayoutEffect(() => {
    document.title = TERMS_DOCUMENT_TITLE;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const created = !meta;
    const previousDescription = meta?.getAttribute('content') ?? null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', TERMS_DESCRIPTION);

    return () => {
      document.title = SITE_DEFAULT_TITLE;
      if (created || previousDescription == null || previousDescription === TERMS_DESCRIPTION) {
        meta?.remove();
      } else {
        meta?.setAttribute('content', previousDescription);
      }
    };
  }, []);

  return (
    <article
      id="terms-of-service"
      className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl"
    >
      <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">Terms of Service</h1>

      <div className="mt-6 space-y-6 text-sm sm:text-base leading-relaxed text-slate-700">
        {TERMS_SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">{section.title}</h2>
            <p className="mt-2 whitespace-pre-line">{section.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
};
