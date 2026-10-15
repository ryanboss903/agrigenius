"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";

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
  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32 pt-3 flex flex-col">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full flex-1 flex flex-col">
        <PageHeader
          title="Daktari wa Shamba"
          subtitle="AI Agronomist trained on Kenyan crops, soil varieties, and PCPB agrochemicals"
          showBack={true}
        />

        {/* Chat window container */}
        <div className="flex-1 bg-white rounded-3xl border border-gray-200/80 shadow-2xs mt-4 flex flex-col overflow-hidden min-h-[500px]">
          {/* Messages list */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
            {messages.map((m) => {
              const isUser = m.sender === "user";
              return (
                <div
                  key={m.id}
                  className={`flex items-end gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 rounded-full bg-forest-800 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      🌾
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] sm:max-w-[70%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      isUser
                        ? "bg-forest-800 text-white rounded-br-xs"
                        : "bg-sand-50 text-gray-800 rounded-bl-xs border border-gray-200/60"
                    }`}
                  >
                    {m.text}
                    <span
                      className={`block text-[10px] mt-1.5 ${
                        isUser ? "text-forest-200 text-right" : "text-gray-400"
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
                <div className="w-8 h-8 rounded-full bg-forest-800 text-white flex items-center justify-center text-xs font-bold shrink-0">
                  🌾
                </div>
                <div className="bg-sand-50 border border-gray-200/60 p-3 rounded-2xl rounded-bl-xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-700 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-700 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-700 animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestion pills */}
          <div className="p-3 bg-sand-50/50 border-t border-gray-100 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {SUGGESTED_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(prompt)}
                className="text-xs font-medium bg-white text-gray-700 hover:text-forest-900 hover:bg-forest-50 border border-gray-200 px-3 py-1.5 rounded-full shrink-0 transition-all shadow-2xs"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 sm:p-4 bg-white border-t border-gray-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about fertilizer, pests, seed selection..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-4 py-3 text-xs sm:text-sm border border-gray-200 rounded-2xl bg-gray-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                className="bg-forest-800 hover:bg-forest-900 disabled:opacity-40 text-white p-3 rounded-2xl transition-all shrink-0"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AssistantChatPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-sand-50 flex items-center justify-center text-xs text-gray-500">Loading Agronomist Chat...</div>}>
      <AssistantChatContent />
    </Suspense>
  );
}
