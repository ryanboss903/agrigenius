import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, Download, ChevronRight, Clock } from 'lucide-react';
import { BottomNav } from '../../components/Navigation/BottomNav';

export const ScanHistoryScreen: React.FC = () => {
  const { navigateTo, goBack } = useAppState();

  const handleOpenScan = (scanId: string) => {
    if (scanId === 'scan-1') {
      navigateTo('diagnosis_result');
    } else {
      navigateTo('diagnosis_result');
    }
  };

  return (
    <div className="min-h-full bg-slate-50 pb-24 text-slate-900">
      {/* Top Bar */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between sticky top-0 bg-slate-50/90 backdrop-blur-md z-20">
        <button
          onClick={goBack}
          className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-extrabold text-[#134e36] tracking-tight">
          Scan History
        </h1>
        <button
          onClick={() => alert('Exporting scan reports as CSV...')}
          className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all"
        >
          <Download className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 space-y-5 pt-1">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* Total Scans */}
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-3xl p-4 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              TOTAL SCANS
            </span>
            <div className="text-3xl font-black text-[#134e36] mt-1">
              24
            </div>
          </div>

          {/* Alerts Found */}
          <div className="bg-orange-50/50 border border-orange-100 rounded-3xl p-4 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              ALERTS FOUND
            </span>
            <div className="text-3xl font-black text-[#c2410c] mt-1">
              8
            </div>
          </div>
        </div>

        {/* Section: THIS MONTH */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 px-1">
            THIS MONTH
          </h3>

          <div className="space-y-3">
            {/* Scan 1: MLN */}
            <div
              onClick={() => handleOpenScan('scan-1')}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center gap-3.5 cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
            >
              <img
                src="/assets/scan_mln.png"
                alt="Maize Lethal Necrosis"
                className="w-16 h-16 rounded-2xl object-cover shrink-0"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-sm text-slate-900 truncate">
                    Maize Lethal Necrosis
                  </h4>
                  <span className="bg-red-100 text-red-700 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                    CRITICAL
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>2 days ago · Karatina Farm</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                    CROP: MAIZE
                  </span>
                  <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                    92% ACCURACY
                  </span>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </div>

            {/* Scan 2: Healthy Crop */}
            <div
              onClick={() => handleOpenScan('scan-2')}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center gap-3.5 cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
            >
              <img
                src="/assets/scan_coffee.png"
                alt="Healthy Crop"
                className="w-16 h-16 rounded-2xl object-cover shrink-0"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-sm text-slate-900 truncate">
                    Healthy Crop
                  </h4>
                  <span className="bg-emerald-100 text-emerald-800 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                    SAFE
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>5 days ago · Nyeri Farm</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                    CROP: COFFEE
                  </span>
                  <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                    98% ACCURACY
                  </span>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </div>
          </div>
        </div>

        {/* Section: LAST MONTH */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 px-1">
            LAST MONTH
          </h3>

          <div className="space-y-3">
            {/* Scan 3: Early Blight */}
            <div
              onClick={() => handleOpenScan('scan-3')}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center gap-3.5 cursor-pointer hover:border-slate-200 transition-all active:scale-[0.99]"
            >
              <img
                src="/assets/scan_blight.png"
                alt="Early Blight"
                className="w-16 h-16 rounded-2xl object-cover shrink-0"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-sm text-slate-900 truncate">
                    Early Blight
                  </h4>
                  <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                    WARNING
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>3 weeks ago</span>
                </div>

                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                  CROP: TOMATO
                </span>
              </div>

              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </div>

            {/* Scan 4: Bacterial Wilt */}
            <div
              onClick={() => handleOpenScan('scan-4')}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center gap-3.5 cursor-pointer hover:border-slate-200 transition-all active:scale-[0.99]"
            >
              <img
                src="/assets/scan_wilt.png"
                alt="Bacterial Wilt"
                className="w-16 h-16 rounded-2xl object-cover shrink-0"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-sm text-slate-900 truncate">
                    Bacterial Wilt
                  </h4>
                  <span className="bg-red-100 text-red-700 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                    CRITICAL
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  <span>1 month ago</span>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
