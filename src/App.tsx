import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import CertificationsAndAwards from "./components/CertificationsAndAwards";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import { MessageSquare, Cpu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating chat button after scrolling past hero section (e.g., 500px)
      setShowFloatingBtn(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 font-sans text-zinc-100 overflow-x-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Dynamic sticky navigation */}
      <Navbar onOpenChat={() => setChatOpen(true)} />

      {/* Hero section with aurora background shapes and typing animation */}
      <Hero onOpenChat={() => setChatOpen(true)} />

      {/* Executive Story-Driven Bio */}
      <About />

      {/* Featured Research & Software Engineering Projects */}
      <Projects />

      {/* Career Timeline of Internships & Positions */}
      <Experience />

      {/* Detailed Technical Skills Matrix */}
      <Skills />

      {/* Awards, Certifications, and Leadership accomplishments */}
      <CertificationsAndAwards />

      {/* Contact Form, Direct Channels, and Footers */}
      <Footer onOpenChat={() => setChatOpen(true)} />

      {/* The Floating AI Twin Chatbot Window */}
      <Chatbot isOpen={chatOpen} onClose={() => setChatOpen(false)} />

      {/* Floating Action Button (Shows up on scroll) */}
      <AnimatePresence>
        {showFloatingBtn && !chatOpen && (
          <motion.button
            id="floating-ai-twin-trigger"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={() => setChatOpen(true)}
            className="fixed bottom-6 right-6 p-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-600/30 hover:scale-105 hover:from-indigo-500 hover:to-purple-500 transition-all z-40 flex items-center justify-center group"
            title="Ask Mohamed's Virtual Twin"
          >
            <MessageSquare className="w-5.5 h-5.5 group-hover:rotate-12 transition-transform" />
            
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2.5 transition-all duration-300 font-mono text-xs uppercase tracking-wider font-semibold">
              Ask AI Twin
            </span>

            {/* Glowing corner notification dot */}
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
