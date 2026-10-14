import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, Share2, Eye, Camera, UserCheck, Download } from 'lucide-react';

export const DiagnosisResultScreen: React.FC = () => {
  const { navigateTo, goBack } = useAppState();

  return (
    <div className="min-h-full bg-slate-50 pb-16 text-slate-900">
      {/* Top Bar */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between sticky top-0 bg-slate-50/90 backdrop-blur-md z-20">
        <button
          onClick={goBack}
          className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-extrabold text-slate-900">
          Diagnosis Result
        </h1>
        <button
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: 'Maize Lethal Necrosis Diagnosis', text: 'Diagnosis report from Farmers AI' });
            } else {
              alert('Report link copied to clipboard!');
            }
          }}
          className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all"
        >
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 space-y-4">
        {/* Main Crop Diagnosis Banner Card */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
          {/* Top Hero Photo */}
          <div className="relative h-64 overflow-hidden">
            <img
              src="/assets/mln_leaf_hero.png"
              alt="Maize Lethal Necrosis"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="bg-[#dc2626] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                HIGH ALERT
              </span>
              <span className="bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                MAIZE CROP
              </span>
            </div>

            {/* Heading */}
            <div className="absolute bottom-4 left-4 right-4">
              <h2 className="text-2xl font-black text-white leading-tight">
                Maize Lethal <br />
                Necrosis
              </h2>
            </div>
          </div>

          {/* Detected Symptoms Section */}
          <div className="p-4 pt-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-2.5">
              <Eye className="w-4 h-4 text-amber-600" />
              <span>Detected Symptoms</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium">
                Yellowing from leaf margins
              </span>
              <span className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium">
                Stunted growth
              </span>
              <span className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium">
                Drying of the cob
              </span>
            </div>
          </div>
        </div>

        {/* Immediate Actions Card */}
        <div className="bg-[#14532d] text-white rounded-3xl p-5 shadow-lg shadow-emerald-950/20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center">
              <span className="text-emerald-300 font-bold text-sm">✚</span>
            </div>
            <h3 className="font-bold text-base text-white">
              Immediate Actions
            </h3>
          </div>

          <div className="space-y-4">
            {/* Step 1 */}
            <div className="flex items-start gap-3.5">
              <div className="w-6 h-6 rounded-full bg-[#1b6a3b] text-emerald-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                1
              </div>
              <p className="text-xs text-emerald-50 leading-relaxed">
                Uproot and <strong className="font-bold text-white">burn</strong> all affected plants immediately to prevent the virus from spreading.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-3.5">
              <div className="w-6 h-6 rounded-full bg-[#1b6a3b] text-emerald-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                2
              </div>
              <p className="text-xs text-emerald-50 leading-relaxed">
                Control insect vectors like thrips and aphids using <strong className="font-bold text-white">Neem oil</strong> or recommended sprays.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-3.5">
              <div className="w-6 h-6 rounded-full bg-[#1b6a3b] text-emerald-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                3
              </div>
              <p className="text-xs text-emerald-50 leading-relaxed">
                Practise crop rotation. Do not plant maize in this field for at least two seasons.
              </p>
            </div>
          </div>

          <button
            onClick={() => navigateTo('chat')}
            className="mt-6 w-full bg-white text-[#14532d] py-3.5 rounded-2xl font-bold text-xs shadow-md hover:bg-emerald-50 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Full Guide</span>
          </button>
        </div>

        {/* Not Satisfied / Expert Fallback Card */}
        <div className="bg-[#fffbeb] border border-amber-200/80 rounded-3xl p-5 shadow-sm">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-amber-200/60 flex items-center justify-center text-amber-800 font-bold text-lg shrink-0">
              ?
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 leading-snug">
                Not satisfied with the result?
              </h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                AI results can vary based on photo quality and lighting conditions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigateTo('camera_scan')}
              className="bg-white border border-amber-300 text-amber-800 py-3 rounded-2xl font-bold text-xs hover:bg-amber-50 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Camera className="w-4 h-4 text-amber-700" />
              <span>Retake Photo</span>
            </button>

            <button
              onClick={() => navigateTo('chat')}
              className="bg-[#c2410c] hover:bg-[#9a3412] text-white py-3 rounded-2xl font-bold text-xs shadow-md shadow-orange-900/10 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <UserCheck className="w-4 h-4" />
              <span>Ask an Expert</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
