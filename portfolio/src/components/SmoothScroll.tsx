import React, { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { navigateWithFade } from './SectionTransition'

gsap.registerPlugin(ScrollTrigger)

/**
 * SmoothScroll integrates Lenis smooth inertia scrolling across the website.
 * Emulates the exact weightless, buttery 60/120fps scrolling feel of the Lesmana template.
 * Eliminates browser native wheel stutter and hitching during scroll-linked animations.
 */
export const SmoothScroll: React.FC = () => {
  useEffect(() => {
    // Disable native CSS smooth scroll to prevent conflicting with Lenis
    document.documentElement.style.scrollBehavior = 'auto'

    // Respect reduced motion preference — fall back to crisp native scrolling
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const lenis = new Lenis({
      duration: 0.52,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false,
      syncTouch: false,
      allowNestedScroll: true,
      prevent: (node) => {
        if (!node || !(node instanceof HTMLElement)) return false
        return (
          node.hasAttribute('data-lenis-prevent') ||
          Boolean(node.closest?.('[data-lenis-prevent], [role="dialog"]'))
        )
      }
    })

    // Expose lenis instance globally for anchor navigation & interactive triggers
    ;(window as any).lenis = lenis

    // Throttle ScrollTrigger updates to animation frames so scroll never janks on laptops
    let stPending = false
    lenis.on('scroll', () => {
      if (stPending) return
      stPending = true
      requestAnimationFrame(() => {
        ScrollTrigger.update()
        stPending = false
      })
    })

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    // Intercept anchor link clicks to use Lenis smooth navigation with navbar offset
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const anchor = target?.closest('a')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || !href.startsWith('#') || href === '#') return

      const targetElement = document.querySelector(href)
      if (targetElement && targetElement.id) {
        e.preventDefault()
        navigateWithFade(targetElement.id, undefined, -88)
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('click', handleAnchorClick)
      lenis.destroy()
      delete (window as any).lenis
    }
  }, [])

  return null
}

export default SmoothScroll
