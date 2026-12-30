import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import AnimatedSectionHeader from './AnimatedSectionHeader'
import SplitText from './SplitText'
import { Calendar, MapPin, Award, Briefcase, GraduationCap, Terminal } from 'lucide-react'

interface ExperienceTheme {
  indexLabel: string
  conduit: string
  border: string
  glow: string
  headerWash: string
  accentText: string
  pillBg: string
  dot: string
  iconBox: string
}

interface ExperienceItem {
  type: string
  title: string
  organization: string
  logo?: string
  period: string
  location: string
  badge: string
  description: string
  achievements: string[]
  theme: ExperienceTheme
  current: boolean
}

interface StickyCardProps {
  item: ExperienceItem
  index: number
  total: number
  progress: MotionValue<number>
}

const StickyExperienceCard = ({ item, index, total, progress }: StickyCardProps) => {
  const targetScale = 1 - (total - 1 - index) * 0.035
  const startRange = index / total
  const scale = useTransform(progress, [startRange, 1], [1, targetScale])
  const { theme } = item

  return (
    <div
      style={{
        top: `${92 + index * 22}px`,
        zIndex: 10 + index
      }}
      className={`sticky ${index < total - 1 ? 'mb-8 sm:mb-12' : ''}`}
    >
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className="relative group will-change-transform"
      >
        {/* Main Futuristic Cyber HUD Frame */}
        <div
          className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border ${theme.border} bg-[#060a16] [.light_&]:bg-gradient-to-br [.light_&]:from-white [.light_&]:via-sky-50 [.light_&]:to-indigo-50 transition-colors duration-300 shadow-[0_18px_40px_rgba(0,0,0,0.65)] [.light_&]:shadow-[0_14px_32px_rgba(2,132,199,0.14)] ${theme.glow}`}
        >
          {/* Top Laser Conduit Line */}
          <div className={`h-[2.5px] w-full bg-gradient-to-r ${theme.conduit}`} />

          {/* Futuristic HUD Header */}
          <div className={`relative p-5 sm:p-8 bg-gradient-to-br ${theme.headerWash} border-b border-white/10 [.light_&]:border-sky-200/70 overflow-hidden`}>
            {/* Subtle Cyber Micro-Grid Overlay */}
            <div
              className="absolute inset-0 opacity-[0.06] [.light_&]:opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
                backgroundSize: '28px 28px'
              }}
            />

            <div className="relative z-10">
              {/* Top Telemetry Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase border ${theme.pillBg}`}>
                    <Terminal size={11} />
                    {theme.indexLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 rounded-full bg-white/5 [.light_&]:bg-sky-50 border border-white/10 [.light_&]:border-sky-200 text-slate-200 [.light_&]:text-slate-800 text-[11px] sm:text-xs font-display font-medium">
                    <Calendar size={11} className={theme.accentText} />
                    {item.period}
                  </span>
                  <span className={`inline-flex items-center px-2.5 sm:px-3 py-0.5 rounded-full text-[11px] sm:text-xs font-display font-semibold uppercase tracking-wider border ${theme.pillBg}`}>
                    {item.badge}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/5 [.light_&]:bg-sky-50 border border-white/10 [.light_&]:border-sky-200 text-slate-300 [.light_&]:text-slate-700 text-[11px] sm:text-xs font-display font-medium">
                  <MapPin size={12} className={theme.accentText} />
                  {item.location}
                </div>
              </div>

              {/* Title + Organization */}
              <div className="flex items-start gap-3.5 sm:gap-4">
                {item.logo ? (
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white p-1.5 border border-white/40 [.light_&]:border-sky-200 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                    <img
                      src={item.logo}
                      alt={item.organization}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                ) : (
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl border flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform ${theme.iconBox}`}>
                    {item.type === 'work' ? <Briefcase size={22} /> : <GraduationCap size={22} />}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="text-xl sm:text-3xl font-display font-semibold text-white [.light_&]:text-slate-900 tracking-tight mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className={`font-display font-medium text-sm sm:text-base flex items-center gap-1.5 sm:gap-2 ${theme.accentText}`}>
                    {item.type === 'work' ? <Briefcase size={15} /> : <GraduationCap size={15} />}
                    <span>{item.organization}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card Content */}
          <div className="p-5 sm:p-8 space-y-4 sm:space-y-6">
            <p className="text-slate-300 [.light_&]:!text-slate-700 [.light_&]:![text-shadow:none] leading-relaxed font-display text-xs sm:text-base">
              {item.description}
            </p>

            {/* Achievements */}
            <div className="space-y-2.5 sm:space-y-3">
              <div className="flex items-center gap-2 mb-2">
                <Award className={theme.accentText} size={17} />
                <h4 className="font-display font-semibold text-white [.light_&]:text-slate-900 text-xs sm:text-sm uppercase tracking-wider">
                  Key Highlights &amp; Achievements
                </h4>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-3">
                {item.achievements.map((achievement, j) => (
                  <div
                    key={j}
                    className="flex items-start gap-2.5 sm:gap-3 p-3 bg-white/[0.03] [.light_&]:bg-sky-50/80 rounded-xl border border-white/10 [.light_&]:border-sky-200/80 hover:border-primary/40 [.light_&]:hover:border-teal-400/70 hover:bg-white/[0.06] [.light_&]:hover:bg-sky-100/80 transition-all"
                  >
                    <span className={`w-2 h-2 rounded-full mt-1.5 sm:mt-2 flex-shrink-0 ${theme.dot}`} />
                    <span className="text-slate-300 [.light_&]:!text-slate-700 [.light_&]:![text-shadow:none] text-xs sm:text-sm leading-relaxed font-display">
                      {achievement}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Laser Accent */}
          <div className={`h-[2px] w-full bg-gradient-to-r ${theme.conduit} opacity-60`} />
        </div>
      </motion.div>
    </div>
  )
}

const Experience = () => {
  const stackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end']
  })
  const timeline: ExperienceItem[] = [
    {
      type: 'work',
      title: 'Full Stack Developer Intern',
      organization: 'Innovior (Pvt) Ltd',
      period: 'May 2026 – November 2026',
      location: 'Sri Lanka',
      badge: 'Industry Experience',
      description: 'Contributed to full-stack software development projects and engineered real-world production applications at Innovior (Pvt) Ltd.',
      achievements: [
        'Developed frontend applications using Next.js and backend services using Nest.JS',
        'Worked with MongoDB for database operations and AWS S3 for cloud storage solutions',
        'Developed and integrated RESTful APIs for application functionality',
        'Created UI/UX designs and high-fidelity interactive prototypes using Figma'
      ],
      theme: {
        indexLabel: '01 // INDUSTRY',
        conduit: 'from-[#00F5D4] via-[#38BDF8] to-[#00FF87]',
        border: 'border-[#00F5D4]/30 [.light_&]:border-teal-400/50 hover:border-[#00F5D4]/60',
        glow: 'group-hover:shadow-[0_24px_60px_-10px_rgba(0,245,212,0.22)]',
        headerWash: 'from-[#00F5D4]/15 via-[#38BDF8]/5 to-transparent [.light_&]:from-teal-500/15 [.light_&]:via-sky-500/5',
        accentText: 'text-[#00F5D4] [.light_&]:text-teal-700',
        pillBg: 'bg-[#00F5D4]/10 border-[#00F5D4]/30 text-[#00F5D4] [.light_&]:bg-teal-50 [.light_&]:border-teal-300 [.light_&]:text-teal-800',
        dot: 'bg-[#00F5D4] [.light_&]:bg-teal-600 shadow-[0_0_8px_rgba(0,245,212,0.7)]',
        iconBox: 'bg-[#00F5D4]/15 border-[#00F5D4]/40 text-[#00F5D4] [.light_&]:bg-teal-50 [.light_&]:border-teal-300 [.light_&]:text-teal-700'
      },
      current: false
    },
    {
      type: 'education',
      title: 'BSc (Hons) Computer Science & HNDSE',
      organization: 'National Institute of Business Management (NIBM)',
      logo: '/images/nibm-logo.png',
      period: '2025 – 2026 / Present',
      location: 'Kandy, Sri Lanka',
      badge: 'Degree & HND (Reading)',
      description: 'Higher National Diploma in Software Engineering (2025–2026) and actively reading for BSc (Hons) in Computer Science at NIBM Kandy. Committee member of the NIBM IT Society and member of the NIBM Cricket Team.',
      achievements: [
        'Reading for BSc (Hons) Computer Science degree',
        'Higher National Diploma in Software Engineering (2025–2026)',
        'Committee Member – IT Society, NIBM',
        'Member of Cricket Team – NIBM & organizer for CYBOTS robotics competitions'
      ],
      theme: {
        indexLabel: '02 // DEGREE',
        conduit: 'from-[#38BDF8] via-[#6366F1] to-[#A855F7]',
        border: 'border-[#38BDF8]/30 [.light_&]:border-sky-400/50 hover:border-[#38BDF8]/60',
        glow: 'group-hover:shadow-[0_24px_60px_-10px_rgba(56,189,248,0.22)]',
        headerWash: 'from-[#38BDF8]/15 via-[#6366F1]/10 to-transparent [.light_&]:from-sky-500/15 [.light_&]:via-indigo-500/10',
        accentText: 'text-[#38BDF8] [.light_&]:text-sky-700',
        pillBg: 'bg-[#38BDF8]/10 border-[#38BDF8]/30 text-[#38BDF8] [.light_&]:bg-sky-50 [.light_&]:border-sky-300 [.light_&]:text-sky-800',
        dot: 'bg-[#38BDF8] [.light_&]:bg-sky-600 shadow-[0_0_8px_rgba(56,189,248,0.7)]',
        iconBox: 'bg-[#38BDF8]/15 border-[#38BDF8]/40 text-[#38BDF8] [.light_&]:bg-sky-50 [.light_&]:border-sky-300 [.light_&]:text-sky-700'
      },
      current: true
    },
    {
      type: 'education',
      title: 'Primary & Secondary Collegiate Education',
      organization: 'Dharmaraja College, Kandy',
      logo: '/images/dharmaraja-badge.jpg',
      period: '2013 – 2024',
      location: 'Kandy, Sri Lanka',
      badge: 'Alumnus (11 Years)',
      description: 'Completed 11 years of primary and secondary schooling (2013–2024) at the historic Dharmaraja College, Kandy. Fostered strong physical science discipline, analytical rigor, and competitive sports leadership.',
      achievements: [
        'G.C.E. Advanced Level in Physical Science Stream (2023/2024)',
        'G.C.E. Ordinary Level (2020)',
        'Represented Dharmaraja College in U15 Cricket & U19 Baseball',
        '11-year dedicated academic, ethical, and athletic collegiate foundation'
      ],
      theme: {
        indexLabel: '03 // COLLEGIATE',
        conduit: 'from-[#E7CEAB] via-[#F59E0B] to-[#00F5D4]',
        border: 'border-[#E7CEAB]/30 [.light_&]:border-amber-400/50 hover:border-[#E7CEAB]/60',
        glow: 'group-hover:shadow-[0_24px_60px_-10px_rgba(245,158,11,0.2)]',
        headerWash: 'from-[#E7CEAB]/15 via-[#F59E0B]/5 to-transparent [.light_&]:from-amber-500/15 [.light_&]:via-orange-500/5',
        accentText: 'text-[#E7CEAB] [.light_&]:text-amber-800',
        pillBg: 'bg-[#E7CEAB]/10 border-[#E7CEAB]/30 text-[#E7CEAB] [.light_&]:bg-amber-50 [.light_&]:border-amber-300 [.light_&]:text-amber-900',
        dot: 'bg-[#F59E0B] [.light_&]:bg-amber-600 shadow-[0_0_8px_rgba(245,158,11,0.7)]',
        iconBox: 'bg-[#E7CEAB]/15 border-[#E7CEAB]/40 text-[#E7CEAB] [.light_&]:bg-amber-50 [.light_&]:border-amber-300 [.light_&]:text-amber-800'
      },
      current: false
    },
    {
      type: 'education',
      title: 'Diploma in Software Engineering (DSE)',
      organization: 'National Institute of Business Management (NIBM)',
      logo: '/images/nibm-logo.png',
      period: '2024 – 2025',
      location: 'Kandy, Sri Lanka',
      badge: 'Diploma Studies (Enrolled)',
      description: 'Pursuing foundational software engineering curriculum focusing on object-oriented programming in Java, web engineering with JavaScript & modern frontend tooling, and relational databases with MySQL.',
      achievements: [
        'Diploma in Software Engineering (DSE) coursework & software fundamentals',
        'Built full-stack software and database architectures with Java, React, and MySQL',
        'Active participant in collegiate robotics events and gaming tournaments'
      ],
      theme: {
        indexLabel: '04 // DIPLOMA',
        conduit: 'from-[#A855F7] via-[#EC4899] to-[#38BDF8]',
        border: 'border-[#A855F7]/30 [.light_&]:border-violet-400/50 hover:border-[#A855F7]/60',
        glow: 'group-hover:shadow-[0_24px_60px_-10px_rgba(168,85,247,0.22)]',
        headerWash: 'from-[#A855F7]/15 via-[#EC4899]/5 to-transparent [.light_&]:from-violet-500/15 [.light_&]:via-fuchsia-500/5',
        accentText: 'text-[#C084FC] [.light_&]:text-violet-700',
        pillBg: 'bg-[#A855F7]/10 border-[#A855F7]/30 text-[#C084FC] [.light_&]:bg-violet-50 [.light_&]:border-violet-300 [.light_&]:text-violet-800',
        dot: 'bg-[#A855F7] [.light_&]:bg-violet-600 shadow-[0_0_8px_rgba(168,85,247,0.7)]',
        iconBox: 'bg-[#A855F7]/15 border-[#A855F7]/40 text-[#C084FC] [.light_&]:bg-violet-50 [.light_&]:border-violet-300 [.light_&]:text-violet-700'
      },
      current: false
    }
  ]

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <AnimatedSectionHeader className="text-center mb-16 space-y-3">
          <p className="section-kicker">// Professional &amp; Academic Journey</p>
          <h2 className="section-title text-white">
            <SplitText tag="span" text="Experience &" className="mr-[0.28em]" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
            <SplitText tag="span" text="Education" charClassName="text-gradient" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto font-display">
            From foundation years at Dharmaraja College, Kandy to engineering production web applications at Innovior and advanced degree studies at NIBM.
          </p>
        </AnimatedSectionHeader>

        <div ref={stackRef} className="relative pb-6">
          {timeline.map((item, i) => (
            <StickyExperienceCard
              key={i}
              item={item}
              index={i}
              total={timeline.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6"
        >
          <div className="surface-card p-4 sm:p-6 text-center border-primary/20 hover:border-primary/50 transition-all">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 text-primary rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <Briefcase size={20} />
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-semibold text-white [.light_&]:text-slate-900 mb-0.5 sm:mb-1">Innovior</h3>
            <p className="text-slate-400 [.light_&]:text-slate-600 text-[11px] sm:text-xs uppercase tracking-wider font-display font-semibold text-primary">
              Full Stack Intern (May – Nov 2026)
            </p>
          </div>

          <div className="surface-card p-4 sm:p-6 text-center border-primary/20 hover:border-primary/50 transition-all">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/20 text-accent rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <GraduationCap size={20} />
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-semibold text-white [.light_&]:text-slate-900 mb-0.5 sm:mb-1">NIBM &amp; Dharmaraja</h3>
            <p className="text-slate-400 [.light_&]:text-slate-600 text-[11px] sm:text-xs uppercase tracking-wider font-display font-semibold text-accent">
              BSc SE (UG) &amp; 11-Yr Alumnus
            </p>
          </div>

          <div className="surface-card p-4 sm:p-6 text-center border-primary/20 hover:border-primary/50 transition-all">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary/20 text-secondary rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <Award size={20} />
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-semibold text-white [.light_&]:text-slate-900 mb-0.5 sm:mb-1">Production Ready</h3>
            <p className="text-slate-400 [.light_&]:text-slate-600 text-[11px] sm:text-xs uppercase tracking-wider font-display font-semibold text-secondary">
              Next.js 15 &amp; Modern UI/UX
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
