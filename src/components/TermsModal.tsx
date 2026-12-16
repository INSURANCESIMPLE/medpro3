import React from 'react';
import { FileText } from 'lucide-react';
import { TERMS_SECTIONS } from '../termsContent';

export const TermsModal: React.FC = () => {
  return (
    <div className="w-full max-w-3xl mx-auto animate-in fade-in duration-200" aria-labelledby="terms-of-service-title">
      <div
        className="w-full rounded-2xl sm:rounded-3xl border border-slate-700 bg-slate-950 text-slate-200 shadow-2xl relative"
      >
        <div className="sticky top-0 z-10 rounded-t-2xl sm:rounded-t-3xl border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-indigo-200">
              <FileText className="w-3 h-3" />
              Site Terms
            </span>
          </div>

          <h2 id="terms-of-service-title" className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Terms of Service
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            These terms govern your use of the Medicare Professor website, tools, educational content, and consultation request features.
          </p>
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <div className="rounded-2xl border border-indigo-900/60 bg-indigo-950/30 p-4 text-sm leading-relaxed text-indigo-50">
            By accessing or using this website, you agree to these Terms of Service. If you do not agree, please discontinue use of the site.
            https://www.medicare-professor.com/privacy-policy
            for help email support@medicare-professor.com
          </div>

          {TERMS_SECTIONS.map((section) => (
            <section key={section.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <h3 className="text-base font-extrabold text-white">{section.title}</h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300">{section.body}</p>
            </section>
          ))}

          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="text-base font-extrabold text-white">Updates to These Terms</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
