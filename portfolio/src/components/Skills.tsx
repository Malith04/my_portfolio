import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import AnimatedSectionHeader from './AnimatedSectionHeader'
import SplitText from './SplitText'
import { Code, Laptop, Trophy, Wrench, ChevronLeft, ChevronRight } from 'lucide-react'

interface SkillItem {
  name: string
  level: number
  category: string
}

interface SkillCategory {
  id: string
  shortLabel: string
  indexLabel: string
  title: string
  description: string
  icon: JSX.Element
  accent: string
  accentSoft: string
  barGradient: string
  skills: SkillItem[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    shortLabel: 'Languages',
    indexLabel: '01 // CODE',
    title: 'Programming Languages',
    description: 'Proficient in modern programming languages with strong problem-solving abilities.',
    icon: <Code size={22} />,
    accent: '#00F5D4',
    accentSoft: 'rgba(0, 245, 212, 0.14)',
    barGradient: 'from-[#00F5D4] to-[#38BDF8]',
    skills: [
      { name: 'TypeScript', level: 90, category: 'Advanced' },
      { name: 'JavaScript (ES6+)', level: 92, category: 'Expert' },
      { name: 'HTML5 & CSS3', level: 95, category: 'Expert' },
      { name: 'Java', level: 75, category: 'Intermediate' },
      { name: 'C#', level: 70, category: 'Intermediate' },
      { name: 'Python', level: 72, category: 'Intermediate' }
    ]
  },
  {
    id: 'frameworks',
    shortLabel: 'Frameworks & UI',
    indexLabel: '02 // ARCHITECTURE',
    title: 'Frameworks & Modern UI',
    description: 'Cutting-edge frontend architecture, animation engines, and state systems.',
    icon: <Laptop size={22} />,
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.15)',
    barGradient: 'from-[#38BDF8] to-[#818CF8]',
    skills: [
      { name: 'Next.js 15 & React 19', level: 92, category: 'Expert' },
      { name: 'Tailwind CSS & Design Systems', level: 92, category: 'Expert' },
      { name: 'Framer Motion & GSAP', level: 88, category: 'Advanced' },
      { name: 'Zustand & TanStack Query', level: 85, category: 'Advanced' },
      { name: 'Dexie.js (IndexedDB)', level: 82, category: 'Advanced' },
      { name: 'Node.js & Express', level: 75, category: 'Intermediate' }
    ]
  },
  {
    id: 'leadership',
    shortLabel: 'Leadership',
    indexLabel: '03 // MINDSET',
    title: 'Sports & Leadership',
    description: 'Active in sports with strong leadership and strategic thinking abilities.',
    icon: <Trophy size={22} />,
    accent: '#00FF87',
    accentSoft: 'rgba(0, 255, 135, 0.13)',
    barGradient: 'from-[#00FF87] to-[#00F5D4]',
    skills: [
      { name: 'Cricket', level: 85, category: 'Advanced' },
      { name: 'Baseball', level: 80, category: 'Advanced' },
      { name: 'Team Leadership', level: 88, category: 'Advanced' },
      { name: 'Strategic Thinking', level: 90, category: 'Advanced' },
      { name: 'Problem Solving', level: 92, category: 'Expert' },
      { name: 'Communication', level: 85, category: 'Advanced' },
      { name: 'Time Management', level: 88, category: 'Advanced' },
      { name: 'Adaptability', level: 90, category: 'Advanced' }
    ]
  },
  {
    id: 'tools',
    shortLabel: 'Tools & AI',
    indexLabel: '04 // WORKFLOW',
    title: 'Tools & Learning',
    description: 'Experienced with development tools and committed to continuous learning.',
    icon: <Wrench size={22} />,
    accent: '#C084FC',
    accentSoft: 'rgba(192, 132, 252, 0.15)',
    barGradient: 'from-[#C084FC] to-[#38BDF8]',
    skills: [
      { name: 'Git', level: 85, category: 'Advanced' },
      { name: 'VS Code', level: 95, category: 'Expert' },
      { name: 'Figma', level: 75, category: 'Intermediate' },
      { name: 'English Knowledge', level: 90, category: 'Advanced' },
      { name: 'Self-Learning', level: 95, category: 'Expert' },
      { name: 'AI Handling', level: 80, category: 'Advanced' }
    ]
  }
]

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Expert':
      return 'text-emerald-300 [.light_&]:text-emerald-700 bg-emerald-400/15 [.light_&]:bg-emerald-100 border-emerald-400/30 [.light_&]:border-emerald-300'
    case 'Advanced':
      return 'text-sky-300 [.light_&]:text-sky-700 bg-sky-400/15 [.light_&]:bg-sky-100 border-sky-400/30 [.light_&]:border-sky-300'
    case 'Intermediate':
      return 'text-amber-300 [.light_&]:text-amber-700 bg-amber-400/15 [.light_&]:bg-amber-100 border-amber-400/30 [.light_&]:border-amber-300'
    default:
      return 'text-slate-300 [.light_&]:text-slate-700 bg-slate-400/15 [.light_&]:bg-slate-100 border-slate-400/30 [.light_&]:border-slate-300'
  }
}

