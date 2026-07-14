import React, { useState } from "react";
import { motion } from "motion/react";
import { Cpu, Cloud, Brain, Eye, Database, Sparkles, Code2, LineChart } from "lucide-react";
import { SKILL_CATEGORIES } from "../data";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Map icon names to lucide icons
  const icons: { [key: string]: React.ComponentType<any> } = {
    Cpu: Cpu,
    Cloud: Cloud,
    Brain: Brain,
    Eye: Eye,
    Database: Database
  };

  return (
    <section id="skills" className="py-24 bg-black relative overflow-hidden">
      {/* Background aurora */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-950/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div id="skills-header" className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-widest">
            <Code2 className="w-4 h-4" />
            <span>Stack Verification</span>
          </div>
          <h2 className="font-display font-bold text-3.5xl sm:text-4.5xl text-white tracking-tight">
            Technical Matrix & Capabilities
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm font-sans">
            Quantified proficiency across core AI, ML models, neural architectures, data modeling systems, and orchestration networks.
          </p>
        </div>

        {/* Skill Category Grid */}
        <div id="skills-categories-container" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const IconComponent = icons[category.iconName] || Cpu;

            return (
              <motion.div
                key={category.title}
                id={`skill-category-${category.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 backdrop-blur-sm shadow-xl hover:shadow-indigo-500/5 group"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 group-hover:text-indigo-400 group-hover:border-indigo-500/20 transition-all">
                    <IconComponent className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white tracking-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Skills progress bar list */}
                <div className="space-y-5">
                  {category.skills.map((skill, sIdx) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-400 group-hover:text-zinc-300 transition-colors font-medium">
                          {skill.name}
                        </span>
                        <span className="text-zinc-500">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Progress Bar Track */}
                      <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-900/40">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: sIdx * 0.05, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            );
          })}

          {/* Special Custom Bento Card: Model Evaluation standards */}
          <motion.div
            id="skills-frameworks-spec-card"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900/40 to-indigo-950/20 border border-indigo-900/40 backdrop-blur-sm shadow-xl flex flex-col justify-between col-span-1 md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-3 lg:gap-6 lg:items-center"
          >
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2 text-indigo-400 font-mono text-[10px] tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Production Evaluation Standard</span>
              </div>
              <h3 className="font-display font-bold text-xl text-white tracking-tight">
                Rigorous AI Testing, Observability & Validation Systems
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed">
                Mohamed Maher doesn't just build models; he rigorously validates them. Utilizing advanced framework evaluation pipelines including <strong className="text-zinc-200">RAGAs</strong> and <strong className="text-zinc-200">DeepEval</strong>, integrated with granular observability backends through <strong className="text-zinc-200">LangSmith</strong> and <strong className="text-zinc-200">Phoenix</strong>, his systems are benchmarked for hallucination resistance, answer correctness, semantic similarity, and real-world retrieval thresholds.
              </p>
            </div>

            <div className="mt-6 lg:mt-0 lg:col-span-1 flex flex-wrap gap-2 justify-start lg:justify-end">
              {["RAGAs", "DeepEval", "LangSmith", "Phoenix", "Neo4j", "LangGraph", "Docker"].map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-zinc-950 text-indigo-300 border border-indigo-500/20 shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
