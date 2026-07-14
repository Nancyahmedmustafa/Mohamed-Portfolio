import React from "react";
import { motion } from "motion/react";
import { Brain, Cpu, Shield, Award, Sparkles, GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "../data";
import mohamedPortrait from "../assets/images/mohamed.png";

export default function About() {
  const highlights = [
    {
      icon: Brain,
      title: "Agentic Workflows",
      desc: "Architecting autonomous systems utilizing LangGraph, task decomposition, and self-correction loops.",
    },
    {
      icon: Cpu,
      title: "Production RAG",
      desc: "Deploying high-fidelity Multimodal and Graph RAG systems with dense/sparse hybrid search.",
    },
    {
      icon: Shield,
      title: "MLOps Rigor",
      desc: "Robust model evaluation via RAGAs & DeepEval, integrated with complete LangSmith monitoring.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background blur */}
      <div className="absolute right-[5%] bottom-[10%] w-[350px] h-[350px] bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Presentation Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              id="about-visual-container"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[380px] aspect-[4/5] rounded-3xl bg-zinc-900/50 border border-zinc-800/80 p-5 overflow-hidden group shadow-2xl shadow-black/40 backdrop-blur-sm"
            >
              {/* Outer decorative ring */}
              <div className="absolute -inset-[2px] bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-emerald-500/20 rounded-3.5xl opacity-50 group-hover:opacity-100 transition-opacity" />
              
              {/* Profile Image/Avatar frame */}
              <div className="relative w-full h-full rounded-2xl bg-zinc-950 overflow-hidden flex flex-col justify-between p-6 border border-zinc-800">
                {/* Tech background elements */}
                <div className="absolute inset-0 bg-grid-white opacity-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />

                {/* Top Corner Badge */}
                <div className="self-end px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 font-mono text-[9px] text-zinc-400 flex items-center gap-1.5 z-20">
                  <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-ping" />
                  AI_AGENT_STABLE
                </div>

                {/* Developer Portrait with futuristic visual styling */}
                <div className="flex-1 flex items-center justify-center relative">
                  {/* Floating geometric tech accents */}
                  <div className="absolute w-44 h-44 rounded-full border border-dashed border-indigo-500/20 animate-spin" style={{ animationDuration: "25s" }} />
                  <div className="absolute w-32 h-32 rounded-full border border-zinc-800 animate-spin" style={{ animationDuration: "12s", animationDirection: "reverse" }} />
                  
                  {/* Portrait Image */}
                  <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-indigo-500/40 shadow-xl shadow-indigo-500/20 group-hover:border-indigo-400 transition-all duration-300">
                    <img
                      src={mohamedPortrait}
                      alt="Mohamed Maher"
                      className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute -inset-1 rounded-full bg-indigo-500 blur-md opacity-25 -z-10" />
                  </div>
                </div>

                {/* Minimal Bio Tag */}
                <div className="z-20">
                  <h3 className="font-display font-bold text-lg text-white mb-0.5">{PERSONAL_INFO.name}</h3>
                  <p className="font-mono text-xs text-zinc-400 mb-3">{PERSONAL_INFO.title}</p>
                  
                  <div className="flex gap-2.5">
                    <div className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-mono">
                      GPA 3.41
                    </div>
                    <div className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-mono">
                      Honors
                    </div>
                    <div className="px-2 py-1 rounded bg-indigo-950/40 border border-indigo-900/50 text-[10px] text-indigo-300 font-mono">
                      LangGraph
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Biography Content */}
          <div className="lg:col-span-7">
            <motion.div
              id="about-header"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                <span>Executive Bio</span>
              </div>
              
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                Pioneering intelligence from retrieval pipelines to autonomous execution.
              </h2>

              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans font-light">
                {PERSONAL_INFO.summary}
              </p>

              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-sans">
                Mohamed is an honors graduate in Computer Science from Helwan University. Combining strong theoretical foundations with intensive production implementation experience, he bridges the gap between deep academic research and scalable, reliable enterprise AI. From crafting multi-agent orchestrators in <strong className="text-white">LangGraph</strong> to monitoring LLM evaluation and deploying with custom MLOps, Mohamed architects highly optimized NLP pipelines with absolute precision.
              </p>

              {/* Grid of highlights */}
              <div id="about-highlights-grid" className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
                {highlights.map((h, idx) => {
                  const Icon = h.icon;
                  return (
                    <motion.div
                      key={idx}
                      id={`about-highlight-card-${idx}`}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-900/60 hover:bg-zinc-900/50 hover:border-zinc-800 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-zinc-950 flex items-center justify-center border border-zinc-800 mb-3 group-hover:text-indigo-400 group-hover:border-indigo-500/20 transition-colors">
                        <Icon className="w-4 h-4 text-zinc-400 group-hover:text-indigo-400" />
                      </div>
                      <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider mb-1.5">
                        {h.title}
                      </h4>
                      <p className="text-zinc-500 text-[11px] leading-relaxed">
                        {h.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
