import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSectionHeader from './AnimatedSectionHeader'
import SplitText from './SplitText'
import {
  MessageSquare,
  Plus,
  Star,
  Send,
  X,
  Trash2,
  UserCheck
} from 'lucide-react'

interface TestimonialEntry {
  id: string
  name: string
  role: string
  relationship: 'Teammate' | 'Mentor' | 'Client' | 'Friend' | 'Classmate'
  rating: number
  message: string
  createdAt: string
}

const STORAGE_KEY = 'portfolio_testimonials_v1'

const RELATIONSHIP_OPTIONS: TestimonialEntry['relationship'][] = [
  'Teammate',
  'Mentor',
  'Client',
  'Friend',
  'Classmate'
]

const Testimonials = () => {
  const [entries, setEntries] = useState<TestimonialEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as TestimonialEntry[]
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // Ignore storage errors
    }
    return []
  })

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [relationship, setRelationship] = useState<TestimonialEntry['relationship']>('Teammate')
  const [rating, setRating] = useState(5)
  const [message, setMessage] = useState('')
  const [submittedNotice, setSubmittedNotice] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    } catch {
      // Ignore quota errors
    }
  }, [entries])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return

    const newEntry: TestimonialEntry = {
      id: `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      role: role.trim() || relationship,
      relationship,
      rating,
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    }

    setEntries((prev) => [newEntry, ...prev])
    setName('')
    setRole('')
    setRelationship('Teammate')
    setRating(5)
    setMessage('')
    setIsFormOpen(false)
    setSubmittedNotice(true)
    setTimeout(() => setSubmittedNotice(false), 3000)
  }

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <AnimatedSectionHeader className="text-center mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-2 shadow-[0_0_15px_rgba(0,245,212,0.15)]">
            <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.22em] font-display font-semibold text-primary">
              Community &amp; Collaboration
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight text-white leading-tight">
            <SplitText tag="span" text="Teammate & Peer" className="mr-[0.28em]" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
            <SplitText tag="span" text="Endorsements" charClassName="text-gradient" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-display leading-relaxed">
            A dedicated space for teammates, mentors, friends, and collaborators to share real feedback.
          </p>
        </AnimatedSectionHeader>

        {/* Success Toast */}
        <AnimatePresence>
          {submittedNotice && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="max-w-md mx-auto mb-8 px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 [.light_&]:text-emerald-700 text-xs font-display font-medium text-center flex items-center justify-center gap-2"
            >
              <UserCheck size={15} />
              <span>Thank you! Your endorsement has been added.</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Action Bar when entries exist */}
        {entries.length > 0 && (
          <div className="flex justify-end mb-6">
            <button
              type="button"
              onClick={() => setIsFormOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5D4] to-[#38BDF8] text-black font-display font-semibold text-xs shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              {isFormOpen ? <X size={15} /> : <Plus size={15} />}
              <span>{isFormOpen ? 'Close Form' : 'Leave an Endorsement'}</span>
            </button>
          </div>
        )}

        {/* Interactive Endorsement Form */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.form
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto mb-12 surface-card p-6 sm:p-8 rounded-3xl border border-[#00F5D4]/30 [.light_&]:border-sky-300 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-display font-semibold text-white [.light_&]:text-slate-900">
                  Write an Endorsement
                </h3>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  aria-label="Close endorsement form"
                  className="p-1.5 rounded-lg hover:bg-white/10 [.light_&]:hover:bg-slate-200 text-slate-400 [.light_&]:text-slate-600 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 [.light_&]:text-slate-600 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kasun Perera"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 text-sm text-white [.light_&]:text-slate-900 placeholder-slate-500 focus:border-[#00F5D4] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 [.light_&]:text-slate-600 mb-1.5">
                    Role / Company
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Backend Engineer at Innovior"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 text-sm text-white [.light_&]:text-slate-900 placeholder-slate-500 focus:border-[#00F5D4] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 [.light_&]:text-slate-600 mb-1.5">
                    Relationship
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {RELATIONSHIP_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setRelationship(opt)}
                        className={`px-3 py-1 rounded-full text-xs font-display font-medium border transition-colors cursor-pointer ${
                          relationship === opt
                            ? 'bg-[#00F5D4]/20 border-[#00F5D4]/60 text-[#00F5D4] [.light_&]:bg-teal-100 [.light_&]:border-teal-500 [.light_&]:text-teal-800'
                            : 'bg-white/5 border-white/10 text-slate-300 [.light_&]:bg-slate-100 [.light_&]:border-slate-200 [.light_&]:text-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 [.light_&]:text-slate-600 mb-1.5">
                    Rating
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} stars`}
                        className="p-1 cursor-pointer hover:scale-110 transition-transform"
                      >
                        <Star
                          size={18}
                          className={star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600 [.light_&]:text-slate-300'}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 [.light_&]:text-slate-600 mb-1.5">
                  Your Feedback *
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what it was like collaborating or working with Malith..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 text-sm text-white [.light_&]:text-slate-900 placeholder-slate-500 focus:border-[#00F5D4] focus:outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 [.light_&]:bg-slate-100 [.light_&]:hover:bg-slate-200 text-xs font-display font-medium text-slate-300 [.light_&]:text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-[#00F5D4] to-[#38BDF8] text-black font-display font-semibold text-xs shadow-md hover:opacity-95 cursor-pointer"
                >
                  <Send size={14} />
                  <span>Submit Endorsement</span>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Blank State OR Submitted Testimonials Grid */}
        {entries.length === 0 ? (
          !isFormOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto surface-card rounded-3xl p-8 sm:p-10 text-center border border-dashed border-white/15 [.light_&]:border-sky-300/80 space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 [.light_&]:bg-sky-100 border border-primary/30 [.light_&]:border-sky-300 flex items-center justify-center text-primary [.light_&]:text-teal-700 mx-auto">
                <MessageSquare size={24} />
              </div>
              <h3 className="text-lg font-display font-semibold text-white [.light_&]:text-slate-900">
                Waiting for the First Endorsement
              </h3>
              <p className="text-sm text-slate-400 [.light_&]:text-slate-600 max-w-md mx-auto leading-relaxed">
                This section is intentionally kept blank until teammates, mentors, friends, or clients share their own words.
              </p>
              <button
                type="button"
                onClick={() => setIsFormOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00F5D4] to-[#38BDF8] text-black font-display font-semibold text-xs shadow-[0_0_24px_rgba(0,245,212,0.28)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              >
                <Plus size={15} />
                <span>Leave an Endorsement</span>
              </button>
            </motion.div>
          )
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {entries.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="surface-card rounded-2xl p-6 border border-white/10 [.light_&]:border-sky-200 flex flex-col justify-between gap-4 relative group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} size={14} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 [.light_&]:bg-teal-100 text-primary [.light_&]:text-teal-800 border border-primary/25 [.light_&]:border-teal-300">
                      {item.relationship}
                    </span>
                  </div>
                  <p className="text-sm text-slate-200 [.light_&]:text-slate-700 leading-relaxed">
                    &ldquo;{item.message}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 [.light_&]:border-slate-200 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-display font-semibold text-white [.light_&]:text-slate-900">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-400 [.light_&]:text-slate-500">
                      {item.role} • {item.createdAt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    title="Remove endorsement"
                    aria-label="Remove endorsement"
                    className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-rose-500/15 text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Testimonials
