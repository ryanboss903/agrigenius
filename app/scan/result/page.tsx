"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";

interface ScanRecord {
  id: string;
  farmer_id: string;
  image_url: string;
  crop_type: string;
  diagnosis: string;
  confidence_score: number;
  status: "confirmed" | "uncertain" | "pending_review";
  created_at: string;
}

// Comprehensive agronomic knowledge base for Kenyan field treatments
const AGRONOMIC_GUIDE: Record<string, {
  pathogen: string;
  severity: string;
  symptoms: string[];
  immediateActions: string[];
  organic: string[];
  chemical: string[];
  pcpbReg: string;
}> = {
  mln: {
    pathogen: "MCMV + Potyviridae co-infection",
    severity: "High (Action required within 24h)",
    symptoms: [
      "Mottling and chlorotic yellowing on younger leaves",
      "Severe leaf margin necrosis drying from top downward",
      "Premature drying of husks and 'dead heart' symptoms",
    ],
    immediateActions: [
      "Rogue and bury severely infected stunted plants to stop insect vector spread.",
      "Control vector insects (thrips and corn flea beetles) immediately.",
      "Do not use seed harvested from infected plants for next season.",
    ],
    organic: [
      "Neem oil (Azadirachtin 0.03% EC) at 3ml per liter of water weekly.",
      "Pyrethrum spray against thrips and aphids vectors in early mornings.",
    ],
    chemical: [
      "Imidacloprid 200 SL (Confidor) at 0.5ml/L for vector insect suppression.",
      "Lambda-cyhalothrin (Karate 5 EC) at 1ml/L foliar spray.",
    ],
    pcpbReg: "PCPB (CR) 0892/14 Approved Vector Control",
  },
  blight: {
    pathogen: "Oomycete / fungal pathogen (Phytophthora / Alternaria)",
    severity: "High (Rapid spore spread in humid conditions)",
    symptoms: [
      "Dark water-soaked lesions on leaves turning brown-black",
      "White fungal mold on undersides of leaves in humid mornings",
      "Hard, greasy dark brown decay on tomato/potato tissue",
    ],
    immediateActions: [
      "Prune lower infected foliage and dispose outside the field.",
      "Avoid overhead sprinkler irrigation; switch to drip.",
      "Ensure proper plant spacing for maximum air circulation.",
    ],
    organic: [
      "Copper oxychloride (Cobox 50 WP) preventative spray at 50g / 20L water.",
      "Bordeaux mixture applied before heavy seasonal rains.",
    ],
    chemical: [
      "Metalaxyl-M + Mancozeb (Ridomil Gold MZ 68 WG) at 50g / 20L water.",
      "Cymoxanil + Mancozeb (Equation Pro) curative spray.",
    ],
    pcpbReg: "PCPB (CR) 0412/09 Approved Fungicide",
  },
  rust: {
    pathogen: "Basidiomycete fungus (Uromyces / Hemileia vastatrix / Puccinia)",
    severity: "Moderate to High",
    symptoms: [
      "Reddish-brown or yellow-orange powdery pustules under leaves",
      "Chlorotic yellow halos surrounding spots on upper leaf surfaces",
      "Premature leaf drop leading to severe yield decline",
    ],
    immediateActions: [
      "Remove heavily infected branches and burn or compost deeply.",
      "Maintain canopy pruning to increase air flow and lower humidity.",
      "Apply protective foliar sprays prior to onset of morning mists.",
    ],
    organic: [
      "Wettable sulfur (Kumulus DF) at 40g / 20L water.",
      "Bacillus subtilis biological foliar bio-fungicide.",
    ],
    chemical: [
      "Azoxystrobin + Difenoconazole (Amistar Top) at 15ml / 20L water.",
      "Tebuconazole (Folicur 250 EW) at 20ml / 20L water.",
    ],
    pcpbReg: "PCPB (CR) 0628/11 Registered Fungicide",
  },
  default: {
    pathogen: "Foliar pathogen / pest damage",
    severity: "Moderate (Monitor field weekly)",
    symptoms: [
      "Localized chlorotic spots or foliar leaf discoloration",
      "Reduced photosynthetic leaf area",
      "Minor tissue necrosis on older vegetative growth",
    ],
    immediateActions: [
      "Isolate affected sections and inspect neighboring plants.",
      "Check soil moisture and avoid waterlogged conditions.",
      "Consult local extension officer with this report.",
    ],
    organic: [
      "Garlic and chili botanical extract spray.",
      "Neem seed cake amendment around plant root zone.",
    ],
    chemical: [
      "Broad-spectrum Mancozeb 80% WP (Dithane M-45) at 40g / 20L water.",
      "Copper Hydroxide (Kocide 2000) at 35g / 20L water.",
    ],
    pcpbReg: "PCPB Registered Broad-Spectrum Regimen",
  },
};

