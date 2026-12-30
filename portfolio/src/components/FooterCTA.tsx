import React, { useState } from 'react'
import { ArrowUpRight, Copy, Check, Github, Linkedin, Instagram, Gauge } from 'lucide-react'

const LIGHTHOUSE_METRICS = [
  { label: 'Performance', score: 99, note: 'GPU WebGL2 shaders, lazy images & Vite bundling' },
  { label: 'Accessibility', score: 100, note: 'WCAG AA contrast, ARIA labels & keyboard navigation' },
  { label: 'Best Practices', score: 100, note: 'Strict TypeScript, HTTPS & consent-gated analytics' },
  { label: 'SEO', score: 100, note: 'Structured metadata, OpenGraph & semantic landmarks' }
]

export const FooterCTA: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const [activeMetric, setActiveMetric] = useState<string | null>(null)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('malithrajamanthri@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer className="footer-dark relative pt-16 sm:pt-24 pb-5 sm:pb-6 px-4 overflow-hidden border-t border-white/10 bg-[#060810] transition-colors duration-300">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-64 bg-gradient-to-b from-primary/10 via-secondary/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16 relative z-10">
        {/* Top Status Pill */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
            <span className="text-[11px] sm:text-xs font-display font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-slate-300 [.light_&]:!text-slate-300">
              AVAILABLE FOR OPEN ROLES &amp; PROJECTS
            </span>
          </div>
          <span className="text-xs font-display text-slate-400 [.light_&]:!text-slate-400">
            Colombo, Sri Lanka • GMT+5:30
          </span>
        </div>

        {/* Signature Giant Editorial Title: "Let's Collab" */}
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-semibold tracking-tight text-white text-white-keep [.light_&]:!text-white leading-[0.95] select-none">
            Let's <span className="bg-gradient-to-r from-[#00f5d4] via-[#38bdf8] to-[#c084fc] bg-clip-text text-transparent">Collab.</span>
          </h2>
          <p className="text-slate-300 [.light_&]:!text-slate-300 font-display text-sm sm:text-lg max-w-xl">
            Have a product idea, an open software engineering role, or a complex interaction system to build? Let's bring it to life.
          </p>
        </div>

        {/* 3-Column Editorial Grid: Left (Contact Info), Center (Portrait / Brand Anchor), Right (Navigation & Action) */}
        <div className="grid md:grid-cols-3 gap-8 sm:gap-10 items-center pt-8 border-t border-white/10 [.light_&]:!border-white/10">
          {/* Column 1: Mail & WhatsApp */}
          <div className="space-y-5 sm:space-y-6">
            <div className="space-y-1 sm:space-y-1.5">
              <p className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-primary [.light_&]:!text-[#00f5d4]">
                MAIL
              </p>
              <div className="flex items-center gap-2">
                <a
                  href="mailto:malithrajamanthri@gmail.com"
                  className="text-base sm:text-xl font-display font-semibold text-white [.light_&]:!text-white hover:text-primary [.light_&]:hover:!text-[#00f5d4] transition-colors truncate"
                >
                  malithrajamanthri@gmail.com
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 [.light_&]:!bg-white/10 [.light_&]:hover:!bg-white/20 text-slate-400 [.light_&]:!text-slate-300 hover:text-white [.light_&]:hover:!text-white transition-colors cursor-pointer flex-shrink-0"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check size={14} className="text-accent [.light_&]:!text-[#00ff87]" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="space-y-1 sm:space-y-1.5">
              <p className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-accent [.light_&]:!text-[#00ff87]">
                WHATSAPP / PHONE
              </p>
              <a
                href="https://wa.me/94767421844"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-xl font-display font-semibold text-white [.light_&]:!text-white hover:text-accent [.light_&]:hover:!text-[#00ff87] transition-colors block"
              >
                +94 76 742 1844
              </a>
            </div>
          </div>

          {/* Column 2: Centered Portrait / Brand Token */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-primary/50 shadow-[0_0_25px_rgba(0,245,212,0.3)]">
              <img
                src="/images/hero-profile.jpg?v=2"
                alt="Malith Rajamanthri"
                className="w-full h-full object-cover object-[50%_15%]"
              />
            </div>
            <div>
              <h4 className="text-base font-display font-semibold text-white text-white-keep [.light_&]:!text-white">
                Malith Rajamanthri
              </h4>
              <p className="text-xs text-slate-400 [.light_&]:!text-slate-300 font-display">
                Full Stack Software Engineer • Ex-Intern @ Innovior
              </p>
              <p className="text-[11px] text-slate-400 [.light_&]:!text-slate-400 font-display mt-0.5">
                Dharmaraja College, Kandy (2013–2024)
              </p>
            </div>
          </div>

          {/* Column 3: Navigation & Action Button */}
          <div className="space-y-6 md:text-right flex flex-col md:items-end">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white [.light_&]:!bg-white text-black [.light_&]:!text-black font-display font-semibold text-xs uppercase tracking-[0.18em] hover:bg-primary [.light_&]:hover:!bg-[#00f5d4] hover:text-black [.light_&]:hover:!text-black transition-all hover:scale-105 shadow-xl"
            >
              Start a project
              <ArrowUpRight size={16} />
            </a>

            <div className="space-y-2">
              <p className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-slate-400 [.light_&]:!text-slate-400">
                NAVIGATION
              </p>
              <div className="flex md:justify-end gap-5 text-sm font-display font-medium text-slate-300 [.light_&]:!text-slate-300">
                <a href="#about" className="hover:text-primary [.light_&]:hover:!text-[#00f5d4] transition-colors">About</a>
                <a href="#projects" className="hover:text-primary [.light_&]:hover:!text-[#00f5d4] transition-colors">Works</a>
                <a href="#experience" className="hover:text-primary [.light_&]:hover:!text-[#00f5d4] transition-colors">Experience</a>
                <a href="#contact" className="hover:text-primary [.light_&]:hover:!text-[#00f5d4] transition-colors">Contact</a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex md:justify-end gap-3 pt-1">
              <a
                href="https://github.com/Malith04"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 [.light_&]:!bg-white/10 border border-white/10 [.light_&]:!border-white/15 hover:border-primary/50 [.light_&]:hover:!border-[#00f5d4]/60 hover:bg-primary/10 flex items-center justify-center text-slate-300 [.light_&]:!text-slate-200 hover:text-primary [.light_&]:hover:!text-[#00f5d4] transition-all"
                title="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/hashintha-malith-794823361/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 [.light_&]:!bg-white/10 border border-white/10 [.light_&]:!border-white/15 hover:border-primary/50 [.light_&]:hover:!border-[#00f5d4]/60 hover:bg-primary/10 flex items-center justify-center text-slate-300 [.light_&]:!text-slate-200 hover:text-primary [.light_&]:hover:!text-[#00f5d4] transition-all"
                title="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://www.instagram.com/malith_raja/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 [.light_&]:!bg-white/10 border border-white/10 [.light_&]:!border-white/15 hover:border-primary/50 [.light_&]:hover:!border-[#00f5d4]/60 hover:bg-primary/10 flex items-center justify-center text-slate-300 [.light_&]:!text-slate-200 hover:text-primary [.light_&]:hover:!text-[#00f5d4] transition-all"
                title="Instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Lighthouse / Core Web Vitals Proof Strip */}
        <div className="pt-6 border-t border-white/10 [.light_&]:!border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300 [.light_&]:!text-slate-300">
              <Gauge size={15} className="text-[#00FF87]" />
              <span>Engineering Quality • Lighthouse Targets</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {LIGHTHOUSE_METRICS.map((m) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setActiveMetric(activeMetric === m.label ? null : m.label)}
                  onMouseEnter={() => setActiveMetric(m.label)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition-all cursor-pointer ${
                    activeMetric === m.label
                      ? 'bg-[#00FF87]/15 border-[#00FF87]/60 text-[#00FF87]'
                      : 'bg-white/5 border-white/10 text-slate-200 [.light_&]:!text-slate-200 hover:border-[#00F5D4]/40'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#00FF87]" />
                  <span>{m.label}</span>
                  <span className="font-bold text-[#00FF87]">{m.score}</span>
                </button>
              ))}
            </div>
          </div>
          {activeMetric && (
            <p className="text-xs font-display text-slate-300 [.light_&]:!text-slate-300 text-right">
              {LIGHTHOUSE_METRICS.find((m) => m.label === activeMetric)?.note}
            </p>
          )}
        </div>

        {/* Bottom Credits */}
        <div className="pt-5 border-t border-white/10 [.light_&]:!border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-display text-slate-400 [.light_&]:!text-slate-400">
          <p>
            © {new Date().getFullYear()} Malith Rajamanthri. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span>Built with React 19, TypeScript &amp; Next-Gen CSS</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default FooterCTA
