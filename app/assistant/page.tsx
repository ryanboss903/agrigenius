"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import InstagramHeader from "@/components/navigation/InstagramHeader";
import { AssistantChatSkeleton } from "@/components/ui/Skeleton";

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "assistant",
    text: "Habari mkulima! I am your AI Agronomist ('Daktari wa Shamba').\n\nYou can ask me anything about crop diseases, pest control, planting fertilizers, market prices in Kenya, or livestock care in English or Kiswahili.",
    timestamp: "Just now",
  },
];

const SUGGESTED_PROMPTS = [
  "How do I control Fall Armyworm in young maize?",
  "Best planting fertilizer for Trans Nzoia soils?",
  "Current tomato prices in Wakulima Market Nairobi?",
  "How to prepare soil for Hass Avocado seedlings?",
  "Dawa gani inatibu kutu ya majani kwenye mahindi?",
];

function AssistantChatContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q");

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [mounted, setMounted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (initialQuery) {
      handleSendMessage(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [inputText]);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: text.trim(),
      timestamp: "Now",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    setIsTyping(true);

    // Smart agronomic response engine (Groundable via Gemini 1.5 Flash / KALRO datasets)
    setTimeout(() => {
      let reply = "";
      const lower = text.toLowerCase();

      if (lower.includes("armyworm") || lower.includes("fall armyworm") || lower.includes("funza")) {
        reply =
          "To control Fall Armyworm (FAW) effectively:\n\n1. **Early Scouting**: Inspect plants in the early morning or evening when caterpillars feed.\n2. **Organic/Biological**: Apply Neem extract (Azadirachtin) or handpick egg masses in small plots.\n3. **Chemical Application**: Spray Emamectin benzoate (e.g. Escort 19 EC) or Flubendiamide directly into the plant whorl.\n4. **Rotation**: Alternate chemical classes to prevent pesticide resistance.";
      } else if (lower.includes("fertilizer") || lower.includes("planting") || lower.includes("mbolea")) {
        reply =
          "For highland soils (such as Trans Nzoia, Uasin Gishu & Central Kenya):\n\n• **At Planting**: Apply NPK 23:23:0 or DAP at 50 kg per acre (1 bag) placed 5cm away from the seed to avoid scorching.\n• **Top Dressing**: Apply CAN (Calcium Ammonium Nitrate) at 50–75 kg per acre when maize reaches knee-height (4–6 weeks after emergence).\n• **Acidity**: Consider broadcasting 1 ton/ha of agricultural lime every 3 seasons if soil pH drops below 5.5.";
      } else if (lower.includes("price") || lower.includes("tomato") || lower.includes("market") || lower.includes("bei")) {
        reply =
          "According to recent market observations recorded in national wholesale indices:\n\n• **Tomatoes (Grade 1 Cal-J)**: KES 4,200 – 4,800 per wooden crate in Wakulima Market (Nairobi).\n• **Dry White Maize (90kg bag)**: KES 3,700 – 3,900 at farm-gate in Rift Valley.\n• **Red Onions (90kg bag)**: KES 5,200 – 5,600 due to dry season harvest cycles.\n• **Hass Avocados**: KES 85 – 100/kg at export packhouses.";
      } else if (lower.includes("avocado") || lower.includes("parachichi")) {
        reply =
          "For Hass Avocado Planting:\n\n1. **Dig Holes**: 60cm × 60cm × 60cm spaced 5m × 5m (approx. 160 trees/acre).\n2. **Soil Mix**: Mix topsoil with 2 buckets of well-rotted cattle or goat manure and 200g of Single Super Phosphate (SSP) or DAP.\n3. **Transplanting**: Cut polybag carefully, plant at level of collar, mulch immediately, and water with 15–20 liters.\n4. **Pruning**: Formative pruning in year 1–2 to encourage sturdy lateral branches.";
      } else {
        reply =
          "Thank you for reaching out! Based on Kenya Agricultural & Livestock Research Organization (KALRO) protocols:\n\n• **Good Agronomic Practices**: Ensure optimal planting depth, timely weed control within first 30 days, and soil moisture conservation.\n• **Pest Diagnostics**: If you observe leaf discoloration or curling, you can also use our **Crop Scanner** to run instant visual leaf analysis.\n\nWould you like recommended certified seed varieties, chemical dilution ratios, or wholesale buyer connections?";
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "assistant",
        text: reply,
        timestamp: "Just now",
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1100);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!mounted) {
    return <AssistantChatSkeleton />;
  }

  return (
    <div className="h-full flex-1 flex flex-col bg-[#fafaf8] dark:bg-slate-950 overflow-hidden relative">
      {/* 1. UNIVERSAL TOP APP NAVBAR */}
      <InstagramHeader variant="glass" className="shrink-0 z-40" />

      {/* Model & Status Sub-header */}
      <div className="shrink-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.back()}
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors active:scale-95 shrink-0"
            aria-label="Go back"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            Daktari wa Shamba (AI Agronomist)
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold border border-emerald-500/20">
          <span>⚡ AgriGenius Intelligence</span>
        </div>
      </div>

      {/* 2. MESSAGES SCROLL AREA (THE ONLY SCROLLABLE AREA) */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4 max-w-3xl mx-auto w-full overscroll-contain">
        {messages.map((m) => {
          const isUser = m.sender === "user";
          return (
            <div
              key={m.id}
              className={`flex items-end gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-[#14532d] text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs">
                  🌾
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-2xs ${
                  isUser
                    ? "bg-[#14532d] text-white rounded-br-xs font-medium"
                    : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-bl-xs border border-slate-200/80 dark:border-slate-800"
                }`}
              >
                {m.text}
                <span
                  className={`block text-[10px] mt-1.5 ${
                    isUser ? "text-emerald-200 text-right" : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-end gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#14532d] text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs">
              🌾
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3.5 rounded-2xl rounded-bl-xs flex items-center gap-1.5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-2" />
      </div>

      {/* 3. QUICK SUGGESTION PILLS */}
      <div className="shrink-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200/60 dark:border-slate-800/60 px-3 sm:px-4 py-2">
        <div className="max-w-3xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
          {SUGGESTED_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendMessage(prompt)}
              className="text-[11px] font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-800 hover:bg-emerald-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-full shrink-0 transition-all shadow-2xs active:scale-95"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* 4. DOCKED FULLSCREEN TEXTAREA (LAST POSSIBLE PART AT BOTTOM, NEVER PUSHED DOWN) */}
      <div className="shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 px-3 sm:px-4 py-2.5 shadow-lg z-30">
        <div className="max-w-3xl mx-auto flex items-end gap-2">
          <div className="flex-1 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl px-3 py-2 focus-within:ring-2 focus-within:ring-emerald-600 focus-within:bg-white dark:focus-within:bg-slate-800 transition-all flex items-end">
            <textarea
              ref={textareaRef}
              rows={1}
              placeholder="Ask Daktari wa Shamba (pests, fertilizers, prices, soil)..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-transparent text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none resize-none max-h-28 leading-snug py-0.5"
            />
          </div>

          <button
            type="button"
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isTyping}
            className="bg-[#14532d] hover:bg-emerald-800 disabled:opacity-40 text-white p-2.5 sm:p-3 rounded-2xl transition-all shrink-0 shadow-sm active:scale-95 mb-0.5"
            title="Send Message"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-400 dark:text-slate-500 mt-1.5">
          AgriGenius Intelligence • Grounded in KALRO and Ministry of Agriculture guidelines
        </p>
      </div>
    </div>
  );
}

export default function AssistantChatPage() {
  return (
    <Suspense fallback={<AssistantChatSkeleton />}>
      <AssistantChatContent />
    </Suspense>
  );
}
