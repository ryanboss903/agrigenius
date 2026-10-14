import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, Headphones, MessageSquare, Phone, ShieldAlert, ChevronRight } from 'lucide-react';

export const HelpSafetyScreen: React.FC = () => {
  const { goBack, navigateTo } = useAppState();

  return (
    <div className="min-h-full bg-slate-50 pb-12 p-6 flex flex-col justify-between text-slate-900">
      <div>
        {/* Top Header */}
        <div className="flex items-center mb-6 pt-1">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-extrabold text-slate-900 ml-4">
            Help & Safety
          </h1>
        </div>

        {/* Section 1: Expert Support */}
        <div className="mb-6">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3 px-1">
            EXPERT SUPPORT
          </span>

          <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center relative overflow-hidden">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#134e36] flex items-center justify-center mb-3">
              <Headphones className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-2">
              How can we help?
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs mb-6">
              Our agricultural experts are online from 8AM to 6PM daily to assist you with farm or app issues.
            </p>

            <div className="w-full space-y-3">
              <button
                onClick={() => navigateTo('chat')}
                className="w-full bg-[#134e36] hover:bg-[#0f3e2b] text-white py-3.5 rounded-2xl font-bold text-xs shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Live Chat Support</span>
              </button>

              <button
                onClick={() => alert('Calling toll-free hotline: 0800-720-333 (Kenya Ministry of Agriculture Partner Desk)')}
                className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-[#134e36] py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call Support Line</span>
              </button>
            </div>
          </div>
        </div>

        {/* Section 2: Community Safety */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              COMMUNITY SAFETY
            </span>
            <button
              onClick={() => navigateTo('market_safety')}
              className="text-[10px] font-bold text-[#c2410c] uppercase hover:underline"
            >
              Urgent Actions
            </button>
          </div>

          <div className="bg-rose-50/70 border border-rose-100 rounded-[32px] p-5">
            <div className="flex items-start gap-3.5 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-900">
                  Report or Block
                </h4>
                <p className="text-xs text-rose-950/80 leading-relaxed mt-0.5">
                  Encounters with fraudulent buyers or offensive content should be reported immediately.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigateTo('market_safety')}
              className="w-full bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 py-3 rounded-2xl font-bold text-xs shadow-sm active:scale-95 transition-all"
            >
              Report Listing or User
            </button>
          </div>
        </div>

        {/* Section 3: Common Topics */}
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3 px-1">
            COMMON TOPICS
          </span>

          <div className="bg-white rounded-3xl border border-slate-100 divide-y divide-slate-100 overflow-hidden shadow-sm">
            <button
              onClick={() => navigateTo('support_center')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 text-xs font-bold text-slate-800"
            >
              <span>How to list produce?</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => navigateTo('support_center')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 text-xs font-bold text-slate-800"
            >
              <span>Safe payment methods</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => navigateTo('support_center')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 text-xs font-bold text-slate-800"
            >
              <span>Disease scan accuracy</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Version Footer */}
      <div className="text-center pt-8">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
          FARMERS AI V2.4.0
        </span>
      </div>
    </div>
  );
};
