"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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
    text: "Habari mkulima! I am your AI Agronomist ('Daktari wa Shamba'). You can ask me anything about crop diseases, pest control, market prices, planting schedules, or fertilizer dosages in English or Kiswahili.",
    timestamp: "Just now",
  },
];

const SUGGESTED_PROMPTS = [
  "How do I control Fall Armyworm in young maize?",
  "Best planting fertilizer for Trans Nzoia soils?",
  "Current tomato prices in Wakulima Market Nairobi?",
  "How to prepare soil for Hass Avocado seedlings?",
];

function AssistantChatContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q");

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [mounted, setMounted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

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
    setIsTyping(true);

    // Simulate smart agronomic response
    setTimeout(() => {
      let reply = "";
      const lower = text.toLowerCase();

      if (lower.includes("armyworm") || lower.includes("fall armyworm")) {
        reply =
          "To control Fall Armyworm (FAW) effectively:\n\n1. **Early Scouting**: Inspect plants in the early morning or evening when caterpillars feed.\n2. **Organic/Biological**: Apply Neem extract (Azadirachtin) or handpick egg masses in small plots.\n3. **Chemical Application**: Spray Emamectin benzoate (e.g. Escort 19 EC) or Flubendiamide directly into the plant whorl.\n4. **Rotation**: Alternate chemical classes to prevent pesticide resistance.";
      } else if (lower.includes("fertilizer") || lower.includes("planting")) {
        reply =
          "For highland soils (such as Trans Nzoia and Uasin Gishu):\n\n• **At Planting**: Apply NPK 23:23:0 or DAP at 50 kg per acre (1 bag) placed 5cm away from the seed to avoid scorching.\n• **Top Dressing**: Apply CAN (Calcium Ammonium Nitrate) at 50–75 kg per acre when the maize reaches knee-height (4–6 weeks after emergence).\n• **Acidity**: Consider broadcasting 1 ton/ha of agricultural lime every 3 years if pH drops below 5.5.";
      } else if (lower.includes("price") || lower.includes("tomato") || lower.includes("market")) {
        reply =
          "According to recent market observations recorded in national wholesale indices:\n\n• **Tomatoes (Grade 1 Cal-J)**: KES 4,200 – 4,800 per wooden crate in Wakulima Market (Nairobi).\n• **Dry Maize (90kg bag)**: KES 3,700 – 3,900 at farm-gate in Rift Valley.\n• **Red Onions (90kg bag)**: KES 5,200 – 5,600 due to reduced dry season supply.";
      } else {
        reply =
          "Thank you for reaching out! Based on Kenya Agricultural & Livestock Research Organization (KALRO) standards:\n\nEnsure proper spacing, timely weeding, and soil moisture conservation through mulching. Would you like specific chemical dosages, certified seed varieties, or wholesale buyer connections for this?";
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "assistant",
        text: reply,
        timestamp: "Just now",
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  if (!mounted) {
    return <AssistantChatSkeleton />;
  }

  return (
    <div className="h-[100dvh] flex flex-col bg-[#fafaf8] dark:bg-slate-950 overflow-hidden">
      {/* 1. UNIVERSAL TOP APP NAVBAR */}
      <InstagramHeader variant="glass" className="shrink-0 z-40" />

      {/* 2. DAKTARI WA SHAMBA STATUS SUB-HEADER */}
      <div className="shrink-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 py-2.5">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-emerald-800 to-emerald-600 text-white flex items-center justify-center text-base shadow-sm shrink-0">
              🌾
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white leading-tight font-display">
                  Daktari wa Shamba
                </h2>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                KALRO & PCPB Certified AI Advisory
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40 text-[11px] font-bold shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            <span>Online</span>
          </div>
        </div>
      </div>

      {/* 3. MESSAGES SCROLL AREA (FLEX-1 FULL SCREEN SCROLL) */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4 max-w-3xl mx-auto w-full">
        {messages.map((m) => {
          const isUser = m.sender === "user";
          return (
            <div
              key={m.id}
              className={`flex items-end gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs">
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
            <div className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs">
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

      {/* 4. QUICK SUGGESTION PILLS */}
      <div className="shrink-0 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-t border-slate-200/60 dark:border-slate-800/60 px-3 sm:px-4 py-2">
        <div className="max-w-3xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
          {SUGGESTED_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendMessage(prompt)}
              className="text-xs font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-800 hover:bg-emerald-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-full shrink-0 transition-all shadow-2xs active:scale-95"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* 5. INPUT BAR (SAFE ABOVE FLOATING BOTTOM NAVBAR WITH pb-24 ON MOBILE) */}
      <div className="shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 px-3 sm:px-4 pt-2.5 pb-24 sm:pb-4 shadow-lg">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="max-w-3xl mx-auto flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask Daktari wa Shamba about crops, pests, soil, market..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 px-4 py-3 text-xs sm:text-sm border border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="bg-[#14532d] hover:bg-emerald-800 disabled:opacity-40 text-white p-3 rounded-2xl transition-all shrink-0 shadow-sm active:scale-95"
            title="Send Message"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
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
