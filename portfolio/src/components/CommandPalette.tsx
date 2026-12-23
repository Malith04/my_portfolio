import { useState, useEffect, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Home,
  User,
  Cpu,
  Github,
  FolderGit2,
  Layers,
  Briefcase,
  BookOpen,
  MessageSquare,
  Mail,
  Sun,
  Moon,
  Bot,
  Copy,
  Check,
  FileText,
  CornerDownLeft,
  X
} from 'lucide-react'

interface CommandPaletteProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

interface CommandItem {
  id: string
  group: 'Navigation' | 'Quick Actions'
  title: string
  subtitle: string
  keywords: string
  icon: JSX.Element
  shortcut?: string
  action: () => void
}

const CommandPalette = ({ theme, onToggleTheme }: CommandPaletteProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const lenis = (window as any).lenis
      if (lenis) {
        lenis.scrollTo(el, { offset: -88, duration: 0.9 })
      } else {
        window.scrollTo({ top: el.offsetTop - 88, behavior: 'smooth' })
      }
    }
    setIsOpen(false)
  }

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'action-ai',
        group: 'Quick Actions',
        title: 'Ask Malith AI Assistant',
        subtitle: 'Open the interactive AI portfolio chatbot',
        keywords: 'ai chat bot assistant help',
        icon: <Bot size={16} className="text-[#00F5D4] [.light_&]:text-teal-600" />,
        shortcut: 'AI',
        action: () => {
          setIsOpen(false)
          window.dispatchEvent(new CustomEvent('open-malith-ai'))
        }
      },
      {
        id: 'action-theme',
        group: 'Quick Actions',
        title: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        subtitle: 'Toggle portfolio color theme',
        keywords: 'theme dark light mode sun moon',
        icon:
          theme === 'dark' ? (
            <Sun size={16} className="text-amber-400" />
          ) : (
            <Moon size={16} className="text-slate-700" />
          ),
        action: () => {
          onToggleTheme()
          setIsOpen(false)
        }
      },
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        title: copiedEmail ? 'Email Copied!' : 'Copy Direct Email',
        subtitle: 'malithrajamanthri@gmail.com',
        keywords: 'email mail contact copy',
        icon: copiedEmail ? (
          <Check size={16} className="text-emerald-400" />
        ) : (
          <Copy size={16} className="text-sky-400 [.light_&]:text-sky-600" />
        ),
        action: () => {
          navigator.clipboard?.writeText('malithrajamanthri@gmail.com')
          setCopiedEmail(true)
          setTimeout(() => {
            setCopiedEmail(false)
            setIsOpen(false)
          }, 700)
        }
      },
      {
        id: 'action-resume',
        group: 'Quick Actions',
        title: 'View Resume / CV',
        subtitle: 'Jump to Hero resume & PDF download',
        keywords: 'resume cv pdf download',
        icon: <FileText size={16} className="text-violet-400 [.light_&]:text-violet-600" />,
        action: () => scrollTo('home')
      },
      {
        id: 'action-github',
        group: 'Quick Actions',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/Malith04',
        keywords: 'github repos code profile',
        icon: <Github size={16} className="text-slate-300 [.light_&]:text-slate-700" />,
        action: () => {
          window.open('https://github.com/Malith04', '_blank', 'noopener,noreferrer')
          setIsOpen(false)
        }
      },
      {
        id: 'nav-home',
        group: 'Navigation',
        title: 'Home',
        subtitle: 'Hero & introduction',
        keywords: 'home top hero',
        icon: <Home size={16} />,
        action: () => scrollTo('home')
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        title: 'About Me',
        subtitle: 'Background, engineering mindset & focus',
        keywords: 'about bio profile',
        icon: <User size={16} />,
        action: () => scrollTo('about')
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        title: 'Skills & Tech Stack',
        subtitle: 'Frontend, Backend, Databases & Tools',
        keywords: 'skills tech stack react nextjs nestjs',
        icon: <Cpu size={16} />,
        action: () => scrollTo('skills')
      },
      {
        id: 'nav-github',
        group: 'Navigation',
        title: 'GitHub Statistics',
        subtitle: 'Live repos, commits, streaks & languages',
        keywords: 'github stats commits activity',
        icon: <Github size={16} />,
        action: () => scrollTo('github-stats')
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        title: 'Featured Projects',
        subtitle: 'ImpactEcho, SoundWave, AgroSmart & more',
        keywords: 'projects works portfolio impactecho soundwave',
        icon: <FolderGit2 size={16} />,
        action: () => scrollTo('projects')
      },
      {
        id: 'nav-casestudies',
        group: 'Navigation',
        title: 'Project Case Studies',
        subtitle: 'Architecture breakdowns & engineering deep dives',
        keywords: 'case studies architecture system design',
        icon: <Layers size={16} />,
        action: () => scrollTo('case-studies')
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        title: 'Experience & Education',
        subtitle: 'Innovior internship, NIBM & academic timeline',
        keywords: 'experience education innovior nibm',
        icon: <Briefcase size={16} />,
        action: () => scrollTo('experience')
      },
      {
        id: 'nav-testimonials',
        group: 'Navigation',
        title: 'Endorsements & Testimonials',
        subtitle: 'Teammate, mentor & collaborator feedback',
        keywords: 'testimonials endorsements reviews feedback',
        icon: <MessageSquare size={16} />,
        action: () => scrollTo('testimonials')
      },
      {
        id: 'nav-blog',
        group: 'Navigation',
        title: 'Engineering Blog',
        subtitle: 'Articles & technical notes',
        keywords: 'blog articles writing',
        icon: <BookOpen size={16} />,
        action: () => scrollTo('blog')
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        title: 'Contact & Book a Call',
        subtitle: 'Send a message or schedule an intro call',
        keywords: 'contact hire email whatsapp call book',
        icon: <Mail size={16} />,
        action: () => scrollTo('contact')
      }
    ],
    [theme, copiedEmail, onToggleTheme]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsOpen((prev) => !prev)
        return
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    const handleOpenEvent = () => setIsOpen(true)

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('open-command-palette', handleOpenEvent)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('open-command-palette', handleOpenEvent)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [isOpen])

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (!filtered.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % filtered.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      filtered[activeIndex]?.action()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[70] bg-black/70 [.light_&]:bg-slate-900/40 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#38BDF8]/35 [.light_&]:border-sky-300 bg-[#070c1a]/95 [.light_&]:bg-white/95 backdrop-blur-xl shadow-[0_25px_70px_rgba(0,0,0,0.8),0_0_40px_rgba(0,245,212,0.14)] [.light_&]:shadow-2xl"
          >
            {/* Top gradient accent */}
            <div className="h-[2px] w-full bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#00FF87]" />

            {/* Search bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 [.light_&]:border-slate-200">
              <Search size={18} className="text-[#00F5D4] [.light_&]:text-teal-600 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or search sections (e.g. Projects, AI, Theme)..."
                className="flex-1 bg-transparent text-sm text-white [.light_&]:text-slate-900 placeholder-slate-400 focus:outline-none font-display"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close command palette"
                className="p-1 rounded-lg hover:bg-white/10 [.light_&]:hover:bg-slate-100 text-slate-400 [.light_&]:text-slate-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results list */}
            <div data-lenis-prevent className="max-h-[54vh] overflow-y-auto p-2 space-y-1 no-scrollbar">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-slate-400 [.light_&]:text-slate-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isSelected = idx === activeIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#00F5D4]/15 to-[#38BDF8]/15 border border-[#00F5D4]/35 [.light_&]:from-teal-50 [.light_&]:to-sky-50 [.light_&]:border-teal-400/50'
                          : 'border border-transparent hover:bg-white/5 [.light_&]:hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-200 flex items-center justify-center text-slate-200 [.light_&]:text-slate-700 shrink-0">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-display font-medium text-white [.light_&]:text-slate-900 truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-slate-400 [.light_&]:text-slate-500 truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/5 [.light_&]:bg-slate-100 text-slate-400 [.light_&]:text-slate-600 shrink-0">
                        {item.shortcut || item.group}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/10 [.light_&]:border-slate-200 bg-white/[0.02] [.light_&]:bg-slate-50 text-[11px] font-mono text-slate-400 [.light_&]:text-slate-500">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 [.light_&]:bg-slate-200 text-[10px]">↑↓</kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <CornerDownLeft size={11} />
                  select
                </span>
              </div>
              <span>
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 [.light_&]:bg-slate-200 text-[10px]">Esc</kbd> close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default CommandPalette
