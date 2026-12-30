import React from 'react'
import { motion } from 'framer-motion'
import { Layers, ArrowRight } from 'lucide-react'
import DriftWall, { DriftWallItem } from './DriftWall'
import SplitText from './SplitText'

const driftProjectItems: DriftWallItem[] = [
  { image: '/images/impactecho-app.png', title: 'ImpactEcho — Cause Network Platform', href: '#projects' },
  { image: '/images/soundwave-ui.jpg', title: 'SoundWave — Music Streaming Ecosystem', href: '#projects' },
  { image: '/images/agrosmart-ui.jpg', title: 'AgroSmart 2.0 — 3D IoT Farm System', href: '#projects' },
  { image: '/images/drivelanka-ui.jpg', title: 'DriveLanka — Smart Fleet Management', href: '#projects' },
  { image: '/images/impactecho-preview.png', title: 'ImpactEcho — 24h Stories & Reels', href: '#projects' },
  { image: '/images/mockup-phone.jpg', title: 'ImpactEcho — Mobile Experience', href: '#projects' },
  { image: '/images/mockup-laptop.jpg', title: 'Innovior — Enterprise Cloud Platform', href: '#projects' },
  { image: '/images/mockup-mobile.jpg', title: 'Studio Interactive — UI/UX Design System', href: '#projects' },
  { image: '/images/portfolio-ui.jpg', title: 'Next.js 15 & React 19 Architecture', href: '#projects' },
  { image: '/images/pos-system-ui.jpg', title: 'Smart POS & Retail Analytics Engine', href: '#projects' }
]

const ProjectDriftWall: React.FC = () => {
  return (
    <section id="drift-showcase" className="relative w-full py-20 overflow-hidden bg-transparent">
      {/* Header Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-10 text-center relative z-20">
        <div className="flex flex-col items-center">
          {/* Section Kicker Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A880]/15 [.light_&]:bg-amber-500/15 border border-[#C5A880]/35 [.light_&]:border-amber-600/35 shadow-[0_0_20px_rgba(197,168,128,0.2)] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#00F5D4] [.light_&]:bg-teal-500 shadow-[0_0_8px_#00F5D4] animate-pulse" />
            <span className="text-[#E7CEAB] [.light_&]:text-amber-800 font-display font-semibold text-xs tracking-[0.25em] uppercase">
              3D Interactive Spatial Drift
            </span>
          </div>

          {/* Section Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white [.light_&]:text-slate-900 leading-tight">
            <SplitText tag="span" text="Featured" className="mr-[0.28em]" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
            <SplitText tag="span" text="Projects & Architectures" charClassName="text-gradient" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
          </h2>

          <p className="mt-3 text-slate-300 [.light_&]:text-slate-600 text-sm sm:text-base max-w-2xl font-display leading-relaxed">
            A dynamic, perspective-tilted spatial wall displaying real-world web applications, IoT telemetries, and design systems. Hover any tile to lift and illuminate; click to explore in depth.
          </p>
        </div>
      </div>

      {/* 3D DriftWall Interactive Canvas (Edge-to-Edge Full Screen Width) */}
      <div className="relative w-full h-[480px] sm:h-[640px] lg:h-[760px] overflow-hidden">
        {/* Top & Bottom Ambient Edge Fade */}
        <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-ink via-ink/75 to-transparent [.light_&]:from-sky-100/70 [.light_&]:via-sky-50/20 z-10 pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-ink via-ink/75 to-transparent [.light_&]:from-sky-100/70 [.light_&]:via-sky-50/20 z-10 pointer-events-none" />

        {/* Ambient Center Glow (zero-blur radial gradient for 60fps compositing) */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] rounded-full pointer-events-none z-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0, 245, 212, 0.12) 0%, rgba(121, 40, 202, 0.08) 45%, transparent 72%)'
          }}
        />

        {/* React Bits DriftWall Component */}
        <DriftWall
          items={driftProjectItems}
          columns={5}
          tileWidth={250}
          tileHeight={158}
          gap={20}
          radius={16}
          tilt={10}
          turn={-6}
          roll={0}
          perspective={1400}
          depth={80}
          speed={36}
          direction="up"
          variance={0.4}
          parallax={0.5}
          lift={28}
          fade={0.15}
          dim={0.65}
          overlayColor="#070914"
        />
      </div>

      {/* Action Footer Button to full projects */}
      <div className="mt-8 flex justify-center relative z-20">
        <motion.a
          href="#projects"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2.5 rounded-full bg-white/10 hover:bg-white/20 [.light_&]:bg-gradient-to-r [.light_&]:from-slate-900 [.light_&]:via-sky-900 [.light_&]:to-slate-900 [.light_&]:hover:from-teal-700 [.light_&]:hover:to-sky-700 border border-white/20 hover:border-primary/60 [.light_&]:border-teal-500/40 px-6 py-3 text-xs sm:text-sm font-display font-semibold uppercase tracking-[0.16em] text-white text-white-keep transition-all backdrop-blur-md shadow-xl"
        >
          <Layers size={16} className="text-[#00F5D4] [.light_&]:text-cyan-300" />
          <span>View Detailed Case Studies &amp; Code</span>
          <ArrowRight size={15} />
        </motion.a>
      </div>
    </section>
  )
}

export default ProjectDriftWall
