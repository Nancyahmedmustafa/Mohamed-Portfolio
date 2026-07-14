import React from "react";
import { Mail, Phone, Linkedin, Github, Cpu, ArrowUp, Sparkles, MessageSquare } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Footer({ onOpenChat }: { onOpenChat: () => void }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-black pt-24 pb-12 relative overflow-hidden border-t border-zinc-900/60">
      {/* Background radial soft light */}
      <div className="absolute right-[10%] bottom-[0%] w-[350px] h-[350px] bg-indigo-950/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Contact/Hire Me Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start pb-16 border-b border-zinc-900">
          
          {/* Big CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Technical Consultations</span>
            </div>
            
            <h2 className="font-display font-bold text-3.5xl sm:text-5xl text-white tracking-tight max-w-xl">
              Let's pioneer the next wave of autonomous agents.
            </h2>
            
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg">
              Have an advanced RAG project, LangGraph system, or custom LLM fine-tuning engagement? Let's connect and design an intelligent solution at production scale.
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                id="footer-email-btn"
                href={`mailto:${PERSONAL_INFO.email}`}
                className="px-6 py-3.5 rounded-full bg-white text-black hover:bg-zinc-200 font-medium text-sm flex items-center gap-2.5 transition-all shadow-lg"
              >
                <Mail className="w-4 h-4" />
                Establish Contact
              </a>
              <button
                id="footer-chat-btn"
                onClick={onOpenChat}
                className="px-6 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white border border-zinc-800 font-medium text-sm flex items-center gap-2.5 transition-all"
              >
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                Consult Virtual Twin
              </button>
            </div>
          </div>

          {/* Contact details list */}
          <div className="lg:col-span-5 space-y-6 lg:pl-8">
            <h3 className="font-display font-bold text-lg text-white">
              Direct Channels
            </h3>
            
            <div className="space-y-4 font-mono text-xs text-zinc-400">
              <a
                id="footer-channel-email"
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-4 rounded-xl bg-zinc-900/20 hover:bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 flex items-center gap-4 transition-all group"
              >
                <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-indigo-400 group-hover:border-indigo-500/20 transition-all shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest">EMAIL ADDRESS</p>
                  <p className="text-zinc-200 font-medium mt-0.5">{PERSONAL_INFO.email}</p>
                </div>
              </a>

              <a
                id="footer-channel-phone"
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                className="p-4 rounded-xl bg-zinc-900/20 hover:bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 flex items-center gap-4 transition-all group"
              >
                <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest">TELEPHONE</p>
                  <p className="text-zinc-200 font-medium mt-0.5">{PERSONAL_INFO.phone}</p>
                </div>
              </a>

              <div className="grid grid-cols-2 gap-4">
                <a
                  id="footer-channel-linkedin"
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-zinc-900/20 hover:bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 flex flex-col gap-3 transition-all group"
                >
                  <Linkedin className="w-5 h-5 text-zinc-500 group-hover:text-indigo-400 transition-colors" />
                  <div>
                    <p className="text-[9px] text-zinc-500 uppercase tracking-widest">LINKEDIN</p>
                    <p className="text-zinc-200 font-medium mt-0.5">@mohamed-maher</p>
                  </div>
                </a>

                <a
                  id="footer-channel-github"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-zinc-900/20 hover:bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 flex flex-col gap-3 transition-all group"
                >
                  <Github className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
                  <div>
                    <p className="text-[9px] text-zinc-500 uppercase tracking-widest">GITHUB</p>
                    <p className="text-zinc-200 font-medium mt-0.5">@Mohamed-Maher5</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Meta */}
        <div className="pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Copyright/Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <p className="text-xs text-zinc-500 font-sans">
              © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
            </p>
          </div>

          {/* Tech specs / Credits */}
          <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-600">
            <span>BUILT WITH REACT 19 & TAILWIND V4</span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg border border-zinc-900 hover:border-zinc-800 text-zinc-500 hover:text-white transition-all flex items-center gap-1 shrink-0"
              title="Scroll to Top"
            >
              UP
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
