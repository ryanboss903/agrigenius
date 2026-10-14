import React, { useState, useRef, useEffect } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, MoreVertical, Sparkles, Paperclip, Mic, Send, Bot, CloudRain, Tag } from 'lucide-react';
import { BottomNav } from '../../components/Navigation/BottomNav';

export const KilimoExpertChatScreen: React.FC = () => {
  const { goBack, chatMessages, sendChatMessage } = useAppState();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;
    sendChatMessage(text);
    setInputText('');
  };

  const handleChipClick = (chip: string) => {
    handleSend(chip);
  };

  return (
    <div className="min-h-full bg-[#f8faf9] pb-28 text-slate-900 flex flex-col justify-between">
      {/* Top Header */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between sticky top-0 bg-[#f8faf9]/95 backdrop-blur-md z-20 border-b border-slate-100">
        <button
          onClick={goBack}
          className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-50 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-[#0f3e28] flex items-center justify-center text-white shadow-sm">
              <Bot className="w-6 h-6 text-emerald-400" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>

          <div>
            <h2 className="font-extrabold text-base text-slate-900">
              Kilimo Expert AI
            </h2>
            <p className="text-[10px] font-bold text-emerald-700 flex items-center gap-1 uppercase tracking-wider">
              ● READY TO ASSIST
            </p>
          </div>
        </div>

        <button
          onClick={() => alert('Clear conversation / Switch knowledge domain')}
          className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-50 active:scale-95 transition-all"
        >
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="px-5 py-4 flex-1 space-y-5 overflow-y-auto">
        {/* Agricultural Oracle Hero */}
        <div className="text-center pt-2 pb-2">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-3 shadow-inner">
            <Sparkles className="w-7 h-7 stroke-[2.2]" />
          </div>

          <h3 className="font-black text-xl text-slate-900 tracking-tight">
            Your Agricultural Oracle
          </h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1 leading-relaxed">
            Harnessing satellite data and agronomic science to grow your success.
          </p>
          <div className="w-16 h-0.5 bg-emerald-200/60 mx-auto mt-3 rounded-full" />
        </div>

        {/* Message Stream */}
        {chatMessages.map((msg) => {
          const isAI = msg.sender === 'ai';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isAI ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-3xl p-5 shadow-sm leading-relaxed text-sm ${
                  isAI
                    ? 'bg-white text-slate-800 border border-slate-100 rounded-tl-sm'
                    : 'bg-[#134e36] text-white rounded-tr-sm'
                }`}
              >
                <div className="whitespace-pre-line">
                  {msg.text.split('\n\n').map((para, i) => (
                    <p key={i} className={i > 0 ? 'mt-3' : ''}>
                      {para}
                    </p>
                  ))}
                </div>
                <span
                  className={`text-[10px] block mt-2 font-medium ${
                    isAI ? 'text-slate-400' : 'text-emerald-200/80'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestion Chips */}
      <div className="px-5 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => handleChipClick('Weather risk in Kiambu?')}
          className="bg-white border border-emerald-600/30 text-emerald-900 px-3.5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm hover:bg-emerald-50 active:scale-95 whitespace-nowrap transition-all"
        >
          <CloudRain className="w-3.5 h-3.5 text-emerald-700" />
          <span>Weather risk?</span>
        </button>

        <button
          onClick={() => handleChipClick('What is the best market price for Maize in Nairobi today?')}
          className="bg-white border border-emerald-600/30 text-emerald-900 px-3.5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm hover:bg-emerald-50 active:scale-95 whitespace-nowrap transition-all"
        >
          <Tag className="w-3.5 h-3.5 text-emerald-700" />
          <span>Best Market price</span>
        </button>

        <button
          onClick={() => handleChipClick('Registered chemical treatments for MLN in Kenya')}
          className="bg-white border border-slate-200 text-slate-700 px-3.5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm hover:bg-slate-50 active:scale-95 whitespace-nowrap transition-all"
        >
          <span>Agrochemicals</span>
        </button>
      </div>

      {/* Input Dock */}
      <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-2.5">
        <button
          onClick={() => alert('Attach crop photo or soil lab document')}
          className="w-12 h-12 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 active:scale-95 transition-all"
        >
          <Paperclip className="w-5 h-5" />
        </button>

        <div className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 flex items-center gap-2 shadow-inner">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask your expert"
            className="w-full bg-transparent text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
          />

          <button
            onClick={() => alert('Simulating voice prompt recording...')}
            className="p-1 text-emerald-700 hover:text-emerald-900"
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>

        <button
          onClick={() => handleSend()}
          className="w-12 h-12 rounded-2xl bg-[#134e36] hover:bg-[#0f3e2b] text-white flex items-center justify-center shadow-lg shadow-emerald-950/20 shrink-0 active:scale-95 transition-all"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>

      <BottomNav />
    </div>
  );
};
