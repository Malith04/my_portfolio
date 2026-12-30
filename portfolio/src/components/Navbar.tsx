import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, MapPin, Sun, Moon, Search } from 'lucide-react'
import { navigateWithFade } from './SectionTransition'

interface NavbarProps {
  isLoading?: boolean
  theme?: 'dark' | 'light'
  onToggleTheme?: () => void
}

export const Navbar: React.FC<NavbarProps> = ({
  isLoading = false,
  theme = 'dark',
  onToggleTheme
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [hoveredNav, setHoveredNav] = useState<string | null>(null)

  // Scroll progress for subtle capsule progress bar
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Active section observer
  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'contact']
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id)
            }
          })
        },
        { rootMargin: '-20% 0px -40% 0px' }
      )
      observer.observe(el)
      return { observer, el }
    })

    return () => {
      observers.forEach((item) => {
        if (item) item.observer.unobserve(item.el)
      })
    }
  }, [])

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Works', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ]

  const scrollToSection = (href: string) => {
    const targetId = href.substring(1)
    const linkLabel = navLinks.find((l) => l.href === href)?.name
    navigateWithFade(targetId, linkLabel, -88)
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-500">
      <div
        className={`mx-auto transition-all duration-500 px-4 sm:px-6 ${
          scrolled ? 'pt-3 sm:pt-4 max-w-5xl' : 'pt-0 max-w-7xl'
        }`}
      >
        {/* Dynamic Island Cyber Capsule */}
        <motion.nav
          layout
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className={`pointer-events-auto relative w-full flex items-center justify-between transition-all duration-500 overflow-hidden ${
            scrolled
              ? 'h-14 sm:h-16 px-4 sm:px-6 rounded-full bg-[#060812]/90 [.light_&]:bg-gradient-to-r [.light_&]:from-white/85 [.light_&]:via-sky-50/85 [.light_&]:to-teal-50/85 backdrop-blur-md border border-white/10 [.light_&]:border-sky-300/80 shadow-[0_16px_40px_rgba(0,0,0,0.6),0_0_24px_rgba(0,245,212,0.08)] [.light_&]:shadow-[0_12px_32px_rgba(2,132,199,0.16)]'
              : 'h-20 px-4 sm:px-8 rounded-none bg-transparent border-b border-transparent'
          }`}
        >
          {/* Scroll Progress Micro-Line along capsule bottom */}
          {scrolled && (
            <motion.div
              style={{ scaleX }}
              className="absolute bottom-0 left-6 right-6 h-[1.5px] bg-gradient-to-r from-primary via-cyber-sky to-accent origin-left pointer-events-none rounded-full"
            />
          )}

          {/* Left Brand Wordmark: Malith Rajamanthri */}
          <motion.button
            id="nav-brand-logo"
            onClick={() => scrollToSection('#home')}
            className={`font-display text-sm sm:text-lg xl:text-xl font-semibold tracking-tight text-white [.light_&]:text-slate-900 cursor-pointer flex items-center gap-1.5 group shrink-0 transition-opacity duration-300 ${
              isLoading ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="whitespace-nowrap group-hover:text-white [.light_&]:group-hover:text-slate-950 transition-colors">
              Malith Rajamanthri
            </span>
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-primary inline-block shadow-[0_0_8px_#00F5D4] animate-pulse group-hover:scale-125 transition-transform" />
          </motion.button>

          {/* Expanded Editorial Info (Only visible when at top of page on large screens) */}
          {!scrolled && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="hidden xl:flex items-center gap-10"
            >
              {/* Availability Chip */}
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-slate-400 [.light_&]:text-slate-500 font-display uppercase tracking-wider">
                  Availability
                </span>
                <span className="text-xs text-white [.light_&]:text-slate-900 font-display font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping inline-block shadow-[0_0_6px_#00FF87]" />
                  Available for Open Roles
                </span>
              </div>

              {/* Location Chip */}
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-slate-400 [.light_&]:text-slate-500 font-display uppercase tracking-wider">
                  Based in
                </span>
                <span className="text-xs text-white [.light_&]:text-slate-900 font-display font-medium flex items-center gap-1">
                  <MapPin size={11} className="text-primary" />
                  Sri Lanka (Open Globally)
                </span>
              </div>
            </motion.div>
          )}

          {/* Interactive Horizontal Nav Links with Magnetic Sliding Spotlight */}
          <div className="hidden md:flex items-center gap-1 sm:gap-1.5 relative px-1 py-1 rounded-full bg-white/[0.03] [.light_&]:bg-sky-100/75 border border-white/5 [.light_&]:border-sky-300/50">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              const isHovered = hoveredNav === link.name

              return (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  onMouseEnter={() => setHoveredNav(link.name)}
                  onMouseLeave={() => setHoveredNav(null)}
                  className={`relative px-3.5 sm:px-4 py-1.5 text-xs font-display font-medium transition-colors cursor-pointer rounded-full select-none z-10 ${
                    isActive
                      ? 'text-white [.light_&]:text-slate-950 font-semibold'
                      : 'text-slate-300 [.light_&]:text-slate-600 hover:text-white [.light_&]:hover:text-slate-900'
                  }`}
                >
                  {/* Sliding Glowing Spotlight Pill */}
                  {(isHovered || (hoveredNav === null && isActive)) && (
                    <motion.div
                      layoutId="nav-spotlight-pill"
                      className="absolute inset-0 rounded-full bg-white/10 [.light_&]:bg-gradient-to-r [.light_&]:from-teal-50 [.light_&]:to-sky-100 border border-white/15 [.light_&]:border-teal-400/50 shadow-[0_0_15px_rgba(0,245,212,0.18)] pointer-events-none"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-20 flex items-center gap-1">
                    {link.name}
                    {isActive && (
                      <span className="w-1 h-1 rounded-full bg-primary inline-block shadow-[0_0_4px_#00F5D4]" />
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Action: Availability beacon + Magnetic "Start a project" Pill */}
          <div className="hidden md:flex items-center gap-3">
            {/* Scrolled Compact Status Beacon */}
            {scrolled && (
              <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 [.light_&]:bg-sky-100/80 border border-white/10 [.light_&]:border-sky-300/60 text-[11px] font-display text-slate-300 [.light_&]:text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shadow-[0_0_6px_#00FF87]" />
                <span>Available</span>
              </div>
            )}

            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
              aria-label="Open command palette (Ctrl+K)"
              title="Quick Search (Ctrl+K)"
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/5 hover:bg-white/15 [.light_&]:bg-sky-100/80 [.light_&]:hover:bg-sky-200/80 border border-white/10 [.light_&]:border-sky-300/60 text-[11px] font-mono text-slate-300 [.light_&]:text-slate-700 transition-colors cursor-pointer shrink-0"
            >
              <Search size={12} className="text-primary [.light_&]:text-teal-600" />
              <span>Ctrl K</span>
            </button>

            {/* Theme Toggle Button */}
            {onToggleTheme && (
              <motion.button
                type="button"
                onClick={onToggleTheme}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 [.light_&]:bg-sky-100/80 [.light_&]:hover:bg-sky-200/80 border border-white/10 [.light_&]:border-sky-300/60 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                {theme === 'dark' ? (
                  <Sun size={16} className="text-amber-400" />
                ) : (
                  <Moon size={16} className="text-slate-700" />
                )}
              </motion.button>
            )}

            {/* Aerodynamic CTA Pill */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 rounded-full bg-white [.light_&]:bg-gradient-to-r [.light_&]:from-teal-600 [.light_&]:to-sky-600 hover:bg-primary [.light_&]:hover:from-teal-500 [.light_&]:hover:to-sky-500 text-black [.light_&]:text-white px-4 sm:px-4.5 py-1.5 sm:py-2 text-xs font-display font-semibold transition-all shadow-md hover:shadow-[0_0_20px_rgba(0,245,212,0.4)] cursor-pointer shrink-0"
            >
              <span>Start a project</span>
              <span className="w-5 h-5 rounded-full bg-black [.light_&]:bg-white/20 text-white flex items-center justify-center text-[10px] group-hover:bg-black [.light_&]:group-hover:bg-white/30 group-hover:text-primary [.light_&]:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                <ArrowUpRight size={12} />
              </span>
            </motion.a>
          </div>

          {/* Mobile Controls: Theme Toggle + Menu Button */}
          <div className="md:hidden flex items-center gap-1.5">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 [.light_&]:bg-sky-100/80 [.light_&]:hover:bg-sky-200/80 border border-white/10 [.light_&]:border-sky-300/60 flex items-center justify-center transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun size={16} className="text-amber-400" />
                ) : (
                  <Moon size={16} className="text-slate-700" />
                )}
              </button>
            )}

            {/* Animated Morphing Hamburger -> X Button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className={`relative w-9 h-9 rounded-full border flex flex-col items-center justify-center gap-[4px] cursor-pointer focus:outline-none transition-colors ${
                isOpen
                  ? 'bg-primary/15 border-primary/50 [.light_&]:bg-teal-100 [.light_&]:border-teal-400'
                  : 'bg-white/5 hover:bg-white/15 border-white/10 [.light_&]:bg-sky-100/80 [.light_&]:hover:bg-sky-200/80 [.light_&]:border-sky-300/60'
              }`}
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="w-4 h-[1.5px] rounded-full bg-white [.light_&]:bg-slate-900 origin-center"
              />
              <motion.span
                animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.16 }}
                className="w-3 h-[1.5px] rounded-full bg-primary [.light_&]:bg-teal-600 origin-center"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="w-4 h-[1.5px] rounded-full bg-white [.light_&]:bg-slate-900 origin-center"
              />
            </motion.button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Drawer with Dimmed Tap-Outside Backdrop & Staggered Curtain Reveal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Tap-outside backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsOpen(false)}
              className="pointer-events-auto fixed inset-0 bg-black/45 [.light_&]:bg-slate-900/20 -z-10 md:hidden"
            />

            {/* Floating Animated Drawer Card */}
            <motion.div
              key="mobile-drawer"
              initial={{
                opacity: 0,
                y: -12,
                scale: 0.96,
                clipPath: 'inset(0% 0% 100% 0% round 24px)'
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                clipPath: 'inset(0% 0% 0% 0% round 24px)'
              }}
              exit={{
                opacity: 0,
                y: -10,
                scale: 0.96,
                clipPath: 'inset(0% 0% 100% 0% round 24px)'
              }}
              transition={{
                duration: 0.34,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="pointer-events-auto md:hidden relative mx-4 mt-2 overflow-hidden rounded-3xl border border-white/15 [.light_&]:border-sky-300/80 bg-[#060812]/95 [.light_&]:bg-white/95 backdrop-blur-md p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] [.light_&]:shadow-[0_20px_48px_rgba(2,132,199,0.2)] space-y-4"
            >
              {/* Top Cyber Gradient Accent Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-cyber-sky to-accent origin-left"
              />

              <div className="flex items-center justify-between pb-3 border-b border-white/10 [.light_&]:border-slate-200">
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-400 [.light_&]:text-slate-500">
                  Navigation
                </span>
                <div className="flex items-center gap-1.5 text-xs text-accent [.light_&]:text-emerald-600 font-display font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  Available for roles
                </div>
              </div>

              <div className="space-y-2" style={{ perspective: '900px' }}>
                {navLinks.map((link, index) => {
                  const isActive = activeSection === link.id
                  const subtitles: Record<string, string> = {
                    about: 'Background & engineering focus',
                    projects: 'Selected builds & case studies',
                    experience: 'Innovior internship & NIBM',
                    contact: 'Start a conversation or call'
                  }
                  return (
                    <motion.button
                      key={link.name}
                      type="button"
                      initial={{ opacity: 0, y: 20, rotateX: -28, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{
                        delay: 0.08 + index * 0.075,
                        type: 'spring',
                        stiffness: 320,
                        damping: 24
                      }}
                      whileTap={{ scale: 0.97 }}
                      style={{ transformOrigin: 'top center' }}
                      onClick={() => scrollToSection(link.href)}
                      className={`group relative overflow-hidden block w-full text-left py-3 px-4 rounded-2xl transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-primary/20 via-cyber-sky/10 to-transparent [.light_&]:from-teal-50 [.light_&]:via-sky-50 [.light_&]:to-white border border-primary/40 [.light_&]:border-teal-300 shadow-[0_0_24px_rgba(0,245,212,0.14)]'
                          : 'bg-white/[0.03] [.light_&]:bg-sky-50/50 border border-white/[0.07] [.light_&]:border-sky-200/70 hover:bg-white/[0.07] [.light_&]:hover:bg-sky-100/70 hover:border-primary/30'
                      }`}
                    >
                      {/* One-shot specular light sheen sweeping across each card on entry */}
                      <motion.span
                        initial={{ x: '-120%' }}
                        animate={{ x: '220%' }}
                        transition={{
                          delay: 0.22 + index * 0.08,
                          duration: 0.65,
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 [.light_&]:via-white/60 to-transparent"
                      />

                      {/* Active vertical neon rail */}
                      {isActive && (
                        <span className="absolute left-0 top-2.5 bottom-2.5 w-[2.5px] rounded-full bg-gradient-to-b from-primary via-cyber-sky to-accent" />
                      )}

                      <span className="relative z-10 flex items-center justify-between gap-3">
                        <span className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg font-mono text-[10px] font-bold flex items-center justify-center shrink-0 border ${
                              isActive
                                ? 'bg-primary/20 border-primary/50 text-primary [.light_&]:bg-teal-100 [.light_&]:border-teal-400 [.light_&]:text-teal-800'
                                : 'bg-white/5 border-white/10 text-slate-400 [.light_&]:bg-white [.light_&]:border-slate-200 [.light_&]:text-slate-600'
                            }`}
                          >
                            0{index + 1}
                          </span>
                          <span className="min-w-0">
                            <span
                              className={`block text-sm font-display font-semibold leading-tight ${
                                isActive
                                  ? 'text-white [.light_&]:text-slate-950'
                                  : 'text-slate-200 [.light_&]:text-slate-800 group-hover:text-white [.light_&]:group-hover:text-slate-950'
                              }`}
                            >
                              {link.name}
                            </span>
                            <span className="block text-[11px] font-display text-slate-400 [.light_&]:text-slate-500 truncate mt-0.5">
                              {subtitles[link.id] || ''}
                            </span>
                          </span>
                        </span>

                        <span className="flex items-center gap-2 shrink-0">
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#00F5D4] animate-pulse" />
                          )}
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                              isActive
                                ? 'bg-primary/20 text-primary [.light_&]:bg-teal-100 [.light_&]:text-teal-700'
                                : 'bg-white/5 text-slate-400 [.light_&]:bg-white [.light_&]:text-slate-500 group-hover:text-primary [.light_&]:group-hover:text-teal-700'
                            }`}
                          >
                            <ArrowUpRight
                              size={14}
                              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            />
                          </span>
                        </span>
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ delay: 0.28, duration: 0.24 }}
                className="pt-3 border-t border-white/10 [.light_&]:border-slate-200"
              >
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center w-full gap-2 rounded-full bg-white [.light_&]:bg-gradient-to-r [.light_&]:from-teal-600 [.light_&]:to-sky-600 hover:bg-primary text-black [.light_&]:text-white py-3 text-xs font-display font-semibold transition-all shadow-md"
                >
                  <span>Start a project</span>
                  <ArrowUpRight size={14} />
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar