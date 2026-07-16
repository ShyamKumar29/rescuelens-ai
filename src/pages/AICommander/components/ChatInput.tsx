import React, { useState, useRef, useEffect } from 'react';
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
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const maxHeight = 160;
      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [inputText]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (inputText.trim() && onSendMessage) {
      onSendMessage(inputText.trim());
      setInputText('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full mt-4 select-none shrink-0">
      <div className="relative flex items-end bg-white rounded-2xl border-2 border-[#E5E7EB] focus-within:border-[#111827] focus-within:shadow-md transition-all p-1.5 pl-4">
        <div className="flex items-center gap-2 mr-2 text-[#6B7280] pb-2.5">
          <Bot className="w-4 h-4 text-emerald-600 animate-pulse" />
        </div>
        <textarea
          ref={textareaRef}
          rows={1}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          style={{ maxHeight: '160px' }}
          className="w-full text-xs sm:text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] bg-transparent focus:outline-none py-2 resize-none overflow-y-auto leading-relaxed"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="p-2.5 rounded-xl bg-[#111827] hover:bg-[#1E293B] disabled:opacity-30 disabled:hover:bg-[#111827] text-white font-bold transition-all flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed shadow-2xs mb-0.5"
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
        <span className="font-mono text-gray-400 hidden sm:inline">Press Enter &crarr; to query (Shift+Enter for newline)</span>
      </div>
    </form>
  );
};
