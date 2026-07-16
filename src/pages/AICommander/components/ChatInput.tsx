import React, { useState } from 'react';
import { Send, Bot, Sparkles } from 'lucide-react';

interface ChatInputProps {
  onSendMessage?: (messageText: string) => void;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  placeholder = 'Ask AI anything about this incident...',
}) => {
  const [inputText, setInputText] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim() && onSendMessage) {
      onSendMessage(inputText.trim());
      setInputText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full mt-4 select-none">
      <div className="relative flex items-center bg-white rounded-2xl border-2 border-[#E5E7EB] focus-within:border-[#111827] focus-within:shadow-md transition-all p-1.5 pl-4">
        <div className="flex items-center gap-2 mr-2 text-[#6B7280]">
          <Bot className="w-4 h-4 text-emerald-600 animate-pulse" />
        </div>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={placeholder}
          className="w-full text-xs sm:text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] bg-transparent focus:outline-none py-2"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="p-2.5 rounded-xl bg-[#111827] hover:bg-[#1E293B] disabled:opacity-30 disabled:hover:bg-[#111827] text-white font-bold transition-all flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed shadow-2xs"
          title="Send Query to AI Commander"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
      <div className="flex items-center justify-between mt-2 px-2 text-[10px] font-medium text-[#6B7280]">
        <span className="flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-emerald-600" />
          <span>Explainable AI Engine &bull; Zero Hallucination Guarantee</span>
        </span>
        <span className="font-mono text-gray-400 hidden sm:inline">Press Enter &crarr; to query</span>
      </div>
    </form>
  );
};
