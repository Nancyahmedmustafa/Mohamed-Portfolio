import React from "react";
import { motion } from "motion/react";
import { Cpu, Github, ExternalLink, Award, Sparkles, BookOpen, MessageSquare } from "lucide-react";
import { PROJECTS } from "../data";

export default function Projects() {
  // Map icons to projects for visual interest
  const projectIcons: { [key: string]: React.ComponentType<any> } = {
    "proj-codem8": MessageSquare,
    "proj-arxivlens": BookOpen,
    "proj-estedlal": Cpu
  };

  const borderClasses: { [key: string]: string } = {
    "proj-codem8": "glow-border-indigo",
    "proj-arxivlens": "glow-border-purple",
    "proj-estedlal": "glow-border-emerald"
  };

  const accentClasses: { [key: string]: string } = {
    "proj-codem8": "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    "proj-arxivlens": "text-purple-400 bg-purple-500/10 border-purple-500/20",
    "proj-estedlal": "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
  };

  return (
    <section id="projects" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute right-[10%] top-[20%] w-[400px] h-[400px] bg-purple-950/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div id="projects-header" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Technical Milestones</span>
            </div>
            <h2 className="font-display font-bold text-3.5xl sm:text-4.5xl text-white tracking-tight">
              Featured Research & Engineering
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm font-sans max-w-xl">
              Showcasing production-ready multi-agent workflows, multimodal academic ingestion models, and benchmarked NLP retrieval systems.
            </p>
          </div>

          <div className="flex gap-4 self-start font-mono text-xs">
            <span className="px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-500 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              Agentic
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-500 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Production RAG
            </span>
          </div>
        </div>

        {/* Bento Grid */}
        <div id="projects-bento-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {PROJECTS.map((project, idx) => {
            const ProjectIcon = projectIcons[project.id] || Cpu;
            const borderGlowClass = borderClasses[project.id] || "glow-border-indigo";
            const accentStyle = accentClasses[project.id] || "text-indigo-400 bg-indigo-500/10 border-indigo-500/20";

            return (
              <motion.div
                key={project.id}
                id={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`flex flex-col justify-between p-7 rounded-2xl bg-zinc-900/30 border border-zinc-900/80 hover:bg-zinc-900/50 hover:shadow-2xl transition-all duration-300 backdrop-blur-sm relative group overflow-hidden ${borderGlowClass}`}
              >
                {/* Visual glass gradient highlight */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/[0.02] to-transparent pointer-events-none rounded-tr-2xl" />

                <div className="space-y-6">
                  {/* Top line info */}
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-xl border ${accentStyle}`}>
                      <ProjectIcon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-zinc-500 font-medium">
                      {project.period}
                    </span>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="font-display font-bold text-xl text-white group-hover:text-white transition-colors mb-1.5">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs text-zinc-400 font-light">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Highlights/Bullet points */}
                  <div className="space-y-3.5">
                    {project.description.map((desc, dIdx) => (
                      <p key={dIdx} className="text-zinc-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                        {desc}
                      </p>
                    ))}
                  </div>

                  {/* Impact Highlight Badge */}
                  {project.impact && (
                    <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-900 font-sans text-xs flex items-start gap-2.5">
                      <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-zinc-300 leading-relaxed">
                        <strong className="text-white font-medium">Impact:</strong> {project.impact}
                      </span>
                    </div>
                  )}
                </div>

                {/* Footer specs */}
                <div className="mt-8 pt-6 border-t border-zinc-900 space-y-4">
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono text-zinc-500 bg-zinc-950 border border-zinc-900 hover:text-zinc-300 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="flex items-center gap-3.5 pt-2">
                    {project.githubUrl && (
                      <a
                        id={`project-${project.id}-github`}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1.5 group/link"
                      >
                        <Github className="w-3.5 h-3.5 text-zinc-500 group-hover/link:text-white transition-colors" />
                        Code Repository
                        <ExternalLink className="w-3 h-3 opacity-40 group-hover/link:opacity-100 transition-opacity" />
                      </a>
                    )}
                    
                    {!project.liveUrl && (
                      <span className="text-[10px] font-mono text-zinc-600 italic cursor-default select-none ml-auto">
                        Live sandbox offline
                      </span>
                    )}
                  </div>
                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
