import React from 'react'
import { Terminal, ArrowUpRight, Cpu, Sparkles, Layers } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import MagneticButton from './MagneticButton'

const PhilosophyStatement: React.FC = () => {
  return (
    <section className="manifesto-dark relative w-full py-24 sm:py-32 overflow-hidden border-y border-white/10 bg-[#060810] transition-colors duration-300">
      {/* Background ambient lighting (zero-blur radial gradients for 60fps scroll) */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-72 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(0, 245, 212, 0.14) 0%, rgba(121, 40, 202, 0.08) 45%, transparent 75%)'
        }}
      />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[300px] pointer-events-none rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0, 245, 212, 0.09) 0%, rgba(121, 40, 202, 0.06) 45%, transparent 70%)'
        }}
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 text-center relative z-10 space-y-10">
        {/* Magnetic Kicker Tag */}
        <div className="flex justify-center">
          <MagneticButton strength={0.35} innerStrength={0.15}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/15 hover:border-primary/50 backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#00F5D4] shadow-[0_0_8px_#00F5D4] animate-pulse" />
              <Terminal size={14} className="text-[#00F5D4]" />
              <span className="text-slate-200 font-display font-semibold text-xs tracking-[0.22em] uppercase">
                Engineering Manifesto
              </span>
            </div>
          </MagneticButton>
        </div>

        {/* Scroll Reveal Text with High-Contrast Typography */}
        <ScrollReveal
          baseOpacity={0.3}
          enableBlur={false}
          baseRotation={2}
          containerClassName="my-0"
          textClassName="text-2xl sm:text-4xl md:text-5xl font-display font-bold text-white [.light_&]:text-slate-900 leading-[1.35] tracking-tight"
          rotationEnd="bottom bottom"
          wordAnimationEnd="bottom bottom-=15%"
        >
          I craft high-performance web architectures and immersive digital experiences — turning complex engineering challenges into fluid, verified software that scales effortlessly.
        </ScrollReveal>

        {/* Subtitle / Signature line */}
        <p className="text-sm sm:text-base text-slate-300 [.light_&]:text-slate-600 font-display font-normal max-w-2xl mx-auto tracking-wide leading-relaxed">
          Bridging design intuition with scalable full-stack architectures, 3D spatial visualizers, and sub-16ms micro-interactions.
        </p>

        {/* Magnetic Capability Chips */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <MagneticButton strength={0.25} innerStrength={0.1}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/40 text-xs font-display text-slate-300 transition-colors shadow-sm">
              <Cpu size={13} className="text-[#00F5D4]" />
              <span>Next.js 15 &amp; React 19 Architecture</span>
            </div>
          </MagneticButton>

          <MagneticButton strength={0.25} innerStrength={0.1}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/40 text-xs font-display text-slate-300 transition-colors shadow-sm">
              <Layers size={13} className="text-[#00FF87]" />
              <span>Spatial 3D Canvas &amp; WebGL</span>
            </div>
          </MagneticButton>

          <MagneticButton strength={0.25} innerStrength={0.1}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-secondary/50 text-xs font-display text-slate-300 transition-colors shadow-sm">
              <Sparkles size={13} className="text-[#7928CA]" />
              <span>Sub-16ms Micro-Interactions</span>
            </div>
          </MagneticButton>
        </div>

        {/* Magnetic Primary CTA Button */}
        <div className="pt-4 flex justify-center">
          <MagneticButton
            href="#projects"
            strength={0.4}
            innerStrength={0.2}
            className="manifesto-cta inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-black font-display font-semibold text-xs sm:text-sm uppercase tracking-[0.18em] hover:bg-[#00F5D4] hover:text-black transition-all hover:scale-105 shadow-xl hover:shadow-[0_0_30px_rgba(0,245,212,0.4)]"
          >
            <span>Explore Flagship Projects</span>
            <ArrowUpRight size={16} />
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}

export default PhilosophyStatement

