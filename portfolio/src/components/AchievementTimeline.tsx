import React, { useRef, useState, useEffect } from 'react'
import SplitText from './SplitText'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  MotionValue
} from 'framer-motion'
import AnimatedSectionHeader from './AnimatedSectionHeader'
import {
  Award,
  Calendar,
  Trophy,
  Star,
  Zap,
  BookOpen,
  Code,
  Briefcase,
  GraduationCap,
  Users
} from 'lucide-react'

interface AchievementItem {
  year: string
  title: string
  category: string
  description: string
  icon: React.ReactNode
  badgeImage?: string
  color: string
  bgColor: string
  skills: string[]
}

interface StaircaseStepProps {
  achievement: AchievementItem
  index: number
  total: number
  smoothProgress: MotionValue<number>
  isMobile: boolean
  isActive: boolean
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

const StaircaseStep: React.FC<StaircaseStepProps> = ({
  achievement,
  index,
  total,
  smoothProgress,
  isMobile,
  isActive
}) => {
  // Even-indexed items on LEFT, Odd-indexed items on RIGHT (Upper-Left -> Lower-Right staircase)
  const isLeft = index % 2 === 0
  const stepSpacingY = isMobile ? 185 : 210
  const focusBand = 0.25
  const fadeSpan = 1.05 // Fades out cleanly by |delta| = 1.30 (~2 staggered cards visible)

  const getDelta = (p: number) => index - p * (total - 1)

  const y = useTransform(smoothProgress, (p) => getDelta(p) * stepSpacingY)

  const cardTransform = useTransform(smoothProgress, (p) => {
    const delta = getDelta(p)
    const absD = Math.abs(delta)
    const ty = delta * stepSpacingY

    if (absD <= focusBand) {
      return `translate3d(0px, ${ty.toFixed(2)}px, 0px) rotateX(0deg) rotateY(0deg) scale(1)`
    }

    const t = clamp01((absD - focusBand) / fadeSpan)
    // Hinge direction: swing outer edge backward (-Z, behind the center spine)
    const flipSign = isMobile ? 1 : isLeft ? -1 : 1
    const pullSign = isMobile ? -1 : isLeft ? 1 : -1

    if (delta > 0) {
      // Below / Unfolding out from the center spine
      const pullX = pullSign * t * (isMobile ? 22 : 42)
      const tz = -100 * t
      const rx = -14 * t
      const ry = flipSign * (t * 62)
      const sc = 1 - t * 0.18 // 0.82 -> 1
      return `translate3d(${pullX.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`
    }

    // Above / Flipping cleanly into the center straight spine as it vanishes
    const pullX = pullSign * t * (isMobile ? 28 : 54)
    const tz = -130 * t
    const rx = 16 * t
    const ry = flipSign * (t * 84)
    const sc = 1 - t * 0.26 // 1 -> 0.74
    return `translate3d(${pullX.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`
  })

  const opacity = useTransform(smoothProgress, (p) => {
    const absD = Math.abs(getDelta(p))
    if (absD <= focusBand) return 1
    const t = clamp01((absD - focusBand) / fadeSpan)
    return 1 - t
  })

  const filter = useTransform(smoothProgress, (p) => {
    const delta = getDelta(p)
    const absD = Math.abs(delta)
    if (absD <= focusBand) return 'blur(0px)'
    const t = clamp01((absD - focusBand) / fadeSpan)
    const maxBlur = delta > 0 ? 5 : 6
    return `blur(${(t * maxBlur).toFixed(2)}px)`
  })

  const connectorScaleX = useTransform(smoothProgress, (p) => {
    const absD = Math.abs(getDelta(p))
    if (absD <= focusBand) return 1
    const t = clamp01((absD - focusBand) / fadeSpan)
    return 1 - t * 0.85
  })

  const nodeScale = useTransform(smoothProgress, (p) => {
    const absD = Math.abs(getDelta(p))
    return absD < 0.35 ? 1.18 : Math.max(0.75, 1 - absD * 0.2)
  })

  const zIndex = useTransform(smoothProgress, (p) => {
    const absD = Math.abs(getDelta(p))
    // Active card sits in front of center spine (z=20); flipping cards tuck behind (z<20)
    return absD <= 0.35 ? 35 : Math.round(18 - absD * 8)
  })

  const pointerEvents = useTransform(smoothProgress, (p) =>
    Math.abs(getDelta(p)) < 0.8 ? 'auto' : 'none'
  )

  const stepNumber = String(index + 1).padStart(2, '0')

  return (
    <>
      {/* Center-Spine Junction Node (rides vertically with its step along the straight spine) */}
      <motion.div
        style={{ y, opacity, scale: nodeScale, zIndex: 25 }}
        className="absolute left-5 sm:left-8 md:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center will-change-transform"
      >
        <div
          className={`relative w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 transition-colors duration-300 flex items-center justify-center ${
            isActive
              ? 'bg-[#070b18] [.light_&]:bg-white border-[#00F5D4] shadow-[0_0_20px_#00F5D4,0_0_36px_rgba(56,189,248,0.55)]'
              : 'bg-[#070b18]/90 [.light_&]:bg-white border-white/25 [.light_&]:border-slate-400'
          }`}
        >
          <span
            className={`text-[10px] font-mono font-bold ${
              isActive
                ? 'text-[#00F5D4] [.light_&]:text-teal-700'
                : 'text-slate-400 [.light_&]:text-slate-500'
            }`}
          >
            {stepNumber}
          </span>
          {isActive && (
            <span className="absolute -inset-1.5 rounded-full border border-[#00F5D4]/60 animate-ping opacity-40" />
          )}
        </div>
      </motion.div>

      {/* Desktop Horizontal Glowing Connector Line from Center Spine */}
      <motion.div
        style={{
          y,
          scaleX: connectorScaleX,
          opacity,
          zIndex: 22
        }}
        className={`hidden md:block absolute top-1/2 -mt-[1px] h-[2px] w-14 pointer-events-none will-change-transform ${
          isLeft
            ? 'right-1/2 origin-right bg-gradient-to-l from-[#00F5D4] via-[#38BDF8] to-[#00F5D4]/30'
            : 'left-1/2 origin-left bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#00F5D4]/30'
        } shadow-[0_0_12px_rgba(0,245,212,0.6)]`}
      />

      {/* Mobile Horizontal Connector Line from Left Spine */}
      <motion.div
        style={{
          y,
          scaleX: connectorScaleX,
          opacity,
          zIndex: 22
        }}
        className="md:hidden absolute left-5 sm:left-8 top-1/2 -mt-[1px] h-[2px] w-6 sm:w-8 origin-left bg-gradient-to-r from-[#00F5D4] to-[#38BDF8]/30 shadow-[0_0_10px_rgba(0,245,212,0.55)] pointer-events-none will-change-transform"
      />

      {/* 3D Rolling Staircase Achievement Card */}
      <motion.div
        style={{
          transform: cardTransform,
          transformOrigin: isMobile ? 'left center' : isLeft ? 'right center' : 'left center',
          opacity,
          filter,
          zIndex,
          pointerEvents,
          transformStyle: 'preserve-3d'
        }}
        className={`absolute top-1/2 -mt-[150px] sm:-mt-[165px] will-change-transform ${
          isMobile
            ? 'left-11 right-3 sm:left-16 sm:right-6'
            : isLeft
            ? 'right-[calc(50%+3.5rem)] w-[min(440px,calc(50%-4.5rem))]'
            : 'left-[calc(50%+3.5rem)] w-[min(440px,calc(50%-4.5rem))]'
        }`}
      >
        <div
          className={`relative rounded-2xl p-4 sm:p-6 backdrop-blur-md transition-colors duration-300 border ${
            isActive
              ? 'bg-[#070b18]/95 [.light_&]:bg-gradient-to-br [.light_&]:from-white/90 [.light_&]:to-sky-50/90 border-[#00F5D4]/75 [.light_&]:border-teal-500/80 shadow-[0_0_38px_rgba(0,245,212,0.22),0_20px_50px_rgba(0,0,0,0.65)] [.light_&]:shadow-[0_20px_45px_rgba(2,132,199,0.22)]'
              : 'bg-[#070b18]/80 [.light_&]:bg-white/80 border-white/15 [.light_&]:border-sky-200/80 shadow-xl'
          }`}
        >
          {/* Terminal Dot on Card Edge */}
          <div
            className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#00F5D4] shadow-[0_0_10px_#00F5D4] ${
              isLeft ? '-right-1.5' : '-left-1.5'
            }`}
          />

          {/* Year Badge + Step Number */}
          <div className={`flex items-center justify-between gap-2 mb-2.5 sm:mb-3 ${!isMobile && isLeft ? 'flex-row-reverse' : ''}`}>
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold ${achievement.bgColor} border border-white/10 text-white [.light_&]:text-slate-900`}
            >
              <Calendar size={12} className="text-[#00F5D4] [.light_&]:text-teal-700 flex-shrink-0" />
              <span className="font-display tracking-wide">{achievement.year}</span>
            </div>
            <span
              className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                isActive
                  ? 'text-[#00F5D4] border-[#00F5D4]/45 bg-[#00F5D4]/10 [.light_&]:text-teal-700 [.light_&]:border-teal-500/40'
                  : 'text-slate-400 border-white/10 bg-white/5 [.light_&]:text-slate-500 [.light_&]:border-slate-300'
              }`}
            >
              STEP {stepNumber}
            </span>
          </div>

          {/* Achievement Header */}
          <div className={`flex items-start gap-3 sm:gap-3.5 mb-2.5 ${!isMobile && isLeft ? 'flex-row-reverse text-right' : ''}`}>
            {achievement.badgeImage ? (
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white p-1 border border-white/40 flex items-center justify-center flex-shrink-0 shadow-md">
                <img
                  src={achievement.badgeImage}
                  alt={achievement.title}
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
            ) : (
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${achievement.bgColor} border border-white/10 flex items-center justify-center flex-shrink-0 shadow-md`}
              >
                {achievement.icon}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm sm:text-lg font-display font-bold text-white [.light_&]:text-slate-900 leading-snug mb-0.5">
                {achievement.title}
              </h3>
              <p className="text-[#00F5D4] [.light_&]:text-teal-700 text-xs font-medium font-display">
                {achievement.category}
              </p>
            </div>
          </div>

          {/* Description */}
          <p
            className={`text-slate-300 [.light_&]:text-slate-600 leading-relaxed mb-3 text-xs sm:text-[13px] font-display ${
              !isMobile && isLeft ? 'text-right' : ''
            }`}
          >
            {achievement.description}
          </p>

          {/* Skills Tags */}
          <div className={`flex flex-wrap gap-1.5 ${!isMobile && isLeft ? 'justify-end' : ''}`}>
            {achievement.skills.map((skill, skillIndex) => (
              <span
                key={skillIndex}
                className="px-2 py-0.5 bg-white/5 [.light_&]:bg-slate-200 border border-white/10 [.light_&]:border-slate-300 rounded-full text-[10px] sm:text-[11px] text-slate-300 [.light_&]:text-slate-700 font-display font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  )
}

const AchievementTimeline: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile, { passive: true })
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const achievements: AchievementItem[] = [
    {
      year: 'May 2026 – November 2026',
      title: 'Full Stack Developer Intern @ Innovior',
      category: 'Professional Experience',
      description:
        'Contributed to production-grade software applications at Innovior (Pvt) Ltd. Architected frontends with Next.js, built backend microservices with Nest.JS, managed MongoDB and AWS S3 cloud storage, developed RESTful APIs, and created UI/UX prototypes in Figma.',
      icon: <Briefcase size={20} className="text-[#00F5D4]" />,
      color: 'from-[#00F5D4] to-[#38BDF8]',
      bgColor: 'bg-primary/20',
      skills: ['Next.js', 'Nest.JS', 'MongoDB', 'AWS S3', 'REST APIs', 'Figma']
    },
    {
      year: '2025 – 2026',
      title: 'HND in Software Engineering & BSc (Hons) Reading',
      category: 'Higher Education (NIBM)',
      description:
        'Higher National Diploma in Software Engineering (2025–2026) at National Institute of Business Management (NIBM), Kandy, and actively reading for BSc (Hons) in Computer Science, mastering distributed architecture and system design.',
      icon: <GraduationCap size={20} className="text-blue-400" />,
      badgeImage: '/images/nibm-logo.png',
      color: 'from-blue-500 to-indigo-500',
      bgColor: 'bg-blue-500/20',
      skills: ['BSc (Hons) Reading', 'HNDSE', 'Software Architecture', 'System Analysis', 'Cloud Solutions']
    },
    {
      year: '2025',
      title: 'SoundWave — Music Streaming PWA',
      category: 'Full-Stack Project',
      description:
        'Engineered a Spotify-inspired Progressive Web Application using React, Firebase, Tailwind CSS, and Howler.js. Features 10-band equalizer, spatial audio, mood-based music curation, audio queue, and comprehensive admin analytics dashboard.',
      icon: <Code size={20} className="text-cyan-400" />,
      color: 'from-cyan-500 to-teal-400',
      bgColor: 'bg-cyan-500/20',
      skills: ['React', 'Firebase Auth & Firestore', 'Tailwind CSS', 'Howler.js', 'PWA']
    },
    {
      year: '2025',
      title: 'AgroSmart & AgroSmart 2.0 — Smart IoT Agriculture',
      category: 'IoT & Telemetry Engineering',
      description:
        'Developed an IoT smart agriculture monitoring system integrating environmental sensors, real-time dashboard for soil moisture, temperature, and humidity, automated irrigation thresholds, and interactive data-driven visualization dashboards.',
      icon: <Zap size={20} className="text-emerald-400" />,
      color: 'from-emerald-500 to-green-400',
      bgColor: 'bg-emerald-500/20',
      skills: ['IoT Sensors', 'Real-Time Telemetry', 'Automated Irrigation', 'Data Visualization']
    },
    {
      year: '2024 – 2025',
      title: 'Diploma in Software Engineering (DSE)',
      category: 'Academic Program (NIBM)',
      description:
        'Enrolled in Diploma in Software Engineering at National Institute of Business Management (NIBM), Kandy, building core proficiencies in object-oriented programming, Java, JavaScript, relational databases (MySQL), and web development.',
      icon: <BookOpen size={20} className="text-purple-400" />,
      badgeImage: '/images/nibm-logo.png',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/20',
      skills: ['Java', 'JavaScript', 'MySQL', 'OOP Design', 'Web Engineering']
    },
    {
      year: '2024',
      title: 'Committee Member – IT Society & CYBOTS Robotics',
      category: 'Leadership & Events (NIBM)',
      description:
        'Elected Committee Member of the NIBM IT Society. Served as a lead organizer for flagship collegiate technology initiatives including CYBOTS robotics competitions, gaming tournaments, and technical workshops.',
      icon: <Users size={20} className="text-amber-400" />,
      badgeImage: '/images/nibm-logo.png',
      color: 'from-amber-500 to-orange-400',
      bgColor: 'bg-amber-500/20',
      skills: ['IT Society Committee', 'Robotics Organizing', 'CYBOTS', 'Event Management']
    },
    {
      year: '2023 – 2024',
      title: 'G.C.E. Advanced Level — Physical Science Stream',
      category: 'Dharmaraja College, Kandy',
      description:
        'Completed collegiate secondary education in the rigorous Physical Science stream at Dharmaraja College, Kandy, developing mathematical discipline, analytical problem solving, and scientific foundations.',
      icon: <Award size={20} className="text-[#C5A880]" />,
      badgeImage: '/images/dharmaraja-badge.jpg',
      color: 'from-[#C5A880] to-[#E7CEAB]',
      bgColor: 'bg-[#C5A880]/20',
      skills: ['Physical Science', 'Advanced Mathematics', 'Analytical Reasoning', 'Problem Solving']
    },
    {
      year: '2013 – 2024',
      title: '11-Year Collegiate Foundation & Sports Leadership',
      category: 'Dharmaraja College, Kandy',
      description:
        'An 11-year foundation (2013–2024) at Dharmaraja College, completing G.C.E. Ordinary Level (2020) and representing the college in U15 Cricket and U19 Baseball (later joining the NIBM Cricket Team), cultivating team leadership and endurance.',
      icon: <Star size={20} className="text-emerald-400" />,
      badgeImage: '/images/dharmaraja-badge.jpg',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-500/20',
      skills: ['11 Yrs Collegiate Heritage', 'U15 Cricket', 'U19 Baseball', 'NIBM Cricket', 'Team Leadership']
    }
  ]

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end']
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 24,
    restDelta: 0.0005
  })

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const idx = Math.min(
      achievements.length - 1,
      Math.max(0, Math.round(latest * (achievements.length - 1)))
    )
    if (idx !== activeIndex) {
      setActiveIndex(idx)
    }
  })

  // ~120vh per item + 40vh buffer
  const scrollHeightVh = achievements.length * 120 + 40

  return (
    <section id="achievements" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <AnimatedSectionHeader className="text-center mb-12 sm:mb-16">
          <p className="section-kicker mb-3">Authentic Milestones &amp; Journey</p>
          <h2 className="section-title text-white">
            <SplitText tag="span" text="Achievement" className="mr-[0.28em]" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
            <SplitText tag="span" text="Timeline" charClassName="text-gradient" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
          </h2>
          <p className="text-slate-300 mt-4 max-w-2xl mx-auto font-display text-sm sm:text-base leading-relaxed">
            Key professional, academic, leadership, and athletic milestones verified from my engineering journey.
          </p>
        </AnimatedSectionHeader>

        {/* Reduced-Motion Fallback: Clean Static Alternating Timeline */}
        {prefersReducedMotion ? (
          <div className="relative">
            <div className="absolute left-4 sm:left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00F5D4] via-[#38BDF8] to-[#00FF87] md:-translate-x-0.5" />
            <div className="space-y-8 sm:space-y-12">
              {achievements.map((achievement, index) => {
                const isLeft = index % 2 === 0
                return (
                  <div
                    key={index}
                    className={`relative flex items-center ${
                      isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                    } flex-col md:gap-8`}
                  >
                    <div className="absolute left-4 sm:left-8 md:left-1/2 w-3.5 h-3.5 bg-[#00F5D4] rounded-full -translate-x-1/2 z-10 shadow-[0_0_12px_#00F5D4]" />
                    <div className={`w-full md:w-5/12 pl-10 sm:pl-16 md:pl-0 ${isLeft ? 'md:text-right' : ''}`}>
                      <div className="surface-card p-5 border border-white/15">
                        <span className="text-xs font-semibold text-[#00F5D4] font-display">{achievement.year}</span>
                        <h3 className="text-lg font-display font-bold text-white [.light_&]:text-slate-900 mt-1 mb-1">
                          {achievement.title}
                        </h3>
                        <p className="text-xs text-primary font-display mb-2">{achievement.category}</p>
                        <p className="text-sm text-slate-300 [.light_&]:text-slate-600 mb-3">{achievement.description}</p>
                        <div className={`flex flex-wrap gap-1.5 ${isLeft ? 'md:justify-end' : ''}`}>
                          {achievement.skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="px-2.5 py-0.5 bg-white/5 border border-white/10 rounded-full text-xs text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="hidden md:block w-5/12" />
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          /* Rolling Staircase Pinned Scroll Stage */
          <div
            ref={scrollContainerRef}
            style={{ height: `${scrollHeightVh}vh` }}
            className="relative"
          >
            <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
              {/* Top Step Counter HUD */}
              <div className="absolute top-20 sm:top-24 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#070b18]/85 [.light_&]:bg-white/90 border border-[#00F5D4]/30 [.light_&]:border-slate-300 backdrop-blur-md shadow-lg">
                <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse shadow-[0_0_8px_#00F5D4]" />
                <span className="text-xs font-mono font-semibold text-[#00F5D4] [.light_&]:text-teal-700 tracking-wider">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(achievements.length).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-display uppercase tracking-widest text-slate-400 [.light_&]:text-slate-600 hidden sm:inline">
                  • Milestones
                </span>
              </div>

              {/* 3D Perspective Stage Container */}
              <div
                style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
                className="relative w-full h-full max-w-6xl mx-auto flex items-center justify-center"
              >
                {/* Fixed Straight Vertical Center Spine */}
                <div className="absolute left-5 sm:left-8 md:left-1/2 md:-translate-x-1/2 top-16 bottom-12 w-[3px] rounded-full bg-white/10 [.light_&]:bg-slate-300/70 z-20 pointer-events-none">
                  {/* Glowing Progress Track */}
                  <motion.div
                    style={{ scaleY: smoothProgress }}
                    className="w-full h-full rounded-full bg-gradient-to-b from-[#00F5D4] via-[#38BDF8] to-[#00FF87] origin-top shadow-[0_0_18px_rgba(0,245,212,0.75)] will-change-transform"
                  />
                </div>

                {/* Rolling Staircase Steps (Left & Right Alternating, Rolling Upward) */}
                {achievements.map((achievement, index) => (
                  <StaircaseStep
                    key={index}
                    achievement={achievement}
                    index={index}
                    total={achievements.length}
                    smoothProgress={smoothProgress}
                    isMobile={isMobile}
                    isActive={activeIndex === index}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Summary Stats Grounded in Authentic CV */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6"
        >
          <div className="surface-card p-4 sm:p-6 text-center border border-white/10 hover:border-primary/40 transition-all">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <Award className="text-primary" size={20} />
            </div>
            <div className="text-xl sm:text-3xl font-bold font-display text-white [.light_&]:text-slate-900">8</div>
            <div className="text-slate-400 [.light_&]:text-slate-500 text-[11px] sm:text-sm font-display mt-0.5 sm:mt-1">Verified Milestones</div>
          </div>

          <div className="surface-card p-4 sm:p-6 text-center border border-white/10 hover:border-primary/40 transition-all">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <GraduationCap className="text-blue-400" size={20} />
            </div>
            <div className="text-xl sm:text-3xl font-bold font-display text-white [.light_&]:text-slate-900">BSc &amp; HND</div>
            <div className="text-slate-400 [.light_&]:text-slate-500 text-[11px] sm:text-sm font-display mt-0.5 sm:mt-1">NIBM Software Eng</div>
          </div>

          <div className="surface-card p-4 sm:p-6 text-center border border-white/10 hover:border-primary/40 transition-all">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <Trophy className="text-emerald-400" size={20} />
            </div>
            <div className="text-xl sm:text-3xl font-bold font-display text-white [.light_&]:text-slate-900">11 Years</div>
            <div className="text-slate-400 [.light_&]:text-slate-500 text-[11px] sm:text-sm font-display mt-0.5 sm:mt-1">Dharmaraja Heritage</div>
          </div>

          <div className="surface-card p-4 sm:p-6 text-center border border-white/10 hover:border-primary/40 transition-all">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <Briefcase className="text-purple-400" size={20} />
            </div>
            <div className="text-xl sm:text-3xl font-bold font-display text-white [.light_&]:text-slate-900">Innovior</div>
            <div className="text-slate-400 [.light_&]:text-slate-500 text-[11px] sm:text-sm font-display mt-0.5 sm:mt-1">Full Stack Intern (May – Nov 2026)</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AchievementTimeline
