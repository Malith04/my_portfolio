import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Eye, Users, TrendingUp, Smartphone, Monitor, Cookie } from 'lucide-react'
import { analyticsService, type AnalyticsData } from '../services/analytics'

const formatSeconds = (totalSeconds: number) => {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

const VisitorAnalytics = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData>(() => analyticsService.getAnalytics())
  const [isVisible, setIsVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const [canShowWidget, setCanShowWidget] = useState(false)

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      if (params.get('owner') === 'malith') {
        localStorage.setItem('portfolio_owner_analytics', 'true')
      } else if (params.get('owner') === 'off') {
        localStorage.removeItem('portfolio_owner_analytics')
      }

      const isLocal =
        import.meta.env.DEV ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1'
      const isOwnerBrowser = localStorage.getItem('portfolio_owner_analytics') === 'true'

      setCanShowWidget(isLocal || isOwnerBrowser)
    } catch {
      setCanShowWidget(import.meta.env.DEV)
    }
  }, [])

  const loadAnalytics = () => {
    try {
      const data = analyticsService.getAnalytics()
      setAnalytics(data)
      setIsLoading(false)
    } catch (error) {
      console.error('Failed to load analytics:', error)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadAnalytics()

    // Subscribe to real-time analytics events (page views, section scrolls, consent changes)
    const unsubscribe = analyticsService.subscribe(loadAnalytics)

    // Tick every 2 seconds while open so live session time updates in real time
    const interval = setInterval(() => {
      if (isVisible) loadAnalytics()
    }, 2000)

    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      unsubscribe()
      clearInterval(interval)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isVisible])

  if (!canShowWidget || !scrolledPastHero) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="fixed bottom-4 left-4 z-40"
    >
      {!isVisible ? (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 [.light_&]:border-sky-300/90 bg-black/75 [.light_&]:bg-gradient-to-r [.light_&]:from-white/90 [.light_&]:to-sky-100/90 backdrop-blur-xl shadow-xl [.light_&]:shadow-sky-500/15 hover:border-primary/50 text-slate-300 [.light_&]:text-slate-800 hover:text-white [.light_&]:hover:text-teal-700 transition-all cursor-pointer"
          onClick={() => {
            loadAnalytics()
            setIsVisible(true)
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <Eye className="text-primary" size={13} />
          <span className="text-[11px] font-display font-medium">Portfolio Analytics</span>
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="surface-card p-4 w-[calc(100vw-2rem)] sm:w-80 shadow-2xl border border-white/20 [.light_&]:border-sky-300/80 bg-black/95 [.light_&]:bg-white/95 backdrop-blur-2xl rounded-2xl"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-primary/20 [.light_&]:bg-teal-50 rounded-lg flex items-center justify-center">
                <Eye className="text-primary" size={15} />
              </div>
              <div>
                <h4 className="font-display font-semibold text-white [.light_&]:text-slate-900 text-xs">
                  Portfolio Analytics
                </h4>
                <p className="text-slate-400 [.light_&]:text-slate-600 text-[10px]">
                  {analytics.consentStatus === 'accepted'
                    ? 'Real-time visitor telemetry'
                    : 'Cookie consent required'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="text-slate-400 [.light_&]:text-slate-600 hover:text-white [.light_&]:hover:text-slate-900 text-xs px-2 py-1 rounded hover:bg-white/10 [.light_&]:hover:bg-slate-100 cursor-pointer"
            >
              ✕
            </button>
          </div>

          {analytics.consentStatus !== 'accepted' ? (
            <div className="rounded-xl bg-white/5 [.light_&]:bg-sky-50/80 border border-white/10 [.light_&]:border-sky-200 p-4 text-center space-y-3">
              <Cookie size={22} className="text-primary mx-auto" />
              <p className="text-xs text-slate-300 [.light_&]:text-slate-700 leading-relaxed">
                Analytics cookies are currently disabled. Accept cookies to view live session telemetry.
              </p>
              <button
                onClick={() => analyticsService.setConsent(true)}
                className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-[#00F5D4] to-[#38BDF8] [.light_&]:from-teal-600 [.light_&]:to-sky-600 text-black [.light_&]:text-white font-display font-semibold text-xs cursor-pointer"
              >
                Enable Real-Time Analytics
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 [.light_&]:bg-sky-50/80 [.light_&]:border [.light_&]:border-sky-200/70 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Users size={12} className="text-blue-400 [.light_&]:text-blue-600" />
                    <span className="text-xs text-slate-400 [.light_&]:text-slate-600">Total Views</span>
                  </div>
                  <div className="text-lg font-bold text-white [.light_&]:text-slate-900">
                    {isLoading ? (
                      <div className="h-6 bg-slate-700 rounded animate-pulse" />
                    ) : (
                      analytics.totalViews.toLocaleString()
                    )}
                  </div>
                </div>

                <div className="bg-white/5 [.light_&]:bg-sky-50/80 [.light_&]:border [.light_&]:border-sky-200/70 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp size={12} className="text-green-400 [.light_&]:text-emerald-600" />
                    <span className="text-xs text-slate-400 [.light_&]:text-slate-600">Unique</span>
                  </div>
                  <div className="text-lg font-bold text-white [.light_&]:text-slate-900">
                    {isLoading ? (
                      <div className="h-6 bg-slate-700 rounded animate-pulse" />
                    ) : (
                      analytics.uniqueVisitors.toLocaleString()
                    )}
                  </div>
                </div>
              </div>

              {/* Today's Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 [.light_&]:bg-teal-50/80 [.light_&]:border [.light_&]:border-teal-200/70 rounded-lg p-3">
                  <div className="text-sm font-bold text-primary [.light_&]:text-teal-700">
                    {analytics.todayViews}
                  </div>
                  <div className="text-xs text-slate-400 [.light_&]:text-slate-600">Today</div>
                </div>
                <div className="bg-white/5 [.light_&]:bg-amber-50/80 [.light_&]:border [.light_&]:border-amber-200/70 rounded-lg p-3">
                  <div className="text-sm font-bold text-orange-400 [.light_&]:text-amber-700">
                    {analytics.recentVisitors}
                  </div>
                  <div className="text-xs text-slate-400 [.light_&]:text-slate-600">Active (1h)</div>
                </div>
              </div>

              {/* Popular Sections */}
              {analytics.popularSections.length > 0 && (
                <div>
                  <h5 className="text-xs font-semibold text-slate-300 [.light_&]:text-slate-800 mb-2">
                    Popular Sections
                  </h5>
                  <div className="space-y-1">
                    {analytics.popularSections.slice(0, 3).map((section, index) => (
                      <div key={section.name} className="flex items-center justify-between">
                        <span className="text-xs text-slate-400 [.light_&]:text-slate-600">{section.name}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1 bg-slate-700 [.light_&]:bg-slate-200 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${section.percentage}%` }}
                              transition={{ delay: index * 0.1, duration: 0.6 }}
                              className="h-full bg-gradient-to-r from-primary to-accent [.light_&]:from-teal-600 [.light_&]:to-sky-600 rounded-full"
                            />
                          </div>
                          <span className="text-xs text-primary [.light_&]:text-teal-700 font-medium">
                            {section.views}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Top Countries */}
              {analytics.topCountries.length > 0 && (
                <div>
                  <h5 className="text-xs font-semibold text-slate-300 [.light_&]:text-slate-800 mb-2">
                    Top Locations
                  </h5>
                  <div className="space-y-1">
                    {analytics.topCountries.slice(0, 3).map((country) => (
                      <div key={country.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{country.flag}</span>
                          <span className="text-xs text-slate-400 [.light_&]:text-slate-600">{country.name}</span>
                        </div>
                        <span className="text-xs text-primary [.light_&]:text-teal-700 font-medium">
                          {country.percentage}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Device Breakdown */}
              {analytics.deviceBreakdown.length > 0 && (
                <div>
                  <h5 className="text-xs font-semibold text-slate-300 [.light_&]:text-slate-800 mb-2">
                    Devices
                  </h5>
                  <div className="flex gap-3">
                    {analytics.deviceBreakdown.map((device) => (
                      <div key={device.type} className="flex items-center gap-1 text-xs text-slate-400 [.light_&]:text-slate-700">
                        {device.type === 'Mobile' ? <Smartphone size={11} /> : <Monitor size={11} />}
                        <span>{device.type} {device.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Session Info */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 [.light_&]:border-sky-200">
                <div className="text-center">
                  <div className="text-sm font-bold text-cyan-400 [.light_&]:text-sky-700">
                    {formatSeconds(analytics.liveSessionSeconds)}
                  </div>
                  <div className="text-xs text-slate-400 [.light_&]:text-slate-600">Live Session</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-red-400 [.light_&]:text-rose-600">
                    {analytics.bounceRate}%
                  </div>
                  <div className="text-xs text-slate-400 [.light_&]:text-slate-600">Bounce Rate</div>
                </div>
              </div>

              {/* Live Indicator */}
              <div className="flex items-center justify-center gap-2 pt-2 border-t border-white/10 [.light_&]:border-sky-200">
                <div className="w-2 h-2 bg-green-400 [.light_&]:bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-slate-400 [.light_&]:text-slate-600">Real-Time Analytics</span>
              </div>

              {/* Debug Info (only in development) */}
              {import.meta.env.DEV && (
                <div className="pt-2 border-t border-white/10 [.light_&]:border-sky-200 flex justify-between">
                  <button
                    onClick={() => {
                      analyticsService.clearAnalytics(true)
                      loadAnalytics()
                    }}
                    className="text-xs text-red-400 [.light_&]:text-rose-600 hover:text-red-300 cursor-pointer"
                  >
                    Reset Analytics &amp; Cookie (Dev)
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  )
}

export default VisitorAnalytics
