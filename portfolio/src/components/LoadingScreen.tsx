import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useState, useRef, useLayoutEffect } from 'react'

interface LoadingScreenProps {
  onLoadingComplete: () => void
}

interface Coords {
  startX: number
  startY: number
  destX: number
  destY: number
  targetScale: number
}

const getPhaseLabel = (value: number) => {
  if (value >= 100) return 'SYSTEM READY'
  if (value >= 72) return 'CALIBRATING MOTION'
  if (value >= 36) return 'LOADING SHADERS & UI'
  return 'INITIALIZING CORE'
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [coords, setCoords] = useState<Coords>(() => {
    if (typeof window === 'undefined') {
      return { startX: 0, startY: 0, destX: 32, destY: 28, targetScale: 0.18 }
    }
    const estWidth = window.innerWidth < 640 ? 220 : 280
    const estHeight = window.innerWidth < 640 ? 150 : 185
    return {
      startX: (window.innerWidth - estWidth) / 2,
      startY: (window.innerHeight - estHeight) / 2 - 10,
      destX: window.innerWidth < 640 ? 16 : 32,
      destY: window.innerWidth < 640 ? 20 : 26,
      targetScale: 0.18
    }
  })

  const letterRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const phaseRef = useRef<HTMLSpanElement>(null)

  // Direct GPU-driven motion values (0 React re-renders during charge)
  const progress = useMotionValue(0)
  const clipProgress = useTransform(progress, (v) => `inset(${100 - v}% 0 0 0)`)
  const scaleProgress = useTransform(progress, (v) => v / 100)
  const sparkLeft = useTransform(progress, (v) => `${v}%`)

  const measureCoords = () => {
    if (!letterRef.current) return
    const letterRect = letterRef.current.getBoundingClientRect()
    const navEl = document.getElementById('nav-brand-logo')
    const navRect = navEl?.getBoundingClientRect()

    const startX = (window.innerWidth - letterRect.width) / 2
    const startY = (window.innerHeight - letterRect.height) / 2 - 10

    const destHeight = navRect && navRect.height > 0 ? navRect.height : 26
    const targetScale = letterRect.height > 0 ? (destHeight * 0.95) / letterRect.height : 0.18

    const destX = navRect ? navRect.left : window.innerWidth < 640 ? 16 : 32
    const destY = navRect
      ? navRect.top + (navRect.height - letterRect.height * targetScale) / 2
      : window.innerWidth < 640
      ? 20
      : 26

    setCoords({ startX, startY, destX, destY, targetScale })
  }

  useLayoutEffect(() => {
    measureCoords()
    window.addEventListener('resize', measureCoords)
    return () => window.removeEventListener('resize', measureCoords)
  }, [])

  useEffect(() => {
    const controls = animate(progress, 100, {
      duration: 1.55,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const pct = Math.round(latest)
        if (countRef.current) {
          countRef.current.textContent = `${String(pct).padStart(3, '0')}%`
        }
        if (phaseRef.current) {
          phaseRef.current.textContent = getPhaseLabel(pct)
        }
      },
      onComplete: () => {
        measureCoords()
        setTimeout(() => {
          setIsTransitioning(true)
          setTimeout(() => {
            onLoadingComplete()
          }, 760)
        }, 140)
      }
    })

    return () => controls.stop()
  }, [onLoadingComplete, progress])

  return (
    <div className="fixed inset-0 z-[99990] pointer-events-none select-none overflow-hidden">
      {/* ============================================================ */}
      {/* 1. SPLIT-CURTAIN CINEMATIC BACKDROP                          */}
      {/* ============================================================ */}
      {/* Top Curtain Half */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isTransitioning ? '-100%' : '0%' }}
        transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        className="fixed top-0 left-0 right-0 h-1/2 z-[99991] bg-[#040711] [.light_&]:bg-sky-50 pointer-events-auto transform-gpu overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.16] [.light_&]:opacity-[0.28]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.22) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse 80% 100% at 50% 100%, #000 10%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 100% at 50% 100%, #000 10%, transparent 75%)'
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F5D4]/60 to-transparent" />
      </motion.div>

      {/* Bottom Curtain Half */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isTransitioning ? '100%' : '0%' }}
        transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        className="fixed bottom-0 left-0 right-0 h-1/2 z-[99991] bg-[#040711] [.light_&]:bg-sky-50 pointer-events-auto transform-gpu overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.16] [.light_&]:opacity-[0.28]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.22) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse 80% 100% at 50% 0%, #000 10%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 100% at 50% 0%, #000 10%, transparent 75%)'
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent" />
      </motion.div>

      {/* ============================================================ */}
      {/* 2. CORNER HUD TELEMETRY BRACKETS                             */}
      {/* ============================================================ */}
      <motion.div
        animate={{ opacity: isTransitioning ? 0 : 1 }}
        transition={{ duration: 0.22 }}
        className="fixed inset-5 sm:inset-8 z-[99994] pointer-events-none font-mono text-[10px] tracking-[0.22em] uppercase text-slate-400 [.light_&]:text-slate-600"
      >
        {/* Top-left */}
        <div className="absolute top-0 left-0 flex items-center gap-2">
          <span className="w-5 h-5 border-t-2 border-l-2 border-[#00F5D4]/60 rounded-tl-md" />
          <span className="hidden sm:inline">MALITH.DEV // PORTFOLIO</span>
        </div>

        {/* Top-right */}
        <div className="absolute top-0 right-0 flex items-center gap-2">
          <span className="hidden sm:inline text-[#00F5D4] [.light_&]:text-teal-700">COLOMBO • LK</span>
          <span className="w-5 h-5 border-t-2 border-r-2 border-[#38BDF8]/60 rounded-tr-md" />
        </div>

        {/* Bottom-left */}
        <div className="absolute bottom-0 left-0 flex items-center gap-2">
          <span className="w-5 h-5 border-b-2 border-l-2 border-[#38BDF8]/60 rounded-bl-md" />
          <span className="hidden sm:inline">REACT 19 • TS • WEBGL2</span>
        </div>

        {/* Bottom-right */}
        <div className="absolute bottom-0 right-0 flex items-center gap-2">
          <span className="hidden sm:inline">BUILD 2026</span>
          <span className="w-5 h-5 border-b-2 border-r-2 border-[#00F5D4]/60 rounded-br-md" />
        </div>
      </motion.div>

      {/* ============================================================ */}
      {/* 3. PRECISION ORBITAL RINGS & AMBIENT AURA                    */}
      {/* ============================================================ */}
      <motion.div
        animate={{
          opacity: isTransitioning ? 0 : 1,
          scale: isTransitioning ? 1.15 : 1
        }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="fixed inset-0 z-[99993] flex items-center justify-center pointer-events-none"
      >
        {/* Radial Cyber Ambient Glow (zero-blur CSS gradient) */}
        <div
          className="absolute w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(0,245,212,0.18) 0%, rgba(56,189,248,0.09) 35%, transparent 70%)'
          }}
        />

        {/* Outer Dashed Rotating Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-dashed border-[#38BDF8]/30 [.light_&]:border-sky-500/35"
        />

        {/* Inner Counter-Rotating Precision Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-[#00F5D4]/25 [.light_&]:border-teal-500/35"
          style={{
            borderTopColor: 'rgba(0, 245, 212, 0.85)',
            borderRightColor: 'transparent',
            borderBottomColor: 'rgba(192, 132, 252, 0.65)',
            borderLeftColor: 'transparent'
          }}
        />

        {/* Expanding Sonar Pulse */}
        <motion.div
          animate={{ scale: [0.7, 1.55], opacity: [0.55, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-[#00F5D4]/45"
        />
      </motion.div>

      {/* ============================================================ */}
      {/* 4. FLYING MR MONOGRAM + HUD PROGRESS RAIL                    */}
      {/* ============================================================ */}
      <motion.div
        ref={letterRef}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          transformOrigin: 'top left'
        }}
        initial={{
          x: coords.startX,
          y: coords.startY,
          scale: 1,
          opacity: 1
        }}
        animate={{
          x: isTransitioning ? coords.destX : coords.startX,
          y: isTransitioning ? coords.destY : coords.startY,
          scale: isTransitioning ? coords.targetScale : 1,
          opacity: isTransitioning ? 0 : 1
        }}
        transition={{
          duration: 0.65,
          ease: [0.76, 0, 0.24, 1]
        }}
        className="z-[99999] pointer-events-none flex flex-col items-center select-none transform-gpu"
      >
        {/* Brand Monogram */}
        <div className="flex items-baseline font-display tracking-tight text-white [.light_&]:text-slate-900 leading-none">
          {/* Letter M */}
          <div className="relative inline-flex items-baseline">
            <span className="text-7xl sm:text-8xl md:text-[124px] font-black text-white/10 [.light_&]:text-slate-300/70">
              M
            </span>
            <motion.span
              className="absolute inset-0 text-7xl sm:text-8xl md:text-[124px] font-black text-transparent bg-clip-text bg-gradient-to-tr from-[#00F5D4] via-[#38BDF8] to-[#C084FC]"
              style={{ clipPath: clipProgress }}
            >
              M
            </motion.span>
          </div>

          {/* Letter R */}
          <div className="relative inline-flex items-baseline ml-2.5 sm:ml-4">
            <span className="text-7xl sm:text-8xl md:text-[124px] font-black text-white/10 [.light_&]:text-slate-300/70">
              R
            </span>
            <motion.span
              className="absolute inset-0 text-7xl sm:text-8xl md:text-[124px] font-black text-transparent bg-clip-text bg-gradient-to-tr from-[#00F5D4] via-[#38BDF8] to-[#C084FC]"
              style={{ clipPath: clipProgress }}
            >
              R
            </motion.span>
          </div>

          {/* Glowing Cyber Beacon Dot */}
          <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#00F5D4] inline-block shadow-[0_0_18px_#00F5D4] ml-2.5 sm:ml-3.5 self-center shrink-0 animate-pulse" />
        </div>

        {/* Subtitle & Progress Rail */}
        <motion.div
          animate={{
            opacity: isTransitioning ? 0 : 1,
            y: isTransitioning ? 12 : 0
          }}
          transition={{ duration: 0.2 }}
          className="mt-4 sm:mt-6 flex flex-col items-center gap-3 w-56 sm:w-72"
        >
          {/* Full Name Reveal */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.42em' }}
            animate={{ opacity: 1, letterSpacing: '0.28em' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-[10px] sm:text-[11px] font-display font-semibold uppercase text-slate-300 [.light_&]:text-slate-700 whitespace-nowrap"
          >
            Malith Rajamanthri
          </motion.p>

          {/* Laser Progress Bar Track with Leading Spark */}
          <div className="relative w-full h-1.5 bg-white/10 [.light_&]:bg-slate-200 rounded-full overflow-visible border border-white/10 [.light_&]:border-sky-200">
            <motion.div
              style={{ scaleX: scaleProgress }}
              className="h-full bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#C084FC] rounded-full origin-left shadow-[0_0_14px_rgba(0,245,212,0.85)]"
            />
            <motion.span
              style={{ left: sparkLeft }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_#00F5D4,0_0_24px_#38BDF8]"
            />
          </div>

          {/* Live Boot Phase & Tabular Percentage */}
          <div className="w-full flex items-center justify-between text-[10px] font-mono tracking-[0.14em] text-slate-400 [.light_&]:text-slate-600">
            <span className="flex items-center gap-1.5 text-[#00F5D4] [.light_&]:text-teal-700 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] animate-pulse" />
              <span ref={phaseRef}>INITIALIZING CORE</span>
            </span>
            <span ref={countRef} className="font-bold text-white [.light_&]:text-slate-900 tabular-nums">
              000%
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default LoadingScreen
