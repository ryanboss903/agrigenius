import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { X, Zap, HelpCircle, Search, Image as ImageIcon, History, Loader2 } from 'lucide-react';

export const CameraScanScreen: React.FC = () => {
  const { navigateTo, goBack } = useAppState();
  const [showPoorFocus, setShowPoorFocus] = useState(true);
  const [isFlashOn, setIsFlashOn] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const handleCapture = () => {
    setIsScanning(true);
    // Simulate on-device MobileNetV3 + YOLO inference delay
    setTimeout(() => {
      setIsScanning(false);
      navigateTo('diagnosis_result');
    }, 900);
  };

  return (
    <div className="relative h-full min-h-[640px] bg-black text-white flex flex-col justify-between overflow-hidden select-none">
      {/* Background Viewfinder Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/leaf_viewfinder.png"
          alt="Leaf Viewfinder"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Top Action Bar */}
      <div className="relative z-10 p-5 flex items-center justify-between">
        <button
          onClick={goBack}
          className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/90 hover:bg-black/60 active:scale-95 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFlashOn(!isFlashOn)}
            className={`w-11 h-11 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
              isFlashOn
                ? 'bg-amber-400 text-slate-900 shadow-lg shadow-amber-400/30'
                : 'bg-black/40 text-white/90 hover:bg-black/60'
            }`}
          >
            <Zap className="w-5 h-5 fill-current" />
          </button>

          <button
            onClick={() => navigateTo('help_safety')}
            className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/90 hover:bg-black/60 active:scale-95 transition-all"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center Target Box / Brackets */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8">
        <div className="relative w-64 h-72">
          {/* Top-Left Bracket */}
          <div className="absolute -top-1 -left-1 w-12 h-12 border-t-4 border-l-4 border-amber-600 rounded-tl-2xl" />
          {/* Top-Right Bracket */}
          <div className="absolute -top-1 -right-1 w-12 h-12 border-t-4 border-r-4 border-amber-600 rounded-tr-2xl" />
          {/* Bottom-Left Bracket */}
          <div className="absolute -bottom-1 -left-1 w-12 h-12 border-b-4 border-l-4 border-amber-600 rounded-bl-2xl" />
          {/* Bottom-Right Bracket */}
          <div className="absolute -bottom-1 -right-1 w-12 h-12 border-b-4 border-r-4 border-amber-600 rounded-br-2xl" />

          {/* Scanning line animation if active */}
          {isScanning && (
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-pulse translate-y-36" />
          )}
        </div>

        {/* Quality Gate / "Poor Focus Detected" Banner */}
        {showPoorFocus && (
          <div
            onClick={() => setShowPoorFocus(false)}
            className="mt-6 bg-[#8c3e0e]/95 backdrop-blur-md border border-amber-500/40 rounded-3xl p-4 flex items-center gap-3.5 max-w-xs shadow-xl cursor-pointer hover:bg-[#8c3e0e] transition-all"
            title="Click to toggle warning"
          >
            <div className="w-10 h-10 rounded-2xl bg-black/20 flex items-center justify-center text-amber-200 shrink-0">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white leading-tight">
                Poor focus detected
              </h4>
              <p className="text-[11px] text-amber-100/90 mt-0.5 leading-snug">
                Please move closer to the leaf and hold steady.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Shutter Controls */}
      <div className="relative z-10 bg-gradient-to-t from-black via-black/80 to-transparent pt-4 pb-8 px-6">
        <div className="flex items-center justify-around mb-6">
          {/* Gallery Button */}
          <button
            onClick={handleCapture}
            className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white/90 hover:bg-white/20 active:scale-95 transition-all"
            title="Upload from gallery"
          >
            <ImageIcon className="w-6 h-6" />
          </button>

          {/* Shutter Button */}
          <button
            onClick={handleCapture}
            disabled={isScanning}
            className="relative w-20 h-20 rounded-full border-4 border-white/80 p-1 flex items-center justify-center active:scale-95 transition-all group"
          >
            <div className="w-full h-full rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center">
              {isScanning ? (
                <Loader2 className="w-8 h-8 text-emerald-800 animate-spin" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-slate-300/40" />
              )}
            </div>
          </button>

          {/* History Button */}
          <button
            onClick={() => navigateTo('scan_history')}
            className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white/90 hover:bg-white/20 active:scale-95 transition-all"
            title="Scan History"
          >
            <History className="w-6 h-6" />
          </button>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center justify-center gap-8 text-xs font-bold tracking-wider uppercase">
          <button className="text-amber-500 pb-1 border-b-2 border-amber-500">
            AI SCAN
          </button>
          <button
            onClick={() => navigateTo('chat')}
            className="text-white/60 hover:text-white pb-1"
          >
            MANUAL INFO
          </button>
        </div>
      </div>
    </div>
  );
};
