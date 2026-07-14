import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, AlertCircle, RefreshCw, Cpu, Brain, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PERSONAL_INFO } from "../data";

interface ChatMessage {
  role: "user" | "model";
  content: string;
}

const STARTER_PROMPTS = [
  "What is your expertise in RAG & Multi-Agent systems?",
  "Tell me about your Code M8 autonomous coding agent.",
  "What hackathons did you win?",
  "How can I contact or hire you?"
];

export default function Chatbot({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      content: `Hello there! I'm ${PERSONAL_INFO.name}'s Virtual Twin AI Agent. Ask me anything about my work experience, RAG pipelines, LangGraph systems, or academic achievements!`
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setError(null);
    const userMessage = text.trim();
    setInput("");
    
    // Add user message to history
    const updatedHistory = [...messages, { role: "user", content: userMessage }];
    setMessages(updatedHistory as ChatMessage[]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: updatedHistory.slice(1, -1) // Exclude first greeting and current message
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with AI Twin server.");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", content: data.text }]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected connection error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="ai-twin-modal"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="fixed bottom-6 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[440px] h-[600px] max-h-[calc(100vh-4rem)] rounded-2xl bg-zinc-950 border border-zinc-800/80 shadow-2xl shadow-black/80 z-50 flex flex-col overflow-hidden backdrop-blur-xl"
        >
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-zinc-950 border-b border-zinc-900 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/10">
                <Sparkles className="w-4 h-4 text-white animate-pulse" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-zinc-950" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                  Virtual Twin Agent
                </h3>
                <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider">
                  Active • Neural Query Engine
                </p>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-zinc-900 text-zinc-500 hover:text-white hover:bg-zinc-900 transition-colors"
              title="Close Chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Grid */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-grid-white opacity-95">
            {messages.map((msg, idx) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={idx}
                  className={`flex gap-3 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                >
                  <div className={`h-7 w-7 rounded-lg shrink-0 flex items-center justify-center border text-xs font-mono font-medium ${
                    isUser 
                      ? "bg-zinc-900 border-zinc-800 text-zinc-300" 
                      : "bg-indigo-950/40 border-indigo-900/50 text-indigo-400"
                  }`}>
                    {isUser ? <User className="w-3.5 h-3.5" /> : <Brain className="w-3.5 h-3.5" />}
                  </div>

                  <div className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed font-sans ${
                    isUser
                      ? "bg-indigo-600 text-white rounded-tr-none"
                      : "bg-zinc-900/60 text-zinc-300 border border-zinc-900 rounded-tl-none"
                  }`}>
                    {/* Render basic markdown formatting safely (lists and bold text) */}
                    <p className="whitespace-pre-wrap">
                      {msg.content.split("\n").map((line, lIdx) => {
                        // Check for bold markdowns
                        let formattedLine: React.ReactNode = line;
                        if (line.includes("**")) {
                          const parts = line.split("**");
                          formattedLine = parts.map((part, pIdx) => 
                            pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold text-white">{part}</strong> : part
                          );
                        }
                        
                        return (
                          <span key={lIdx} className="block min-h-[1em]">
                            {formattedLine}
                          </span>
                        );
                      })}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* AI is thinking loader */}
            {isLoading && (
              <div className="flex gap-3 max-w-[85%] mr-auto">
                <div className="h-7 w-7 rounded-lg bg-indigo-950/40 border border-indigo-900/50 text-indigo-400 shrink-0 flex items-center justify-center text-xs">
                  <Brain className="w-3.5 h-3.5 animate-spin" />
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-900 text-zinc-500 rounded-tl-none flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {/* Error state */}
            {error && (
              <div className="p-3 rounded-xl bg-red-950/30 border border-red-900/50 text-red-400 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Execution Interrupted</p>
                  <p className="opacity-90">{error}</p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length === 1 && (
            <div className="p-3 border-t border-zinc-900/60 bg-zinc-950 flex flex-wrap gap-1.5 max-h-[140px] overflow-y-auto">
              {STARTER_PROMPTS.map((prompt, pIdx) => (
                <button
                  key={pIdx}
                  onClick={() => handleSend(prompt)}
                  className="px-2.5 py-1.5 rounded-lg border border-zinc-900 hover:border-zinc-800 text-[10px] text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition-all font-mono text-left block w-full"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Panel */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 bg-zinc-950 border-t border-zinc-900 flex gap-2 items-center"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about Mohamed..."
              disabled={isLoading}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-xs text-white placeholder-zinc-500 transition-all disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-30 disabled:bg-indigo-600/30 transition-all shrink-0 flex items-center justify-center shadow-lg shadow-indigo-600/15"
              title="Send Message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
