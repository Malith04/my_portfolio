import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSectionHeader from './AnimatedSectionHeader'
import SplitText from './SplitText'
import {
  Copy,
  Check,
  ArrowUpRight,
  Send,
  Radio,
  ShieldCheck,
  Clock,
  Calendar
} from 'lucide-react'

const WhatsAppIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75 0 1.78.48 3.45 1.318 4.888L2.25 21.75l4.996-1.298A9.708 9.708 0 0012 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M9.4 8.5c-.22-.48-.45-.49-.66-.5h-.56c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.06 3.3 5.09 4.49 2.52.99 3.03.8 3.58.75.55-.05 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.62-.92-2.18z"
      fill="currentColor"
    />
  </svg>
)

const EmailIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect
      x="2.5"
      y="4.5"
      width="19"
      height="15"
      rx="3.5"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M4.5 7.5l6.43 4.82a1.8 1.8 0 002.14 0L19.5 7.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const LinkedInIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect
      x="2.5"
      y="2.5"
      width="19"
      height="19"
      rx="4.5"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M8 10.5v6M8 7.5v.01M11.5 16.5v-6m0 2.25c0-1.35 1-2.25 2.25-2.25s2.25.9 2.25 2.25v3.75"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const InstagramIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect
      x="2.5"
      y="2.5"
      width="19"
      height="19"
      rx="5.5"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
    <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
  </svg>
)

const FacebookIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect
      x="2.5"
      y="2.5"
      width="19"
      height="19"
      rx="5"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M15.2 7.5h-1.6a2.1 2.1 0 00-2.1 2.1v1.9H9.8v2.7h1.7v5.3h2.8v-5.3h2.1l.4-2.7h-2.5V9.9c0-.45.35-.8.8-.8h1.1V7.5z"
      fill="currentColor"
    />
  </svg>
)

interface ContactChannel {
  key: string
  label: string
  title: string
  subtitle: string
  handle: string
  copyValue: string
  hideHandle?: boolean
  link: string
  icon: (cls?: string) => JSX.Element
  gradient: string
  iconBg: string
  accentText: string
  ringGlow: string
}

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    title: 'WhatsApp Direct',
    subtitle: 'Instant messaging & quick calls',
    handle: 'Direct WhatsApp Chat',
    copyValue: 'https://wa.me/94767421844',
    hideHandle: true,
    link: 'https://wa.me/94767421844',
    icon: (cls) => <WhatsAppIcon className={cls} />,
    gradient: 'from-emerald-400 to-green-500',
    iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-400/35',
    accentText: 'text-emerald-400 [.light_&]:text-emerald-600',
    ringGlow: 'shadow-[0_0_24px_rgba(16,185,129,0.28)]'
  },
  {
    key: 'email',
    label: 'Email',
    title: 'Direct Email',
    subtitle: 'Engineering & role inquiries',
    handle: 'malithrajamanthri@gmail.com',
    copyValue: 'malithrajamanthri@gmail.com',
    link: 'mailto:malithrajamanthri@gmail.com',
    icon: (cls) => <EmailIcon className={cls} />,
    gradient: 'from-[#00F5D4] to-[#38BDF8]',
    iconBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/35',
    accentText: 'text-cyan-400 [.light_&]:text-teal-700',
    ringGlow: 'shadow-[0_0_24px_rgba(56,189,248,0.28)]'
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    title: 'LinkedIn Network',
    subtitle: 'Professional profile & career',
    handle: 'linkedin.com/in/hashintha-malith-794823361',
    copyValue: 'https://www.linkedin.com/in/hashintha-malith-794823361/',
    link: 'https://www.linkedin.com/in/hashintha-malith-794823361/',
    icon: (cls) => <LinkedInIcon className={cls} />,
    gradient: 'from-sky-400 to-indigo-500',
    iconBg: 'bg-blue-500/15 text-blue-400 border-blue-400/35',
    accentText: 'text-blue-400 [.light_&]:text-blue-600',
    ringGlow: 'shadow-[0_0_24px_rgba(59,130,246,0.28)]'
  },
  {
    key: 'instagram',
    label: 'Instagram',
    title: 'Instagram',
    subtitle: 'Design, builds & updates',
    handle: '@malith_raja',
    copyValue: '@malith_raja',
    link: 'https://www.instagram.com/malith_raja/?hl=en',
    icon: (cls) => <InstagramIcon className={cls} />,
    gradient: 'from-amber-400 via-pink-500 to-purple-600',
    iconBg: 'bg-pink-500/15 text-pink-400 border-pink-400/35',
    accentText: 'text-pink-400 [.light_&]:text-pink-600',
    ringGlow: 'shadow-[0_0_24px_rgba(236,72,153,0.28)]'
  },
  {
    key: 'facebook',
    label: 'Facebook',
    title: 'Facebook',
    subtitle: 'Community & social profile',
    handle: 'facebook.com/malith.rajamanthri',
    copyValue: 'https://www.facebook.com/malith.rajamanthri',
    link: 'https://www.facebook.com/malith.rajamanthri',
    icon: (cls) => <FacebookIcon className={cls} />,
    gradient: 'from-blue-500 to-blue-600',
    iconBg: 'bg-indigo-500/15 text-indigo-400 border-indigo-400/35',
    accentText: 'text-indigo-400 [.light_&]:text-indigo-600',
    ringGlow: 'shadow-[0_0_24px_rgba(99,102,241,0.28)]'
  }
]

