import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie, ShieldCheck, X } from 'lucide-react'
import { analyticsService } from '../services/analytics'

interface CookieConsentProps {
  isLoading?: boolean
}

const CookieConsent = ({ isLoading = false }: CookieConsentProps) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (isLoading) return
    const status = analyticsService.getConsentStatus()
    if (status === 'pending') {
      const timer = setTimeout(() => setVisible(true), 600)
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  const handleChoice = (accepted: boolean) => {
    analyticsService.setConsent(accepted)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 [.light_&]:bg-slate-900/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Cookie consent"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md rounded-2xl border border-white/15 [.light_&]:border-sky-300/80 bg-[#070b18]/95 [.light_&]:bg-white/95 backdrop-blur-xl p-5 sm:p-6 shadow-[0_25px_70px_rgba(0,0,0,0.85)] [.light_&]:shadow-[0_20px_50px_rgba(2,132,199,0.25)]"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary/15 [.light_&]:bg-teal-50 border border-primary/30 [.light_&]:border-teal-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Cookie size={19} className="text-primary [.light_&]:text-teal-700" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h4 className="font-display font-semibold text-sm sm:text-base text-white [.light_&]:text-slate-900 flex items-center gap-1.5">
                    <span>Cookies &amp; Real-Time Analytics</span>
                    <ShieldCheck size={15} className="text-accent [.light_&]:text-emerald-600" />
                  </h4>
                  <button
                    onClick={() => handleChoice(false)}
                    aria-label="Decline cookies"
                    className="p-1 rounded-lg text-slate-400 hover:text-white [.light_&]:hover:text-slate-900 hover:bg-white/10 [.light_&]:hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                </div>

                <p className="text-xs sm:text-[13px] text-slate-300 [.light_&]:text-slate-600 font-display leading-relaxed mb-4">
                  This portfolio uses cookies to measure real-time page views, popular sections, device type, and approximate country/city. Accept to enable analytics, or decline to browse privately.
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => handleChoice(true)}
                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00F5D4] to-[#38BDF8] [.light_&]:from-teal-600 [.light_&]:to-sky-600 text-black [.light_&]:text-white font-display font-semibold text-xs hover:brightness-110 transition-all shadow-md cursor-pointer"
                  >
                    Accept Cookies
                  </button>
                  <button
                    onClick={() => handleChoice(false)}
                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-white/5 [.light_&]:bg-slate-100 hover:bg-white/10 [.light_&]:hover:bg-slate-200 border border-white/15 [.light_&]:border-slate-300 text-slate-300 [.light_&]:text-slate-700 font-display font-medium text-xs transition-colors cursor-pointer"
                  >
                    Decline
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default CookieConsent
