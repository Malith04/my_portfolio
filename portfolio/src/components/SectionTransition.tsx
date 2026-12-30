import React, { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface NavigateDetail {
  targetId: string
  label?: string
  offset?: number
}

const SECTION_LABELS: Record<string, string> = {
  home: 'Home',
  about: 'About',
  skills: 'Skills & Stack',
  github: 'GitHub Stats',
  projects: 'Works & Projects',
  'case-studies': 'Case Studies',
  experience: 'Experience & Education',
  testimonials: 'Endorsements',
  blog: 'Articles & Writing',
  contact: 'Contact'
}

export const navigateWithFade = (targetId: string, label?: string, offset = -88) => {
  window.dispatchEvent(
    new CustomEvent<NavigateDetail>('section-transition-navigate', {
      detail: { targetId, label, offset }
    })
  )
}

const SectionTransition: React.FC = () => {
  const [active, setActive] = useState(false)
  const [label, setLabel] = useState('')
  const busyRef = useRef(false)

  useEffect(() => {
    const timers: number[] = []

    const handleNavigate = (e: Event) => {
      const detail = (e as CustomEvent<NavigateDetail>).detail
      if (!detail?.targetId) return

      const targetEl = document.getElementById(detail.targetId)
      if (!targetEl || busyRef.current) return

      const offset = detail.offset ?? -88
      const jumpNow = () => {
        const lenis = (window as any).lenis
        if (lenis) {
          lenis.scrollTo(targetEl, { offset, immediate: true })
        } else {
          const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY + offset)
          window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
        }
        window.history.replaceState(null, '', `#${detail.targetId}`)
        ScrollTrigger.update()
      }

      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        jumpNow()
        return
      }

      busyRef.current = true
      setLabel(detail.label || SECTION_LABELS[detail.targetId] || detail.targetId)
      setActive(true)

      // Jump cleanly behind the veil at peak opacity
      const t1 = window.setTimeout(() => {
        jumpNow()
      }, 240)

      // Fade the veil away to reveal the destination section
      const t2 = window.setTimeout(() => {
        setActive(false)
      }, 360)

      // Unlock navigation after exit animation completes
      const t3 = window.setTimeout(() => {
        busyRef.current = false
      }, 680)

      timers.push(t1, t2, t3)
    }

    window.addEventListener('section-transition-navigate', handleNavigate)
    return () => {
      window.removeEventListener('section-transition-navigate', handleNavigate)
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="section-warp-veil"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[9990] pointer-events-none flex items-center justify-center bg-[#040711]/95 [.light_&]:bg-sky-50/95 backdrop-blur-md"
        >
          {/* Subtle Ambient Center Glow */}
          <div
            className="absolute w-[420px] h-[220px] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(0,245,212,0.16) 0%, rgba(56,189,248,0.08) 45%, transparent 72%)'
            }}
          />

          {/* Center Minimalist HUD Destination Readout */}
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-3 px-6"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.32em] text-[#00F5D4] [.light_&]:text-teal-700 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] [.light_&]:bg-teal-600 shadow-[0_0_8px_#00F5D4]" />
              {label}
            </span>

            {/* Sweeping Laser Horizon Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="h-[1.5px] w-40 sm:w-52 rounded-full bg-gradient-to-r from-transparent via-[#00F5D4] to-transparent origin-center shadow-[0_0_16px_rgba(0,245,212,0.65)]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default SectionTransition
