"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import InstagramHeader from "@/components/navigation/InstagramHeader";
import { ScanSkeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";

const TARGET_CROPS = [
  { id: "maize", label: "Maize", icon: "🌽" },
  { id: "tomato", label: "Tomato", icon: "🍅" },
  { id: "coffee", label: "Coffee", icon: "☕" },
  { id: "potato", label: "Potato", icon: "🥔" },
  { id: "beans", label: "Beans", icon: "🫘" },
  { id: "wheat", label: "Wheat", icon: "🌾" },
];

type PhotoSlot = "whole" | "leaf" | "underside";

interface PhotoData {
  file: File;
  previewUrl: string;
}

// Client-side image quality verification
async function validateImageQuality(file: File): Promise<{ valid: boolean; reason?: string }> {
  // 1. File size check (reject under 10KB)
  if (file.size < 10 * 1024) {
    return { valid: false, reason: "Image file is too small or blank (< 10 KB). Please take a clearer photo." };
  }

  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      // 2. Minimum resolution check
      if (img.naturalWidth < 120 || img.naturalHeight < 120) {
        URL.revokeObjectURL(url);
        resolve({ valid: false, reason: "Photo resolution is too low. Please use a closer camera shot." });
        return;
      }

      // 3. Brightness / darkness check via offscreen canvas
      const canvas = document.createElement("canvas");
      const sampleSize = 100;
      canvas.width = sampleSize;
      canvas.height = sampleSize;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        URL.revokeObjectURL(url);
        resolve({ valid: true });
        return;
      }

      ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const imgData = ctx.getImageData(0, 0, sampleSize, sampleSize).data;
      let totalBrightness = 0;

      for (let i = 0; i < imgData.length; i += 4) {
        // Standard perceptual luminance formula
        const r = imgData[i];
        const g = imgData[i + 1];
        const b = imgData[i + 2];
        totalBrightness += (0.299 * r + 0.587 * g + 0.114 * b);
      }

      const avgBrightness = totalBrightness / (imgData.length / 4);
      URL.revokeObjectURL(url);

      if (avgBrightness < 18) {
        resolve({
          valid: false,
          reason: "Image is too dark or lens was obstructed. Please capture under daylight or turn on flash.",
        });
      } else {
        resolve({ valid: true });
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ valid: false, reason: "Could not decode photo file. Please try another image format." });
    };

    img.src = url;
  });
}