const Skills = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [spotlight, setSpotlight] = useState({ x: 50, y: 20, active: false })
  const deckRef = useRef<HTMLDivElement>(null)

  const total = SKILL_CATEGORIES.length

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true
    })
  }

  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <AnimatedSectionHeader className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-2 shadow-[0_0_15px_rgba(0,245,212,0.15)]">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs uppercase tracking-[0.22em] font-display font-semibold text-primary">
              Core Technical Competencies
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight text-white leading-tight">
            <SplitText
              tag="span"
              text="Skills &"
              className="mr-[0.28em]"
              effect="rise"
              splitType="chars"
              delay={30}
              duration={0.85}
              hoverEffect="lift"
              textAlign="center"
              rootMargin="-60px"
            />
            <SplitText
              tag="span"
              text="Tech Stack"
              charClassName="text-gradient"
              effect="rise"
              splitType="chars"
              delay={30}
              duration={0.85}
              hoverEffect="lift"
              textAlign="center"
              rootMargin="-60px"
            />
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-display leading-relaxed">
            Switch tabs or click any card behind the stack to explore my engineering toolkit.
          </p>
        </AnimatedSectionHeader>

        {/* Segmented Category Pill Switcher (React Bits RubberSegment feel) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full bg-[#070b18]/90 [.light_&]:bg-white/90 border border-white/10 [.light_&]:border-sky-300/70 shadow-lg">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-display font-semibold transition-colors cursor-pointer select-none ${
                    isActive
                      ? 'text-slate-950 [.light_&]:text-slate-950'
                      : 'text-slate-300 [.light_&]:text-slate-600 hover:text-white [.light_&]:hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-deck-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#00FF87] shadow-[0_0_18px_rgba(0,245,212,0.35)]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{cat.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Stacked SpotlightCard Deck */}
        <div ref={deckRef} className="relative mx-auto max-w-4xl pb-16 sm:pb-20">
          <div className="grid">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const stackOffset = (idx - activeIndex + total) % total
              const isFront = stackOffset === 0
              const translateY = stackOffset * 18
              const scale = 1 - stackOffset * 0.042
              const opacity = Math.max(0.42, 1 - stackOffset * 0.2)

              return (
                <motion.div
                  key={cat.id}
                  style={{
                    gridArea: '1 / 1',
                    zIndex: total - stackOffset,
                    transformOrigin: 'top center'
                  }}
                  animate={{
                    y: translateY,
                    scale,
                    opacity
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 26
                  }}
                  onClick={() => {
                    if (!isFront) setActiveIndex(idx)
                  }}
                  onPointerMove={isFront ? handlePointerMove : undefined}
                  onPointerLeave={
                    isFront ? () => setSpotlight((prev) => ({ ...prev, active: false })) : undefined
                  }
                  className={`relative rounded-3xl overflow-hidden border border-white/12 [.light_&]:border-sky-300/80 bg-[#060a16] [.light_&]:bg-white shadow-[0_22px_55px_rgba(0,0,0,0.65)] [.light_&]:shadow-[0_18px_40px_rgba(2,132,199,0.14)] ${
                    isFront ? 'cursor-default' : 'cursor-pointer hover:border-[#00F5D4]/45'
                  }`}
                >
                  {/* React Bits Cursor Spotlight Layer (Active Card Only) */}
                  {isFront && (
                    <div
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        opacity: spotlight.active ? 1 : 0,
                        background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${cat.accentSoft}, transparent 68%)`
                      }}
                    />
                  )}

                  {/* Top Accent Conduit Line */}
                  <div
                    className={`h-[2.5px] w-full bg-gradient-to-r ${cat.barGradient}`}
                  />

                  {/* Compact Header */}
                  <div className="relative z-10 px-5 sm:px-7 pt-5 pb-4 border-b border-white/10 [.light_&]:border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border"
                        style={{
                          background: cat.accentSoft,
                          borderColor: `${cat.accent}55`,
                          color: cat.accent
                        }}
                      >
                        {cat.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em]"
                            style={{ color: cat.accent }}
                          >
                            {cat.indexLabel}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500">
                            • {cat.skills.length} skills
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-display font-bold text-white [.light_&]:text-slate-900 truncate">
                          {cat.title}
                        </h3>
                      </div>
                    </div>

                    {isFront && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            goPrev()
                          }}
                          aria-label="Previous skill category"
                          className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 [.light_&]:bg-slate-100 [.light_&]:hover:bg-slate-200 border border-white/10 [.light_&]:border-slate-300 flex items-center justify-center text-slate-200 [.light_&]:text-slate-700 transition-colors cursor-pointer"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <span className="text-[11px] font-mono text-slate-400 [.light_&]:text-slate-600 px-1.5 tabular-nums">
                          0{activeIndex + 1}/0{total}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            goNext()
                          }}
                          aria-label="Next skill category"
                          className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 [.light_&]:bg-slate-100 [.light_&]:hover:bg-slate-200 border border-white/10 [.light_&]:border-slate-300 flex items-center justify-center text-slate-200 [.light_&]:text-slate-700 transition-colors cursor-pointer"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Compact 2-Column Skill Grid */}
                  <div className="relative z-10 p-5 sm:p-7">
                    <p className="text-xs sm:text-sm text-slate-400 [.light_&]:text-slate-600 mb-4 font-display">
                      {cat.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {cat.skills.map((skill, j) => (
                        <motion.div
                          key={skill.name}
                          initial={false}
                          animate={{
                            opacity: isFront ? 1 : 0.7,
                            y: isFront ? 0 : 4
                          }}
                          transition={{
                            duration: 0.28,
                            delay: isFront ? j * 0.03 : 0
                          }}
                          className="p-3 rounded-xl bg-white/[0.035] [.light_&]:bg-sky-50/65 border border-white/[0.08] [.light_&]:border-sky-200/75 hover:border-primary/40 transition-colors space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs sm:text-sm font-display font-medium text-slate-100 [.light_&]:text-slate-900 truncate">
                              {skill.name}
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-medium border ${getCategoryColor(
                                  skill.category
                                )}`}
                              >
                                {skill.category}
                              </span>
                              <span
                                className="text-[11px] font-mono font-bold tabular-nums w-8 text-right"
                                style={{ color: cat.accent }}
                              >
                                {skill.level}%
                              </span>
                            </div>
                          </div>

                          <div className="w-full h-1.5 bg-slate-800 [.light_&]:bg-slate-200 rounded-full overflow-hidden">
                            <motion.div
                              initial={false}
                              animate={{ width: isFront ? `${skill.level}%` : '0%' }}
                              transition={{
                                duration: 0.55,
                                delay: isFront ? 0.08 + j * 0.035 : 0,
                                ease: [0.22, 1, 0.36, 1]
                              }}
                              className={`h-full rounded-full bg-gradient-to-r ${cat.barGradient}`}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
