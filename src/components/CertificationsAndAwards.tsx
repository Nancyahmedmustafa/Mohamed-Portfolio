import React from "react";
import { motion } from "motion/react";
import { Award, ShieldAlert, GraduationCap, Users, Heart, ExternalLink, Sparkles, Trophy, CheckCircle2 } from "lucide-react";
import { CERTIFICATIONS, AWARDS, LEADERSHIPS } from "../data";

export default function CertificationsAndAwards() {
  return (
    <section id="credentials" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background aurora blur */}
      <div className="absolute right-[5%] bottom-[5%] w-[320px] h-[320px] bg-emerald-950/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div id="credentials-header" className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest">
            <Trophy className="w-4 h-4" />
            <span>Honors & Validation</span>
          </div>
          <h2 className="font-display font-bold text-3.5xl sm:text-4.5xl text-white tracking-tight">
            Accolades, Certifications & Leadership
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm font-sans">
            Recognizing professional excellence through competitive hackathons, accredited global certifications, and extensive leadership.
          </p>
        </div>

        {/* 3-Column Premium Layout */}
        <div id="credentials-columns-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: Hackathon Victories & Awards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 mb-2 px-1">
              <Trophy className="w-4.5 h-4.5 text-indigo-400" />
              <h3 className="font-display font-bold text-lg text-white">
                Hackathon Victories
              </h3>
            </div>

            <div className="space-y-6">
              {AWARDS.map((award, idx) => (
                <motion.div
                  key={award.title + idx}
                  id={`award-card-${idx}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 transition-all group overflow-hidden relative"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/5 to-transparent rounded-tr-2xl" />
                  
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-indigo-950/40 border border-indigo-900/50 text-indigo-300 font-mono text-[9px] uppercase tracking-wider">
                        {award.date}
                      </span>
                      <h4 className="font-display font-bold text-base text-white group-hover:text-indigo-400 transition-colors mt-2">
                        {award.title}
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 mt-1">
                        {award.event}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 text-zinc-400 text-xs list-none pl-0">
                    {award.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* COLUMN 2: Leadership & Community (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5 mb-2 px-1">
              <Users className="w-4.5 h-4.5 text-emerald-400" />
              <h3 className="font-display font-bold text-lg text-white">
                Technical Leadership
              </h3>
            </div>

            <div className="space-y-6">
              {LEADERSHIPS.map((lead, idx) => (
                <motion.div
                  key={lead.role + idx}
                  id={`leadership-card-${idx}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800/80 transition-all group relative"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-tr-2xl" />

                  <span className="px-2 py-0.5 rounded bg-emerald-950/30 border border-emerald-900/40 text-emerald-300 font-mono text-[9px] uppercase tracking-wider">
                    {lead.period}
                  </span>

                  <h4 className="font-display font-bold text-base text-white group-hover:text-emerald-400 transition-colors mt-2">
                    {lead.role}
                  </h4>
                  <p className="font-mono text-[11px] text-zinc-500 mb-4 mt-0.5">
                    {lead.organization}
                  </p>

                  <ul className="space-y-2 text-zinc-400 text-xs list-none pl-0">
                    {lead.description.map((desc, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2 leading-relaxed">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* COLUMN 3: Global Certifications (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center gap-2.5 mb-2 px-1">
              <GraduationCap className="w-4.5 h-4.5 text-purple-400" />
              <h3 className="font-display font-bold text-lg text-white">
                Certifications
              </h3>
            </div>

            <div className="space-y-3.5">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.name}
                  id={`cert-card-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="p-4 rounded-xl bg-zinc-900/20 border border-zinc-900 hover:border-zinc-800 transition-colors flex items-start gap-3 group"
                >
                  <div className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-500 group-hover:text-purple-400 group-hover:border-purple-500/20 transition-all shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs sm:text-sm text-zinc-300 group-hover:text-white transition-colors">
                      {cert.name}
                    </h4>
                    <p className="font-sans text-[11px] text-zinc-500 mt-0.5">
                      {cert.issuer}
                    </p>
                    <span className="font-mono text-[9px] text-zinc-600 inline-block mt-1">
                      {cert.date}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