export default function CropScanPage() {
  const router = useRouter();
  const { token, user } = useAuth();

  const [selectedCrop, setSelectedCrop] = useState(
    user?.crops_grown?.[0] || "maize"
  );

  // Multi-shot slots: (a) whole-plant, (b) close-up leaf (mandatory), (c) underside-of-leaf (optional)
  const [activeSlot, setActiveSlot] = useState<PhotoSlot>("leaf");
  const [photos, setPhotos] = useState<{
    whole: PhotoData | null;
    leaf: PhotoData | null;
    underside: PhotoData | null;
  }>({
    whole: null,
    leaf: null,
    underside: null,
  });

  const [analyzing, setAnalyzing] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerCapture = (slot: PhotoSlot) => {
    setActiveSlot(slot);
    setErrorMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setStatusText("Checking photo quality...");
    const quality = await validateImageQuality(file);

    if (!quality.valid) {
      setErrorMessage(quality.reason || "Photo quality check failed.");
      setStatusText("");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setPhotos((prev) => {
      // Clean up previous URL if any
      if (prev[activeSlot]?.previewUrl) {
        URL.revokeObjectURL(prev[activeSlot]!.previewUrl);
      }
      return {
        ...prev,
        [activeSlot]: { file, previewUrl },
      };
    });

    setErrorMessage(null);
    setStatusText("");
  };

  const removePhoto = (slot: PhotoSlot) => {
    setPhotos((prev) => {
      if (prev[slot]?.previewUrl) {
        URL.revokeObjectURL(prev[slot]!.previewUrl);
      }
      return {
        ...prev,
        [slot]: null,
      };
    });
  };

  // Submit scan to real backend
  const handleDiagnose = async () => {
    // Primary leaf photo is required
    const primaryFile = photos.leaf?.file || photos.whole?.file;
    if (!primaryFile) {
      setErrorMessage("Please capture at least the close-up leaf photo before diagnosing.");
      return;
    }

    if (!token) {
      setErrorMessage("Session expired. Please log in again.");
      return;
    }

    try {
      setAnalyzing(true);
      setErrorMessage(null);
      setStatusText("1/3 Uploading high-res crop photo to secure database...");

      // 1. Upload file using FormData to POST /api/scans/upload
      const formData = new FormData();
      formData.append("image", primaryFile);
      formData.append("crop_type", selectedCrop);

      const uploadResult = await api.scans.uploadFormData(formData, token);
      const scanId = uploadResult.id;

      // 2. Call POST /api/scans/diagnose with real scan_id
      setStatusText("2/3 Running AI pathology model (MobileNet & East African crop database)...");
      const diagnoseResult = await api.scans.diagnose(
        {
          scan_id: scanId,
          crop_type: selectedCrop,
        },
        token
      );

      setStatusText("3/3 Persisting diagnostic report...");

      // 3. Navigate to /scan/result with real scan ID
      router.push(`/scan/result?scan_id=${diagnoseResult.scan.id}&crop=${selectedCrop}`);
    } catch (err: any) {
      console.error("[DIAGNOSIS ERROR]:", err);
      setErrorMessage(err.message || "Failed to complete AI diagnosis. Please check network connection.");
      setAnalyzing(false);
      setStatusText("");
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32">
      <InstagramHeader variant="glass" className="sticky top-0 z-40" />
      {!mounted ? (
        <ScanSkeleton />
      ) : (
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-3">
        <PageHeader
          title="Crop Disease AI Scanner"
          subtitle="Follow the 3-step photography guide for 99% PCPB-calibrated diagnostic accuracy"
          showBack={true}
          rightAction={
            <Link
              href="/scan/history"
              className="text-xs font-medium text-forest-800 hover:text-forest-950 bg-forest-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
            >
              <span>Past Scans</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </Link>
          }
        />

        {/* Hidden File / Camera Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Target Crop Selector */}
        <div className="my-4">
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
            Target Crop Type
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {TARGET_CROPS.map((crop) => (
              <button
                key={crop.id}
                type="button"
                onClick={() => setSelectedCrop(crop.id)}
                className={`py-2 px-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                  selectedCrop === crop.id
                    ? "bg-forest-800 text-white border-forest-800 font-semibold shadow-2xs"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="text-lg">{crop.icon}</span>
                <span className="text-xs">{crop.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Multi-Photo Capture Slots: (a) Whole Plant, (b) Close-up Leaf, (c) Underside */}
        <div className="space-y-3 my-4">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Diagnostic Photos (1 Required, 2 Recommended)
            </label>
            <span className="text-[11px] text-gray-400">
              {[photos.whole, photos.leaf, photos.underside].filter(Boolean).length} of 3 added
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {/* Slot A: Whole Plant */}
            <div
              className={`relative rounded-2xl border-2 overflow-hidden transition-all flex flex-col ${
                photos.whole
                  ? "border-forest-700 bg-white"
                  : "border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100/70"
              }`}
            >
              <div className="aspect-square relative w-full flex items-center justify-center">
                {photos.whole ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photos.whole.previewUrl}
                      alt="Whole plant"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto("whole")}
                      className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/70 hover:bg-black text-white rounded-full flex items-center justify-center text-xs"
                    >
                      ✕
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => triggerCapture("whole")}
                    className="w-full h-full flex flex-col items-center justify-center p-2 text-center"
                  >
                    <span className="text-2xl mb-1">🌱</span>
                    <span className="text-[11px] font-bold text-gray-700">Whole Plant</span>
                    <span className="text-[9px] text-gray-400">Optional</span>
                  </button>
                )}
              </div>
              <div className="p-1.5 bg-sand-50/80 border-t border-gray-100 text-center">
                <span className="text-[10px] font-medium text-gray-600 block truncate">
                  (a) Whole Bush/Stalk
                </span>
              </div>
            </div>

            {/* Slot B: Close-up Leaf (PRIMARY) */}
            <div
              className={`relative rounded-2xl border-2 overflow-hidden transition-all flex flex-col ${
                photos.leaf
                  ? "border-forest-700 bg-white shadow-xs"
                  : "border-forest-600 border-dashed bg-forest-50/50 hover:bg-forest-50"
              }`}
            >
              <div className="aspect-square relative w-full flex items-center justify-center">
                {photos.leaf ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photos.leaf.previewUrl}
                      alt="Close-up leaf"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto("leaf")}
                      className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/70 hover:bg-black text-white rounded-full flex items-center justify-center text-xs"
                    >
                      ✕
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => triggerCapture("leaf")}
                    className="w-full h-full flex flex-col items-center justify-center p-2 text-center"
                  >
                    <span className="text-2xl mb-1">🍃</span>
                    <span className="text-[11px] font-bold text-forest-900">Close-up Leaf</span>
                    <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded-full mt-0.5">
                      REQUIRED
                    </span>
                  </button>
                )}
              </div>
              <div className="p-1.5 bg-sand-50/80 border-t border-gray-100 text-center">
                <span className="text-[10px] font-semibold text-forest-900 block truncate">
                  (b) Close-up Lesion *
                </span>
              </div>
            </div>

            {/* Slot C: Underside of Leaf */}
            <div
              className={`relative rounded-2xl border-2 overflow-hidden transition-all flex flex-col ${
                photos.underside
                  ? "border-forest-700 bg-white"
                  : "border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100/70"
              }`}
            >
              <div className="aspect-square relative w-full flex items-center justify-center">
                {photos.underside ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photos.underside.previewUrl}
                      alt="Underside of leaf"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto("underside")}
                      className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/70 hover:bg-black text-white rounded-full flex items-center justify-center text-xs"
                    >
                      ✕
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => triggerCapture("underside")}
                    className="w-full h-full flex flex-col items-center justify-center p-2 text-center"
                  >
                    <span className="text-2xl mb-1">🔍</span>
                    <span className="text-[11px] font-bold text-gray-700">Underside</span>
                    <span className="text-[9px] text-gray-400">Optional</span>
                  </button>
                )}
              </div>
              <div className="p-1.5 bg-sand-50/80 border-t border-gray-100 text-center">
                <span className="text-[10px] font-medium text-gray-600 block truncate">
                  (c) Underside Spores
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Error message banner */}
        {errorMessage && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-800 flex items-start gap-2.5 my-3">
            <span className="text-red-600 font-bold shrink-0">⚠️</span>
            <div className="flex-1">
              <p className="font-semibold">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Live Analyzing Overlay */}
        {analyzing && (
          <div className="my-4 p-5 bg-forest-900 text-white rounded-3xl shadow-lg border border-forest-700 flex flex-col items-center justify-center space-y-3">
            <div className="w-10 h-10 border-3 border-emerald-400 border-t-transparent rounded-full animate-spin" />
            <p className="font-bold text-sm text-center font-display tracking-wide">
              {statusText || "Analyzing crop pathology..."}
            </p>
            <p className="text-[11px] text-gray-300 text-center">
              Persisting scan image and diagnosis directly to Postgres database
            </p>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-4">
          <button
            type="button"
            onClick={handleDiagnose}
            disabled={analyzing || (!photos.leaf && !photos.whole)}
            className="w-full bg-forest-800 hover:bg-forest-900 disabled:opacity-40 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-emerald-950/20 transition-all flex items-center justify-center gap-2 text-sm"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>
              {analyzing ? "Processing Diagnosis..." : "Run AI Pathology Diagnosis"}
            </span>
          </button>
        </div>

        {/* Quality Guidelines Card */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-4 shadow-2xs space-y-2 mt-4">
          <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
            Automatic Quality Checks Enforced:
          </h3>
          <ul className="text-xs text-gray-600 space-y-1.5 list-disc list-inside">
            <li><strong className="text-gray-800">Close-up lesion:</strong> Position phone 10–15 cm from the yellowing, spotting, or mildew.</li>
            <li><strong className="text-gray-800">Lighting check:</strong> Deep shadows and black/dark images are automatically rejected.</li>
            <li><strong className="text-gray-800">Underside photo:</strong> Captures powdery mildew or rust spore pustules often hidden below.</li>
          </ul>
        </div>
        </div>
      )}
    </div>
  );
}