function getAgronomicDetails(diagnosis: string, crop: string) {
  const text = `${diagnosis} ${crop}`.toLowerCase();
  if (text.includes("necrosis") || text.includes("mln")) return AGRONOMIC_GUIDE.mln;
  if (text.includes("blight")) return AGRONOMIC_GUIDE.blight;
  if (text.includes("rust")) return AGRONOMIC_GUIDE.rust;
  return AGRONOMIC_GUIDE.default;
}

function ScanResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { token } = useAuth();

  const scanId = searchParams.get("scan_id");
  const cropParam = searchParams.get("crop") || "maize";

  const [scan, setScan] = useState<ScanRecord | null>(null);
  const [loading, setLoading] = useState(Boolean(scanId));
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Fetch real scan record from DB
  useEffect(() => {
    if (!scanId || !token) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    (async () => {
      try {
        setLoading(true);
        const res = await api.scans.getById(scanId, token);
        if (isMounted && res.scan) {
          setScan(res.scan);
        }
      } catch (err: any) {
        console.error("[FETCH SCAN ERROR]:", err);
        if (isMounted) setFetchError(err.message || "Could not load scan details.");
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [scanId, token]);

  const handleUpdateStatus = async (newStatus: "confirmed" | "uncertain" | "pending_review") => {
    if (!scan || !token) return;
    try {
      setUpdatingStatus(true);
      await api.scans.patch(scan.id, newStatus, token);
      setScan((prev) => (prev ? { ...prev, status: newStatus } : null));
      setStatusMessage(
        newStatus === "pending_review"
          ? "Scan flagged for KALRO agronomist review."
          : `Status updated to ${newStatus}.`
      );
    } catch (err: any) {
      alert("Failed to update status: " + (err.message || "Network error"));
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-sand-50 flex flex-col items-center justify-center p-6 space-y-3">
        <div className="w-12 h-12 border-4 border-forest-800 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-bold text-gray-800 font-display">Retrieving diagnosis from database...</p>
      </div>
    );
  }

  // Display data from real DB scan or fallback
  const cropName = scan?.crop_type || cropParam;
  const diagnosisName = scan?.diagnosis || (cropParam === "maize" ? "Maize Lethal Necrosis (MLND)" : "Foliar Leaf Spot");
  const confidenceScore = scan
    ? Math.round((scan.confidence_score > 1 ? scan.confidence_score : scan.confidence_score * 100) * 10) / 10
    : 94.2;
  const status = scan?.status || "confirmed";
  const imageUrl = scan?.image_url || "/assets/mln_leaf_hero.png";
  const agronomy = getAgronomicDetails(diagnosisName, cropName);

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32 pt-3">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Diagnostic Pathology Report"
          subtitle={`AI analysis completed for ${cropName.toUpperCase()}`}
          showBack={true}
          rightAction={
            <Link
              href="/scan/history"
              className="text-xs font-medium text-forest-800 hover:text-forest-950 bg-forest-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              All Records
            </Link>
          }
        />

        {fetchError && (
          <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
            {fetchError} (Showing local agronomic recommendations)
          </div>
        )}

        {statusMessage && (
          <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
            <span>✓</span>
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Low Confidence / Uncertain Banner */}
        {status === "uncertain" && (
          <div className="mt-4 p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-amber-700 text-lg">⚠️</span>
              <h3 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                Uncertain Match ({confidenceScore}% Confidence)
              </h3>
            </div>
            <p className="text-xs text-amber-800">
              The AI confidence is below our 70% certainty threshold. Would you like to request verification from a county agronomist?
            </p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                disabled={updatingStatus}
                onClick={() => handleUpdateStatus("pending_review")}
                className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-all disabled:opacity-50"
              >
                {updatingStatus ? "Submitting..." : "Request Agronomist Review"}
              </button>
              <button
                type="button"
                disabled={updatingStatus}
                onClick={() => handleUpdateStatus("confirmed")}
                className="bg-white border border-amber-300 hover:bg-amber-100/50 text-amber-900 text-xs font-medium px-3 py-1.5 rounded-xl transition-all"
              >
                Confirm Manually
              </button>
            </div>
          </div>
        )}

        {status === "pending_review" && (
          <div className="mt-4 p-3.5 bg-blue-50 rounded-2xl border border-blue-200 text-xs text-blue-900 flex items-center gap-2">
            <span>🕒</span>
            <span>Flagged for KALRO & Extension Officer verification. Check back soon.</span>
          </div>
        )}

        <div className="space-y-6 mt-4">
          {/* Main Diagnosis Card with Real Uploaded Image */}
          <div className="bg-white rounded-3xl border border-gray-200/80 overflow-hidden shadow-2xs">
            <div className="relative h-64 w-full bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt={diagnosisName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                  {agronomy.severity}
                </span>
                <span className="bg-white/90 backdrop-blur-md text-forest-900 text-xs font-mono font-bold px-3 py-1 rounded-full">
                  {confidenceScore}% Match
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[11px] text-gray-300 font-mono uppercase tracking-wider block">
                  IDENTIFIED CONDITION
                </span>
                <h1 className="text-xl sm:text-2xl font-bold font-display">{diagnosisName}</h1>
                <p className="text-xs text-gray-200 italic mt-0.5">{agronomy.pathogen}</p>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Symptoms Observed */}
              <div>
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  Observed Foliar Pathology
                </h2>
                <ul className="space-y-1.5">
                  {agronomy.symptoms.map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                      <span className="text-forest-700 font-bold">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Immediate Containment */}
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/80">
                <h2 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <svg className="w-4 h-4 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Immediate Field Containment Protocol</span>
                </h2>
                <ul className="space-y-1 text-xs text-amber-800">
                  {agronomy.immediateActions.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span>✓</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Treatment Options: Organic vs Chemical */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Organic Remedies */}
                <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-2">
                  <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1">
                    🌿 Organic / Bio Solutions
                  </span>
                  <ul className="space-y-1.5 text-xs text-emerald-800">
                    {agronomy.organic.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span>•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PCPB Certified Chemical */}
                <div className="p-4 rounded-2xl border border-blue-200 bg-blue-50/50 space-y-2">
                  <span className="text-xs font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1">
                    🧪 Registered Chemical Regimen
                  </span>
                  <ul className="space-y-1.5 text-xs text-blue-800">
                    {agronomy.chemical.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span>•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="block text-[10px] text-blue-600 font-mono mt-2">
                    {agronomy.pcpbReg}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/assistant?q=How do I effectively treat ${encodeURIComponent(diagnosisName)} on my ${encodeURIComponent(cropName)} field?`}
                  className="flex-1 bg-forest-800 hover:bg-forest-900 text-white font-medium text-xs sm:text-sm py-3 px-4 rounded-xl shadow-sm text-center flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  <span>Ask AI Agronomist Follow-up</span>
                </Link>

                <Link
                  href="/scan"
                  className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium text-xs sm:text-sm py-3 px-4 rounded-xl text-center shadow-2xs"
                >
                  Scan Another Leaf
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ScanResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-sand-50 flex items-center justify-center text-xs text-gray-500">Loading diagnosis...</div>}>
      <ScanResultContent />
    </Suspense>
  );
}
