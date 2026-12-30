import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ResumeDownload from './ResumeDownload'
import ProfileCard from './ProfileCard'
import SplitText from './SplitText'

interface HeroProps {
  isLoading?: boolean
}

const titles = [
  'Full Stack Software Engineer',
  'Ex-Full Stack Developer Intern @ Innovior',
  'BSc (Hons) Computer Science @ NIBM',
  'Dharmaraja College Kandy Alumnus (11 Yrs)',
  'Next.js, React, Nest.JS & Cloud Architect',
  'SoundWave & AgroSmart System Creator'
]

const Hero = ({ isLoading = false }: HeroProps) => {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const revealed = !isLoading

  useEffect(() => {
    if (!revealed) return
    const currentTitle = titles[index % titles.length]
    if (text.length < currentTitle.length) {
      const timeout = setTimeout(() => {
        setText(currentTitle.slice(0, text.length + 1))
      }, 65)
      return () => clearTimeout(timeout)
    }

    const timeout = setTimeout(() => {
      setText('')
      setIndex(index + 1)
    }, 2200)
    return () => clearTimeout(timeout)
  }, [text, index, revealed])

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden bg-transparent select-none px-4 sm:px-10 lg:px-16 pt-28 pb-12 sm:pb-16"
    >
      {/* Subtle layered ambient lighting glow (zero-blur radial gradients for 60fps scroll) */}
      <div
        className="absolute top-[38%] left-[42%] -translate-x-1/2 -translate-y-1/2 w-[780px] h-[560px] rounded-full pointer-events-none z-10"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0, 245, 212, 0.14) 0%, rgba(56, 189, 248, 0.08) 38%, transparent 70%)'
        }}
      />
      <div
        className="absolute top-[22%] right-[8%] w-[520px] h-[420px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(197, 168, 128, 0.12) 0%, rgba(121, 40, 202, 0.10) 45%, transparent 70%)'
        }}
      />

      {/* ============================================================ */}
      {/* HERO 2-COLUMN DISPLAY (EDITORIAL TYPOGRAPHY + PROFILE CARD)  */}
      {/* ============================================================ */}
      <div className="max-w-7xl w-full mx-auto relative z-30 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-12 pointer-events-none">
        {/* Left Column: Typography & Actions */}
        <div className="max-w-xl lg:max-w-2xl relative pointer-events-auto space-y-3.5 sm:space-y-4">
          {/* Signature Golden Illuminated Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.92 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A880]/15 [.light_&]:bg-white/95 border border-[#C5A880]/50 [.light_&]:border-amber-500/50 shadow-[0_0_24px_rgba(0,245,212,0.18)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#00F5D4] shadow-[0_0_10px_#00F5D4] animate-pulse" />
            <span className="text-[#F3E5D0] [.light_&]:text-[#8a6020] font-display font-semibold text-[11px] sm:text-xs tracking-[0.25em] uppercase">
              HI, I'M MALITH
            </span>
          </motion.div>

          {/* Large Editorial Headline with React Bits SplitText Reveal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-white [.light_&]:text-slate-950 leading-[1.06] drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] [.light_&]:drop-shadow-[0_2px_14px_rgba(255,255,255,0.85)]">
            {revealed ? (
              <>
                <SplitText
                  tag="span"
                  text="Full Stack"
                  effect="rise"
                  splitType="chars"
                  trigger="load"
                  delay={30}
                  duration={0.68}
                  hoverEffect="lift"
                  textAlign="left"
                />
                <br />
                <SplitText
                  tag="span"
                  text="Software Engineer."
                  charClassName="text-gradient"
                  effect="rise"
                  splitType="chars"
                  trigger="load"
                  delay={30}
                  duration={0.75}
                  hoverEffect="lift"
                  textAlign="left"
                />
              </>
            ) : (
              <>
                <span className="opacity-0">Full Stack</span>
                <br />
                <span className="opacity-0">Software Engineer.</span>
              </>
            )}
          </h1>

          {/* Sweeping Neon Conduit Underline */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={revealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="h-[2.5px] w-32 sm:w-44 rounded-full bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#C084FC] origin-left shadow-[0_0_16px_rgba(0,245,212,0.55)]"
          />

          {/* Dynamic Typewriter Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-sm sm:text-base md:text-lg text-[#00F5D4] [.light_&]:text-indigo-900 h-7 font-display font-semibold flex items-center drop-shadow-[0_2px_14px_rgba(0,245,212,0.38)] [.light_&]:drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]"
          >
            <span>{text}</span>
            <span className="text-[#C5A880] animate-pulse ml-0.5">_</span>
          </motion.div>

          {/* High-Contrast Story Narrative with Left Accent Bar */}
          <motion.p
            initial={{ opacity: 0, y: 18, x: -6 }}
            animate={revealed ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: 18, x: -6 }}
            transition={{ duration: 0.65, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="text-slate-100/95 [.light_&]:text-slate-700 text-xs sm:text-sm md:text-[15px] leading-relaxed font-display max-w-lg pl-3.5 border-l-2 border-[#00F5D4]/65 [.light_&]:border-teal-500/75 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] [.light_&]:drop-shadow-none"
          >
            Software Engineering undergraduate at <strong className="text-white [.light_&]:text-slate-900 font-semibold inline-flex items-center gap-1.5"><img src="/images/nibm-logo.png" alt="NIBM" className="w-4 h-4 object-contain inline bg-white rounded-sm p-0.5" />NIBM</strong> with industry experience as a Full Stack Developer Intern at <strong className="text-white [.light_&]:text-slate-900 font-semibold underline decoration-primary/60 underline-offset-2">Innovior (May–Nov 2026)</strong>, grounded in an 11-year foundation at <strong className="text-[#E7CEAB] [.light_&]:text-[#8a6020] font-semibold inline-flex items-center gap-1.5"><img src="/images/dharmaraja-badge.jpg" alt="Dharmaraja" className="w-4 h-4 object-contain inline rounded-sm" />Dharmaraja College, Kandy (2013–2024)</strong>. Engineering Next.js, Nest.JS, React, MongoDB, and AWS S3 full-stack systems.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.6, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white [.light_&]:bg-gradient-to-r [.light_&]:from-teal-600 [.light_&]:via-sky-600 [.light_&]:to-indigo-600 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-display font-semibold uppercase tracking-[0.16em] text-black [.light_&]:text-white transition-all hover:bg-[#00F5D4] [.light_&]:hover:from-teal-500 [.light_&]:hover:to-indigo-500 hover:text-black [.light_&]:hover:text-white hover:scale-105 shadow-[0_10px_30px_rgba(0,245,212,0.28)] [.light_&]:shadow-[0_12px_28px_rgba(2,132,199,0.28)]"
            >
              Explore Featured Works
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={15} />
            </a>

            <ResumeDownload variant="compact" />
          </motion.div>
        </div>

        {/* Right Column: Holographic 3D Interactive ProfileCard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 36 }}
          animate={revealed ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 36 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative pointer-events-auto flex items-center justify-center lg:justify-end flex-shrink-0"
        >
          <ProfileCard
            avatarUrl="/images/hero-profile-card.jpg"
            miniAvatarUrl="/images/about-profile.jpg?v=2"
            iconUrl="/images/react-pattern.svg?v=3"
            name="Malith Rajamanthri"
            title="Full Stack Software Engineer"
            handle="malith_raja"
            status="Available for Roles"
            contactText="Contact Me"
            onContactClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            enableTilt={true}
            enableMobileTilt={false}
            behindGlowEnabled={true}
            behindGlowColor="rgba(0, 245, 212, 0.28)"
            behindGlowSize="34%"
            innerGradient="linear-gradient(145deg, rgba(0, 245, 212, 0.08) 0%, rgba(121, 40, 202, 0.10) 50%, rgba(197, 168, 128, 0.05) 100%)"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

