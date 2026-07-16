import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, MessageSquare, ShieldCheck, RotateCcw } from 'lucide-react';
import type { SuggestedActionItem } from '../types';
import { SuggestedPromptList } from './SuggestedPromptList';
import { ChatInput } from './ChatInput';
import { getActiveIncidents, subscribeToDataChanges } from '../../../services/resourceService';

interface AIWorkspacePanelProps {
  onTriggerAction?: (actionLabel: string) => void;
}

export const AIWorkspacePanel: React.FC<AIWorkspacePanelProps> = ({ onTriggerAction }) => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsubscribe = subscribeToDataChanges(() => setTick((t) => t + 1));
    const handleEvent = () => setTick((t) => t + 1);
    window.addEventListener('rescuelens-data-change', handleEvent);
    return () => {
      unsubscribe();
      window.removeEventListener('rescuelens-data-change', handleEvent);
    };
  }, []);

  const activeIncidents = getActiveIncidents();
  const topIncident = activeIncidents[0] || null;

  const initialGreetingText = topIncident
    ? `I've analyzed the ${topIncident.title || topIncident.type + ' emergency'} and prepared tactical recommendations.`
    : "I am conducting continuous autonomous surveillance across all regional sectors. Currently, zero verified emergency incidents require tactical intervention. How can I assist you with operational staging or predictive modeling today?";

  const activeSuggestedActions: SuggestedActionItem[] = topIncident
    ? [
        { id: 'act-1', label: `Why is confidence ${topIncident.aiConfidence || 96}%?` },
        { id: 'act-2', label: 'Explain satellite & sensor evidence' },
        { id: 'act-3', label: `Predict ${topIncident.type.toLowerCase()} spread` },
        { id: 'act-4', label: 'Generate evacuation & staging plan' },
        { id: 'act-5', label: 'Summarize for NGO coordination' },
        { id: 'act-6', label: 'Generate public emergency alert' },
      ]
    : [
        { id: 'act-1', label: 'Run Sector 4 levee simulation' },
        { id: 'act-2', label: 'Check hospital ED surge readiness' },
        { id: 'act-3', label: 'Inspect staging asset capacity' },
        { id: 'act-4', label: 'Review auto-verification rules' },
      ];

  const [chatHistory, setChatHistory] = useState<Array<{ id: string; sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      id: 'greeting-1',
      sender: 'ai',
      text: initialGreetingText,
      time: 'Just now',
    },
  ]);
  const [hasStartedConversation, setHasStartedConversation] = useState<boolean>(false);

  useEffect(() => {
    if (!hasStartedConversation) {
      setChatHistory([
        {
          id: 'greeting-1',
          sender: 'ai',
          text: initialGreetingText,
          time: 'Just now',
        },
      ]);
    }
  }, [initialGreetingText, hasStartedConversation]);

  const handleSendMessageOrPrompt = (text: string) => {
    const newMsgId = `user-${Date.now()}`;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    
    // Hide suggested actions/queries cleanly with fade + collapse
    setHasStartedConversation(true);

    // Add user query
    setChatHistory((prev) => [...prev, { id: newMsgId, sender: 'user', text, time: nowStr }]);

    // Trigger mock interaction notification if parent provided
    if (onTriggerAction) {
      onTriggerAction(text);
    }

    // Simulate instant AI explanation response UI
    setTimeout(() => {
      let aiReply = `Analyzing EOC neural telemetry for "${text}"... Neural synthesis confirms high-confidence correlation across 42 active regional sensors.`;
      if (text.toLowerCase().includes('confidence')) {
        aiReply = 'Confidence is 96% based on multi-sensor triangulation: GOES-R thermal radar confirmed 215mm localized accumulation, USGS gauges recorded river cresting at +1.2m above flood stage, and 18 geotagged citizen reports verified levee seepage.';
      } else if (text.toLowerCase().includes('satellite')) {
        aiReply = 'Satellite evidence (GOES-R & Sentinel-1 SAR) shows a 34 sq-km surface water expansion across River Basin North-East sector over the past 180 minutes, matching 100-year inundation models.';
      } else if (text.toLowerCase().includes('predict') || text.toLowerCase().includes('spread')) {
        aiReply = 'Predictive flood modeling indicates a 94% probability of overflow toward Sector 4 (Central Highway 104) within 4 hours if upstream spillway discharge remains above 8,500 cfs.';
      } else if (text.toLowerCase().includes('evacuation')) {
        aiReply = 'Evacuation Plan Alpha: 1. Activate St. Jude Community Shelter #4 (capacity 420). 2. Route evacuees via West Ridge Highway 102. 3. Deploy Rapid Rescue Team Alpha to coordinate low-lying intersections.';
      } else if (text.toLowerCase().includes('ngo')) {
        aiReply = 'NGO Summary: Immediate requirement for 1,200 emergency hydration packs and cots at St. Jude Shelter #4. Red Cross Field Kitchen Beta en route, ETA 25 minutes.';
      } else if (text.toLowerCase().includes('alert')) {
        aiReply = 'Drafting Public Emergency Alert: "FLASH FLOOD WARNING for River Basin and Block A. Evacuate low-lying areas immediately. Seek higher ground along West Ridge. Do not drive across flooded roadways."';
      }

      setChatHistory((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: aiReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
        },
      ]);
    }, 450);
  };

  const handleResetConversation = () => {
    setChatHistory([
      {
        id: 'greeting-1',
        sender: 'ai',
        text: initialGreetingText,
        time: 'Just now',
      },
    ]);
    setHasStartedConversation(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full bg-[#F1F5F9] rounded-[24px] border border-[#E2E8F0] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex flex-col justify-between min-h-[520px] max-h-[820px] select-none overflow-hidden"
    >
      {/* Panel Header (Fixed at top) */}
      <div className="shrink-0 pb-4 border-b border-[#E2E8F0] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-[#111827] text-white flex items-center justify-center shadow-md shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-black text-[#111827] uppercase tracking-tight font-mono">
                AI Copilot
              </h3>
              <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Online</span>
              </span>
            </div>
            <p className="text-xs text-[#6B7280] font-medium">
              Persistent Emergency Decision Support Engine
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {hasStartedConversation && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={handleResetConversation}
              title="Start New Conversation"
              className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#F8FAFC] shadow-2xs border border-[#E2E8F0] text-[#6B7280] hover:text-[#111827] transition-all cursor-pointer flex items-center gap-1.5 text-[11px] font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Chat</span>
            </motion.button>
          )}
          <div className="p-2 rounded-xl bg-white shadow-2xs border border-[#E2E8F0] text-[#374151]" title="Verified Neural AI">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </div>
        </div>
      </div>

      {/* Chat / Greeting Feed (Flex-1 internally scrollable only when long) */}
      <div className="flex-1 overflow-y-auto max-h-[480px] my-4 pr-1.5 space-y-3.5">
        <AnimatePresence>
          {chatHistory.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`p-4 rounded-2xl border text-xs sm:text-sm font-medium leading-relaxed ${
                msg.sender === 'ai'
                  ? 'bg-[#0F172A] text-white border-[#334155] shadow-md'
                  : 'bg-white text-[#111827] border-[#E2E8F0] shadow-2xs ml-6'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                    msg.sender === 'ai' ? 'text-emerald-400' : 'text-[#6B7280]'
                  }`}
                >
                  {msg.sender === 'ai' ? (
                    <>
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      <span>AI Incident Commander</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Operator Query</span>
                    </>
                  )}
                </span>
                <span className={`font-mono text-[10px] ${msg.sender === 'ai' ? 'text-gray-400' : 'text-gray-400'}`}>
                  {msg.time}
                </span>
              </div>
              <p className={msg.sender === 'ai' ? 'text-gray-100' : 'text-[#111827]'}>{msg.text}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Suggested Actions Pill List & Chat Input (Fixed at bottom) */}
      <div className="shrink-0 pt-4 border-t border-[#E2E8F0]">
        <AnimatePresence initial={false}>
          {!hasStartedConversation && (
            <motion.div
              key="suggestions-section"
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 16 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <SuggestedPromptList
                prompts={activeSuggestedActions}
                onSelectPrompt={(item) => handleSendMessageOrPrompt(item.label)}
              />
            </motion.div>
          )}
        </AnimatePresence>
        <ChatInput
          onSendMessage={(text) => handleSendMessageOrPrompt(text)}
          placeholder="Ask AI anything about this incident..."
        />
      </div>
    </motion.div>
  );
};
