import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, MessageSquare, Terminal, FileText, ArrowDown, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "../data";

const ROLES = [
  "RAG Systems Architect",
  "Agentic AI Engineer",
  "LLM Fine-Tuning Expert",
  "MLOps & Deployment Specialist"
];

export default function Hero({ onOpenChat }: { onOpenChat: () => void }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 30 : 70;

    if (!isDeleting && displayedText === currentFullText) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? currentFullText.substring(0, displayedText.length - 1)
            : currentFullText.substring(0, displayedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20"
    >
      {/* Aurora Background Gradients & Floating Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-900/15 blur-[120px] animate-aurora-1" />
        <div className="absolute top-[40%] -right-[10%] w-[60%] h-[60%] rounded-full bg-purple-900/15 blur-[140px] animate-aurora-2" />
        <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] rounded-full bg-emerald-950/15 blur-[120px] animate-aurora-3" />
        
        {/* Subtle grid layer */}
        <div className="absolute inset-0 bg-grid-indigo opacity-30" />
        
        {/* Radial dark mask to concentrate light at center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#09090b_90%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Badge */}
        <motion.div
          id="hero-badge"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-md mb-8 shadow-inner"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span className="text-[11px] font-mono tracking-wider text-zinc-300 uppercase">
            Available for Senior Technical Engagements
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white mb-6 max-w-4xl"
        >
          Engineering the Next Generation of{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 font-extrabold">
            Agentic AI Systems
          </span>
        </motion.h1>

        {/* Typing Headline */}
        <motion.div
          id="hero-typing-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-2.5 mb-8 h-8 font-mono text-zinc-400 text-base sm:text-xl lg:text-2xl"
        >
          <Terminal className="w-5 h-5 text-indigo-500" />
          <span>I'm a</span>
          <span className="text-indigo-300 font-semibold border-r-2 border-indigo-500 pr-1 animate-pulse">
            {displayedText}
          </span>
        </motion.div>

        {/* Brief Intro */}
        <motion.p
          id="hero-intro"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-zinc-400 text-sm sm:text-base lg:text-lg max-w-2xl mb-12 leading-relaxed font-sans"
        >
          Hi, I'm <strong className="text-white font-medium">{PERSONAL_INFO.name}</strong>. I specialize in building autonomous multi-agent workflows, state-of-the-art hybrid RAG pipelines, and deploying monitored, high-performance machine learning infrastructures.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          id="hero-ctas"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-16"
        >
          <button
            id="hero-cta-chat"
            onClick={onOpenChat}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium text-sm flex items-center justify-center gap-2.5 transition-all duration-300 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30 hover:scale-[1.02]"
          >
            <MessageSquare className="w-4 h-4" />
            Interview My AI Twin
          </button>
          <a
            id="hero-cta-projects"
            href="#projects"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-800 hover:border-zinc-700 font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300"
          >
            Explore My Work
            <ArrowUpRight className="w-4 h-4 opacity-70" />
          </a>
        </motion.div>

        {/* Bottom Socials & Quick Stats */}
        <motion.div
          id="hero-socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="w-full border-t border-zinc-900 pt-8 flex flex-col sm:flex-row gap-6 sm:gap-0 items-center justify-between text-zinc-500 text-xs font-mono"
        >
          <div className="flex gap-6">
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-zinc-300 transition-colors flex items-center gap-1">
              LINKEDIN <ArrowUpRight className="w-3 h-3" />
            </a>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:text-zinc-300 transition-colors flex items-center gap-1">
              GITHUB <ArrowUpRight className="w-3 h-3" />
            </a>
            <a href={PERSONAL_INFO.kaggle} target="_blank" rel="noreferrer" className="hover:text-zinc-300 transition-colors flex items-center gap-1">
              KAGGLE <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <div className="flex gap-6 items-center">
            <span>HELWAN UNIV. ALUMNUS</span>
            <span className="text-zinc-800">|</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              ONLINE IN CAIRO, EGYPT
            </span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          id="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-600 hover:text-zinc-400 transition-colors cursor-pointer"
          onClick={() => {
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="font-mono text-[9px] uppercase tracking-widest">SCROLL DOWN</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
