"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { AssistantChatSkeleton } from "@/components/ui/Skeleton";

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}

const SUGGESTED_PROMPTS = [
  "Control Fall Armyworm in maize",
  "Best fertilizer for highland soils",
  "Current tomato market prices",
  "Prepare soil for avocado seedlings",
  "How to cure onions for storage",
];

function AssistantChatContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q");
  const { user } = useAuth();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userName, setUserName] = useState<string>("Farmer");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const hasMessages = messages.length > 0;

  // Retrieve user's name
  useEffect(() => {
    setMounted(true);
    if (user?.full_name?.trim()) {
      setUserName(user.full_name.trim().split(" ")[0]);
    } else {
      try {
        const stored = localStorage.getItem("agrigenius_user");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed?.full_name?.trim()) {
            setUserName(parsed.full_name.trim().split(" ")[0]);
          }
        }
      } catch {}
    }
  }, [user]);

  // Prevent virtual keyboard from scrolling the window and hiding the top bar
  useEffect(() => {
    const keepScrollAtZero = () => {
      if (window.scrollY !== 0) {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener("scroll", keepScrollAtZero, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", keepScrollAtZero);
      window.visualViewport.addEventListener("scroll", keepScrollAtZero);
    }

    return () => {
      window.removeEventListener("scroll", keepScrollAtZero);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener("resize", keepScrollAtZero);
        window.visualViewport.removeEventListener("scroll", keepScrollAtZero);
      }
    };
  }, []);

  useEffect(() => {
    if (initialQuery && mounted) {
      handleSendMessage(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery, mounted]);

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

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/home");
    }
  };

  const handleBlur = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    setIsTyping(true);

    setTimeout(() => {
      let reply = "";
      const lower = text.toLowerCase();

      if (lower.includes("armyworm") || lower.includes("fall armyworm") || lower.includes("funza")) {
        reply =
          "To control Fall Armyworm (FAW) effectively:\n\n1. **Early Scouting** — Inspect plants in the early morning or evening when caterpillars feed.\n\n2. **Organic/Biological** — Apply Neem extract (Azadirachtin) or handpick egg masses in small plots.\n\n3. **Chemical Application** — Spray Emamectin benzoate (e.g. Escort 19 EC) or Flubendiamide directly into the plant whorl.\n\n4. **Rotation** — Alternate chemical classes to prevent pesticide resistance.";
      } else if (lower.includes("fertilizer") || lower.includes("planting") || lower.includes("mbolea")) {
        reply =
          "For highland soils (Trans Nzoia, Uasin Gishu & Central Kenya):\n\n• **At Planting** — Apply NPK 23:23:0 or DAP at 50 kg per acre placed 5cm from the seed.\n\n• **Top Dressing** — Apply CAN at 50–75 kg/acre when maize reaches knee-height (4–6 weeks).\n\n• **Acidity** — Broadcast 1 ton/ha of agricultural lime every 3 seasons if soil pH is below 5.5.";
      } else if (lower.includes("price") || lower.includes("tomato") || lower.includes("market") || lower.includes("bei")) {
        reply =
          "Current wholesale market observations:\n\n• **Tomatoes (Cal-J)** — KES 4,200 – 4,800 per crate at Wakulima Market, Nairobi.\n\n• **Dry White Maize** — KES 3,700 – 3,900 per 90kg bag at farm-gate in Rift Valley.\n\n• **Red Onions** — KES 5,200 – 5,600 per 90kg bag due to dry season.\n\n• **Hass Avocados** — KES 85 – 100/kg at export packhouses.";
      } else if (lower.includes("avocado") || lower.includes("parachichi")) {
        reply =
          "For Hass Avocado planting:\n\n1. **Dig Holes** — 60cm × 60cm × 60cm, spaced 5m × 5m (≈160 trees/acre).\n\n2. **Soil Mix** — Mix topsoil with 2 buckets of well-rotted manure + 200g SSP or DAP.\n\n3. **Transplanting** — Cut polybag carefully, plant at collar level, mulch, water with 15–20L.\n\n4. **Pruning** — Formative pruning in year 1–2 for sturdy lateral branches.";
      } else if (lower.includes("onion") || lower.includes("cure") || lower.includes("storage")) {
        reply =
          "Curing onions for long storage:\n\n1. **Field Cure** — After harvesting, leave onions on the ground for 2–3 days in dry weather.\n\n2. **Shade Cure** — Move to a well-ventilated shed for 7–14 days until necks are fully dry and papery.\n\n3. **Storage** — Store in mesh bags or wooden crates with good airflow. Avoid plastic bags.\n\n4. **Temperature** — Ideal storage at 0–4°C for long-term, or ambient in dry conditions for 2–3 months.";
      } else {
        reply =
          "Based on KALRO agricultural protocols:\n\n• **Good Practices** — Ensure optimal planting depth, timely weed control within first 30 days, and soil moisture conservation.\n\n• **Pest Diagnostics** — If you observe leaf discoloration or curling, try the **Crop Scanner** for instant leaf analysis.\n\nWould you like certified seed varieties, chemical dilution ratios, or wholesale buyer connections?";
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "assistant",
        text: reply,
        timestamp: new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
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
    <div className="flex flex-col h-full relative overflow-hidden select-none bg-[#fafaf8] dark:bg-slate-950">
      {/* ─── FIXED TOP BAR ─── Always stays pinned at top-0, immune to virtual keyboard scrolling */}
      <header className="fixed top-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/70 px-4 py-3 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors active:scale-95"
            aria-label="Go back"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <div>
            <h1 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">AI Chat</h1>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">AgriGenius Assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Camera → Scan shortcut */}
          <Link
            href="/scan"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors active:scale-95"
            aria-label="Scan crop"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </Link>
          {/* New Chat */}
          <button
            type="button"
            onClick={() => setMessages([])}
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors active:scale-95"
            aria-label="New chat"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </button>
        </div>
      </header>

      {/* ─── MESSAGES AREA ─── Scrollable, fills all space between fixed header (pt-14) and bottom input */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto overscroll-contain pt-16 pb-4"
      >
        {!hasMessages ? (
          /* ─── EMPTY STATE — Greeting with personalized name ─── */
          <div className="h-full min-h-[360px] flex flex-col items-center justify-center px-6 pb-6">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#14532d] to-emerald-600 flex items-center justify-center mb-4 shadow-lg shadow-emerald-900/20">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight text-center">
              Hello, {userName}
            </h2>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1 text-center max-w-xs">
              How can I help you today?
            </p>

            {/* Suggestion chips */}
            <div className="grid grid-cols-2 gap-2 mt-7 w-full max-w-sm">
              {SUGGESTED_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendMessage(prompt)}
                  className="text-left text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 px-3.5 py-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-[0.97] leading-snug shadow-2xs"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* ─── CHAT MESSAGES ─── */
          <div className="px-4 sm:px-6 py-2 space-y-4 max-w-3xl mx-auto w-full">
            {messages.map((m) => {
              const isUser = m.sender === "user";
              return (
                <div
                  key={m.id}
                  className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#14532d] to-emerald-600 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] sm:max-w-[72%] ${
                      isUser
                        ? "bg-[#14532d] text-white rounded-[20px] rounded-br-md px-4 py-3 shadow-2xs"
                        : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-[20px] rounded-bl-md px-4 py-3 border border-slate-200/60 dark:border-slate-800/60 shadow-2xs"
                    }`}
                  >
                    <div className="text-[13px] sm:text-sm leading-relaxed whitespace-pre-line">
                      {m.text}
                    </div>
                    <span
                      className={`block text-[10px] mt-2 ${
                        isUser ? "text-emerald-300/80 text-right" : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#14532d] to-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 px-4 py-3.5 rounded-[20px] rounded-bl-md flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce [animation-delay:0.3s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} className="h-1" />
          </div>
        )}
      </div>

      {/* ─── INPUT BAR ─── Sits directly on top of MobileBottomNav on mobile (mb-[68px] md:mb-0) */}
      <div className="shrink-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200/70 dark:border-slate-800/70 px-3 sm:px-4 py-2 mb-[68px] md:mb-0 z-30 transition-all">
        <div className="max-w-3xl mx-auto flex items-end gap-2">
          {/* Camera / attachment button */}
          <Link
            href="/scan"
            className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 transition-colors active:scale-95 shrink-0 mb-0.5"
            aria-label="Scan crop"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v8M8 12h8" />
            </svg>
          </Link>

          {/* Text input */}
          <div className="flex-1 bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 rounded-[22px] px-4 py-2.5 focus-within:ring-2 focus-within:ring-emerald-500/40 focus-within:border-emerald-500/30 focus-within:bg-white dark:focus-within:bg-slate-800 transition-all flex items-end">
            <textarea
              ref={textareaRef}
              rows={1}
              placeholder="Ask anything..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none resize-none max-h-28 leading-snug py-0"
            />
          </div>

          {/* Send button */}
          <button
            type="button"
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isTyping}
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all active:scale-95 mb-0.5 ${
              inputText.trim()
                ? "bg-[#14532d] hover:bg-[#0f4023] text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
            }`}
            title="Send"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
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