const Contact = () => {
  const [activeKey, setActiveKey] = useState('whatsapp')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Collaboration',
    customSubject: '',
    message: ''
  })
  const [isSent, setIsSent] = useState(false)

  const currentChannel = CONTACT_CHANNELS.find((c) => c.key === activeKey) || CONTACT_CHANNELS[0]

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev))
    }, 2000)
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const finalSubject =
      formData.subject === 'Other' && formData.customSubject.trim()
        ? formData.customSubject.trim()
        : formData.subject
    const subject = encodeURIComponent(`[Portfolio] ${finalSubject} — from ${formData.name || 'Visitor'}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${finalSubject}\n\n${formData.message}`
    )
    window.location.href = `mailto:malithrajamanthri@gmail.com?subject=${subject}&body=${body}`
    setIsSent(true)
    setTimeout(() => setIsSent(false), 4000)
  }

  return (
    <section id="contact" className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <AnimatedSectionHeader className="text-center mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00F5D4]/10 [.light_&]:bg-white/90 [.light_&]:backdrop-blur-md border border-[#00F5D4]/30 [.light_&]:border-teal-500/45 mb-2 shadow-[0_0_20px_rgba(0,245,212,0.15)] [.light_&]:shadow-md">
            <Radio size={13} className="text-[#00F5D4] [.light_&]:text-teal-700 animate-pulse" />
            <span className="text-xs uppercase tracking-[0.22em] font-display font-semibold text-[#00F5D4] [.light_&]:text-teal-800">
              Contact Me
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight text-white leading-tight">
            <SplitText tag="span" text="Get In" className="mr-[0.28em]" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
            <SplitText tag="span" text="Touch" charClassName="text-gradient" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-display leading-relaxed">
            Ready to collaborate on new engineering projects, discuss architecture, or explore full-stack development opportunities.
          </p>

          {/* Compact Telemetry Strip */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] font-mono text-slate-400 [.light_&]:text-slate-600">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 [.light_&]:bg-white border border-white/10 [.light_&]:border-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FF87] animate-pulse" />
              AVAILABLE FOR OPEN ROLES
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 [.light_&]:bg-white border border-white/10 [.light_&]:border-slate-300">
              <Clock size={12} className="text-[#38BDF8]" />
              RESPONSE &lt; 24H
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 [.light_&]:bg-white border border-white/10 [.light_&]:border-slate-300">
              <ShieldCheck size={12} className="text-[#00F5D4]" />
              KANDY / COLOMBO, LK
            </span>
          </div>
        </AnimatedSectionHeader>

        {/* Modern 2-Column Bento Layout: Left (Channels + Compact Preview) | Right (Contact Me Form) */}
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6 lg:gap-8 items-stretch">
          {/* LEFT COLUMN: Single Channel Dock + Sleek Compact Spotlight */}
          <div className="flex flex-col justify-between gap-5">
            {/* Single Colorful Channel Selector Grid (No duplicate top/bottom bars) */}
            <div className="rounded-3xl border border-white/10 [.light_&]:border-sky-300/80 bg-[#070b18]/85 [.light_&]:bg-gradient-to-br [.light_&]:from-white/85 [.light_&]:via-sky-50/80 [.light_&]:to-teal-50/75 backdrop-blur-md p-4 sm:p-5 shadow-xl [.light_&]:shadow-sky-500/10">
              <div className="flex items-center justify-between mb-3.5 px-1">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 [.light_&]:text-slate-500">
                  Select Channel
                </span>
                <span className="text-[11px] font-mono text-[#00F5D4] [.light_&]:text-teal-700">
                  {currentChannel.label.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2 sm:gap-2.5">
                {CONTACT_CHANNELS.map((channel) => {
                  const isSelected = channel.key === activeKey
                  return (
                    <motion.button
                      key={channel.key}
                      type="button"
                      onClick={() => setActiveKey(channel.key)}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative group flex flex-col items-center justify-center gap-2 py-3 px-1.5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? `border-white/25 [.light_&]:border-slate-300 bg-white/[0.08] [.light_&]:bg-slate-100 ${channel.ringGlow}`
                          : 'border-white/5 [.light_&]:border-slate-200/80 bg-white/[0.02] [.light_&]:bg-slate-50/70 hover:bg-white/[0.06] [.light_&]:hover:bg-slate-100'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="contactActiveIndicator"
                          className={`absolute -top-[1px] inset-x-3 h-[2px] rounded-full bg-gradient-to-r ${channel.gradient}`}
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                        />
                      )}
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${channel.iconBg}`}
                      >
                        {channel.icon('w-5 h-5')}
                      </div>
                      <span
                        className={`text-[10px] sm:text-[11px] font-display font-medium truncate max-w-full ${
                          isSelected
                            ? 'text-white [.light_&]:text-slate-900'
                            : 'text-slate-400 [.light_&]:text-slate-600'
                        }`}
                      >
                        {channel.label}
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* Compact, Sleek Spotlight Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentChannel.key}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex-1 rounded-3xl border border-white/15 [.light_&]:border-sky-300/80 bg-[#070b18]/90 [.light_&]:bg-gradient-to-br [.light_&]:from-white/85 [.light_&]:via-sky-50/80 [.light_&]:to-indigo-50/75 backdrop-blur-md p-5 sm:p-7 shadow-2xl [.light_&]:shadow-sky-500/15 overflow-hidden flex flex-col justify-between"
              >
                {/* Subtle Top Gradient Accent */}
                <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${currentChannel.gradient}`} />

                {/* Channel Header */}
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 ${currentChannel.iconBg} ${currentChannel.ringGlow}`}
                    >
                      {currentChannel.icon('w-6 h-6')}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg sm:text-xl font-display font-bold text-white [.light_&]:text-slate-900 truncate">
                        {currentChannel.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 [.light_&]:text-slate-600 font-display truncate">
                        {currentChannel.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 text-[10px] font-mono text-[#00FF87] [.light_&]:text-emerald-700 flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00FF87] animate-pulse" />
                    ACTIVE
                  </span>
                </div>

                {/* Inline Handle + Copy Pill (hidden when channel hides raw number) */}
                {!currentChannel.hideHandle ? (
                  <div className="flex items-center justify-between gap-3 rounded-2xl bg-black/40 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 px-4 py-3.5 mb-5">
                    <span className="font-mono text-xs sm:text-sm text-slate-200 [.light_&]:text-slate-900 truncate">
                      {currentChannel.handle}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(currentChannel.copyValue, currentChannel.key)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium transition-colors flex-shrink-0 ${
                        copiedKey === currentChannel.key
                          ? 'bg-[#00F5D4]/20 text-[#00F5D4] [.light_&]:text-teal-700'
                          : 'bg-white/10 [.light_&]:bg-white hover:bg-white/20 text-slate-300 [.light_&]:text-slate-700 border border-white/10 [.light_&]:border-slate-300'
                      }`}
                    >
                      {copiedKey === currentChannel.key ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedKey === currentChannel.key ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-black/35 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 px-4 py-3.5 mb-5 flex items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm text-slate-300 [.light_&]:text-slate-700 font-display">
                      Start a direct conversation securely on WhatsApp
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 [.light_&]:text-emerald-700 flex-shrink-0">
                      PRIVATE
                    </span>
                  </div>
                )}

                {/* Primary Launch Button */}
                <motion.a
                  href={currentChannel.link}
                  target={currentChannel.link.startsWith('http') ? '_blank' : '_self'}
                  rel={currentChannel.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r ${currentChannel.gradient} text-black font-display font-semibold text-xs sm:text-sm shadow-lg hover:brightness-110 transition-all`}
                >
                  <span>Connect via {currentChannel.label}</span>
                  <ArrowUpRight size={16} />
                </motion.a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: Direct Contact Me Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
            className="relative rounded-3xl border border-white/15 [.light_&]:border-sky-300/80 bg-[#070b18]/90 [.light_&]:bg-gradient-to-br [.light_&]:from-white/85 [.light_&]:via-sky-50/80 [.light_&]:to-teal-50/75 backdrop-blur-md p-5 sm:p-8 shadow-2xl [.light_&]:shadow-sky-500/15 flex flex-col justify-between"
          >
            <div className="mb-5">
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#00F5D4] [.light_&]:text-teal-700 mb-1">
                // DIRECT MESSAGE
              </p>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white [.light_&]:text-slate-900">
                Contact <span className="text-gradient">Me</span>
              </h3>
              <p className="text-slate-400 [.light_&]:text-slate-600 text-xs sm:text-sm font-display mt-1">
                Send a message directly to my inbox — I typically reply within 24 hours.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-3.5 sm:space-y-4">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-display font-medium text-slate-300 [.light_&]:text-slate-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 rounded-xl focus:border-[#00F5D4] focus:outline-none text-white [.light_&]:text-slate-900 placeholder-slate-500 transition-colors text-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-display font-medium text-slate-300 [.light_&]:text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 rounded-xl focus:border-[#00F5D4] focus:outline-none text-white [.light_&]:text-slate-900 placeholder-slate-500 transition-colors text-sm"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-display font-medium text-slate-300 [.light_&]:text-slate-700 mb-1">
                  Subject
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 rounded-xl focus:border-[#00F5D4] focus:outline-none text-white [.light_&]:text-slate-900 transition-colors text-sm"
                >
                  <option value="Project Collaboration" className="bg-slate-900 [.light_&]:bg-white text-white [.light_&]:text-slate-900">
                    Project Collaboration
                  </option>
                  <option value="Full-Time Job Opportunity" className="bg-slate-900 [.light_&]:bg-white text-white [.light_&]:text-slate-900">
                    Full-Time Job Opportunity
                  </option>
                  <option value="Freelance / Contract Work" className="bg-slate-900 [.light_&]:bg-white text-white [.light_&]:text-slate-900">
                    Freelance / Contract Work
                  </option>
                  <option value="UI/UX Design & Prototyping" className="bg-slate-900 [.light_&]:bg-white text-white [.light_&]:text-slate-900">
                    UI/UX Design &amp; Prototyping
                  </option>
                  <option value="Technical Consultation" className="bg-slate-900 [.light_&]:bg-white text-white [.light_&]:text-slate-900">
                    Technical Consultation
                  </option>
                  <option value="General Inquiry" className="bg-slate-900 [.light_&]:bg-white text-white [.light_&]:text-slate-900">
                    General Inquiry
                  </option>
                  <option value="Other" className="bg-slate-900 [.light_&]:bg-white text-white [.light_&]:text-slate-900">
                    Other
                  </option>
                </select>
              </div>

              {formData.subject === 'Other' && (
                <div>
                  <label className="block text-xs font-display font-medium text-slate-300 [.light_&]:text-slate-700 mb-1">
                    Custom Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customSubject}
                    onChange={(e) => setFormData({ ...formData, customSubject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 rounded-xl focus:border-[#00F5D4] focus:outline-none text-white [.light_&]:text-slate-900 placeholder-slate-500 transition-colors text-sm"
                    placeholder="Specify your subject..."
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-display font-medium text-slate-300 [.light_&]:text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 rounded-xl focus:border-[#00F5D4] focus:outline-none text-white [.light_&]:text-slate-900 placeholder-slate-500 transition-colors resize-none text-sm"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#00FF87] [.light_&]:from-teal-600 [.light_&]:via-sky-600 [.light_&]:to-emerald-600 rounded-xl font-display font-semibold text-black [.light_&]:text-white shadow-[0_0_24px_rgba(0,245,212,0.28)] [.light_&]:shadow-[0_10px_24px_rgba(2,132,199,0.28)] hover:shadow-[0_0_32px_rgba(0,245,212,0.45)] transition-all text-sm"
              >
                {isSent ? <Check size={17} /> : <Send size={17} />}
                <span>{isSent ? 'Email Client Opened!' : 'Send Message'}</span>
              </motion.button>

              {/* One-Click Book a 15-Min Intro Call */}
              <div className="pt-3 border-t border-white/10 [.light_&]:border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-300 [.light_&]:text-slate-600">
                  <Calendar size={15} className="text-[#38BDF8] [.light_&]:text-sky-600 shrink-0" />
                  <span>Prefer a quick live chat or technical screen?</span>
                </div>
                <a
                  href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=15-Min+Intro+Call+with+Malith+Rajamanthri&details=Quick+intro+call+to+discuss+software+engineering+roles+or+project+collaboration.&add=malithrajamanthri@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/15 [.light_&]:bg-sky-50 [.light_&]:hover:bg-sky-100 border border-white/15 [.light_&]:border-sky-300 text-xs font-display font-semibold text-[#00F5D4] [.light_&]:text-teal-700 transition-colors shrink-0"
                >
                  <span>Book 15-Min Intro Call</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
