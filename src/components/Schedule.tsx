import React from 'react';
import { Calendar, Phone, ShieldCheck, Clock, CheckCircle2, ExternalLink } from 'lucide-react';
import { ZOOM_SCHEDULER_LINK_PROPS } from '../data/scheduling';

interface ScheduleProps {
  onOpenAdvisorModal?: () => void;
}

export const Schedule: React.FC<ScheduleProps> = ({ onOpenAdvisorModal }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-10 rounded-2xl sm:rounded-3xl shadow-xl border border-blue-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-950" />
              100% Free Senior Guidance
            </span>
            <span className="bg-blue-800/80 text-blue-200 text-xs px-3 py-1 rounded-full font-semibold border border-blue-700/60 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              Zoom Scheduler
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Schedule Your Consultation
          </h1>

          <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-2xl">
            Choose a time on the Zoom scheduler for an independent, no-pressure Medicare review with licensed advisor Jason York. Doctors, prescriptions, and out-of-pocket costs can be reviewed at zero charge.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              {...ZOOM_SCHEDULER_LINK_PROPS}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm px-5 py-2.5 rounded-xl transition-all shadow-md hover:shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Open Zoom Scheduler</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href="tel:5617707957"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm px-5 py-2.5 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <Phone className="w-4 h-4 text-slate-950" />
              <span>Prefer to Call Right Now? (561) 770-7957</span>
            </a>

            {onOpenAdvisorModal && (
              <button
                onClick={onOpenAdvisorModal}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-colors border border-white/20 cursor-pointer"
              >
                <span>Request a Callback Instead</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-blue-200 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Zero Sales Pressure Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Medigap & Advantage Comparison</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>2027 CMS Late Penalty Prevention</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
