import React from "react";
import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin, Sparkles, GraduationCap } from "lucide-react";
import { EXPERIENCES, EDUCATION } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-black relative overflow-hidden">
      {/* Background aurora */}
      <div className="absolute left-[5%] top-[10%] w-[300px] h-[300px] bg-emerald-950/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div id="experience-header" className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest">
            <Briefcase className="w-4 h-4 animate-pulse" />
            <span>Career Odyssey</span>
          </div>
          <h2 className="font-display font-bold text-3.5xl sm:text-4.5xl text-white tracking-tight">
            Professional Experience & Timeline
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm font-sans max-w-md mx-auto">
            A chronological timeline detailing internships, training programs, and mentorship endeavors driving the frontlines of AI.
          </p>
        </div>

        {/* Timeline body */}
        <div className="relative border-l border-zinc-800 ml-4 md:ml-32 pl-6 md:pl-12 space-y-12">
          
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              id={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[31px] md:-left-[55px] top-1.5 w-5.5 h-5.5 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:border-emerald-500/50 group-hover:scale-110 transition-all shadow-lg z-10">
                <div className="h-2 w-2 rounded-full bg-zinc-600 group-hover:bg-emerald-400 transition-colors" />
              </div>

              {/* Year Label left of timeline in desktop */}
              <div className="hidden md:block absolute -left-[165px] top-2 w-[110px] text-right font-mono text-xs text-zinc-500 font-medium">
                {exp.period.split("–")[0]}
              </div>

              {/* Experience Card */}
              <div className="p-6 rounded-2xl bg-zinc-900/30 hover:bg-zinc-900/50 border border-zinc-900/80 hover:border-zinc-800 transition-all duration-300 backdrop-blur-sm shadow-xl shadow-black/10">
                
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-emerald-400 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs text-indigo-400 font-medium mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                      {exp.type}
                    </span>
                    {exp.duration && (
                      <span className="px-2 py-0.5 rounded bg-indigo-950/40 border border-indigo-900/40 text-indigo-300">
                        {exp.duration}
                      </span>
                    )}
                  </div>
                </div>

                {/* Sub details */}
                <div className="flex flex-wrap items-center gap-4 text-zinc-500 text-xs mb-4 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 opacity-60" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 opacity-60" />
                    {exp.location}
                  </span>
                </div>

                {/* Bullets */}
                <ul className="space-y-2 text-zinc-400 text-xs sm:text-sm list-none pl-0">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-indigo-500/60 mt-1.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}

          {/* Education entry merged into timeline at bottom */}
          <motion.div
            id="timeline-education"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group pt-4"
          >
            {/* Timeline Indicator Node */}
            <div className="absolute -left-[31px] md:-left-[55px] top-6.5 w-5.5 h-5.5 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:border-indigo-500/50 group-hover:scale-110 transition-all shadow-lg z-10">
              <GraduationCap className="w-3 h-3 text-zinc-500 group-hover:text-indigo-400 transition-colors" />
            </div>

            {/* Year Label left of timeline in desktop */}
            <div className="hidden md:block absolute -left-[165px] top-7 w-[110px] text-right font-mono text-xs text-zinc-500 font-medium">
              {EDUCATION.period.split("–")[0]}
            </div>

            {/* Experience Card */}
            <div className="p-6 rounded-2xl bg-zinc-900/10 border border-zinc-900/50 hover:bg-zinc-900/30 hover:border-zinc-800/80 transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-indigo-400 transition-colors">
                    {EDUCATION.degree}
                  </h3>
                  <p className="font-mono text-xs text-indigo-400 font-medium mt-0.5">
                    {EDUCATION.institution}
                  </p>
                </div>
                <div className="px-2 py-0.5 rounded bg-indigo-950/40 border border-indigo-900/40 text-indigo-300 font-mono text-[10px]">
                  Academic Alumnus
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 text-zinc-500 text-xs mb-3 font-mono">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 opacity-60" />
                  {EDUCATION.period}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 opacity-60" />
                  {EDUCATION.location}
                </span>
              </div>

              <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed">
                {EDUCATION.details}
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
