import React, { useState, useEffect } from "react";
import { Cpu, MessageSquare, Briefcase, Award, GraduationCap, Menu, X, Github, Linkedin, Brain } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Navbar({ onOpenChat }: { onOpenChat: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background shift
      setScrolled(window.scrollY > 20);

      // Progress bar calculation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about", icon: Brain },
    { name: "Projects", href: "#projects", icon: Cpu },
    { name: "Experience", href: "#experience", icon: Briefcase },
    { name: "Skills", href: "#skills", icon: Cpu },
    { name: "Credentials", href: "#credentials", icon: Award },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-950/75 backdrop-blur-xl border-b border-zinc-900/60 py-3 shadow-lg shadow-black/20"
          : "bg-transparent py-5"
      }`}
    >
      {/* Scroll Progress Bar */}
      <div
        id="scroll-progress-bar"
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            id="nav-logo"
            href="#hero"
            className="group flex items-center gap-2.5"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Cpu className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-indigo-400 opacity-0 group-hover:opacity-20 transition-opacity blur-md" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="font-mono text-[10px] text-zinc-500 tracking-wider uppercase">
                AI / ML Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase()}`}
                  href={link.href}
                  className="px-4 py-2 rounded-full text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-900/50 transition-all duration-200 flex items-center gap-1.5"
                >
                  <Icon className="w-3.5 h-3.5 opacity-60" />
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              id="nav-social-github"
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              id="nav-social-linkedin"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              id="nav-cta-ai-chat"
              onClick={onOpenChat}
              className="relative px-4 py-2 rounded-full bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-medium text-sm transition-all duration-200 flex items-center gap-2 group shadow-sm hover:shadow-indigo-500/10"
            >
              <MessageSquare className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
              Ask My AI Twin
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="nav-mobile-ai-chat-btn"
              onClick={onOpenChat}
              className="p-2 rounded-full bg-indigo-600/10 text-indigo-400 border border-indigo-500/20"
              title="AI Twin"
            >
              <MessageSquare className="w-4 h-4" />
            </button>
            <button
              id="nav-mobile-hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-menu" className="md:hidden bg-zinc-950 border-b border-zinc-900 py-4 px-4 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                id={`mobile-nav-link-${link.name.toLowerCase()}`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-900 text-sm font-medium transition-colors"
              >
                <Icon className="w-4 h-4 text-zinc-500" />
                {link.name}
              </a>
            );
          })}
          <div className="flex items-center gap-2 pt-4 border-t border-zinc-900 px-4">
            <a
              id="mobile-nav-github"
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white flex-1 flex justify-center"
            >
              <Github className="w-4 h-4 mr-2" /> GitHub
            </a>
            <a
              id="mobile-nav-linkedin"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white flex-1 flex justify-center"
            >
              <Linkedin className="w-4 h-4 mr-2" /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
