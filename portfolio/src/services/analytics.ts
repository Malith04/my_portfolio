interface VisitorData {
  sessionId: string
  timestamp: number
  page: string
  userAgent: string
  referrer: string
  screenResolution: string
  language: string
  timezone: string
  country?: string
  city?: string
}

interface PageView {
  page: string
  timestamp: number
  sessionId: string
  timeSpent?: number
}

interface AnalyticsData {
  totalViews: number
  uniqueVisitors: number
  avgSessionTime: string
  bounceRate: number
  topCountries: Array<{ name: string; percentage: number; flag: string }>
  deviceBreakdown: Array<{ type: string; percentage: number }>
  popularSections: Array<{ name: string; views: number; percentage: number }>
  recentVisitors: number
  todayViews: number
  liveSessionSeconds: number
  consentStatus: 'pending' | 'accepted' | 'declined'
}

type AnalyticsListener = () => void

class AnalyticsService {
  private readonly STORAGE_KEY = 'portfolio_analytics'
  private readonly SESSION_KEY = 'portfolio_session'
  private readonly CONSENT_KEY = 'portfolio_cookie_consent'
  private readonly GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined
  private readonly CLARITY_ID = import.meta.env.VITE_CLARITY_PROJECT_ID as string | undefined
  private readonly SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined
  private readonly SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

  private sessionId: string
  private startTime: number
  private sessionStartTime: number
  private currentPage: string = ''
  private initialized: boolean = false
  private externalScriptsLoaded: boolean = false
  private globalStatsCache: Partial<AnalyticsData> | null = null
  private lastGlobalFetch: number = 0
  private trackedSectionsInSession = new Set<string>()
  private listeners = new Set<AnalyticsListener>()
  private cachedLocation: { country: string; city: string } | null = null

  constructor() {
    this.sessionId = this.getOrCreateSession()
    this.startTime = Date.now()
    this.sessionStartTime = Date.now()

    if (this.getConsentStatus() === 'accepted') {
      this.initializeTracking()
    }
  }

  subscribe(listener: AnalyticsListener): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private notify() {
    this.listeners.forEach((listener) => {
      try {
        listener()
      } catch {
        // Ignore subscriber errors
      }
    })
  }

  getConsentStatus(): 'pending' | 'accepted' | 'declined' {
    try {
      const cookieMatch = document.cookie
        .split('; ')
        .find((row) => row.startsWith(`${this.CONSENT_KEY}=`))
      if (cookieMatch) {
        const val = cookieMatch.split('=')[1]
        if (val === 'accepted' || val === 'declined') return val
      }
      const saved = localStorage.getItem(this.CONSENT_KEY)
      if (saved === 'accepted' || saved === 'declined') return saved
    } catch {
      // Ignore storage access errors
    }
    return 'pending'
  }

  setConsent(accepted: boolean) {
    const value = accepted ? 'accepted' : 'declined'
    try {
      // Persist for 180 days in cookie + localStorage
      document.cookie = `${this.CONSENT_KEY}=${value}; max-age=${180 * 24 * 60 * 60}; path=/; SameSite=Lax`
      localStorage.setItem(this.CONSENT_KEY, value)
    } catch {
      // Ignore storage access errors
    }

    if (accepted) {
      this.initializeTracking()
    } else {
      this.clearAnalytics(false)
    }
    this.notify()
  }

  private getOrCreateSession(): string {
    try {
      let sessionId = sessionStorage.getItem(this.SESSION_KEY)
      if (!sessionId) {
        sessionId = this.generateSessionId()
        sessionStorage.setItem(this.SESSION_KEY, sessionId)
      }
      return sessionId
    } catch {
      return this.generateSessionId()
    }
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
  }

  private initializeTracking() {
    if (this.initialized) return
    this.initialized = true

    // Load third-party analytics (GA4 & Microsoft Clarity) only after cookie consent
    this.loadExternalTrackers()

    // Fetch global aggregated stats from Supabase if configured
    this.fetchGlobalStats()

    // Track initial page load immediately
    this.trackPageView(window.location.hash || window.location.pathname || '/')

    // Track page visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        this.trackTimeSpent()
      }
    })

    // Track before page unload
    window.addEventListener('beforeunload', () => {
      this.trackTimeSpent()
    })

    // Track hash changes for SPA navigation
    window.addEventListener('hashchange', () => {
      this.trackPageView(window.location.hash || '/')
    })

    // Real-time section scroll tracking
    this.observeSections()
  }

  private observeSections() {
    if (typeof IntersectionObserver === 'undefined') return
    const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'blog', 'contact']

    const attach = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.target.id) {
              const sectionKey = `#${entry.target.id}`
              if (!this.trackedSectionsInSession.has(sectionKey)) {
                this.trackedSectionsInSession.add(sectionKey)
                this.trackPageView(sectionKey)
              }
            }
          })
        },
        { threshold: 0.35 }
      )

      sectionIds.forEach((id) => {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
      })
    }

    if (document.readyState === 'complete') {
      setTimeout(attach, 300)
    } else {
      window.addEventListener('load', () => setTimeout(attach, 300), { once: true })
    }
  }

  private async getLocationData(): Promise<{ country: string; city: string }> {
    if (this.cachedLocation) return this.cachedLocation
    try {
      const response = await fetch('https://ipapi.co/json/')
      if (!response.ok) throw new Error('Geo fetch failed')
      const data = await response.json()
      this.cachedLocation = {
        country: data.country_name || 'Unknown',
        city: data.city || 'Unknown'
      }
      return this.cachedLocation
    } catch {
      return { country: 'Unknown', city: 'Unknown' }
    }
  }

  async trackPageView(page: string) {
    if (this.getConsentStatus() !== 'accepted') return

    // Record time spent on previous view before switching
    if (this.currentPage && this.currentPage !== page) {
      this.trackTimeSpent()
    }

    this.currentPage = page
    this.startTime = Date.now()

    const locationData = await this.getLocationData()

    const visitorData: VisitorData = {
      sessionId: this.sessionId,
      timestamp: Date.now(),
      page,
      userAgent: navigator.userAgent,
      referrer: document.referrer,
      screenResolution: `${screen.width}x${screen.height}`,
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      country: locationData.country,
      city: locationData.city
    }

    this.storeVisitorData(visitorData)
    this.storePageView({
      page,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      timeSpent: 0
    })

    this.notify()
    this.sendToBackend(visitorData)
  }

  private trackTimeSpent() {
    if (!this.currentPage || this.getConsentStatus() !== 'accepted') return

    const timeSpent = Math.min(Date.now() - this.startTime, 30 * 60 * 1000)
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      const analytics = stored ? JSON.parse(stored) : { visitors: [], pageViews: [] }
      const views: PageView[] = analytics.pageViews || []
      if (views.length > 0) {
        views[views.length - 1].timeSpent = timeSpent
      } else {
        views.push({
          page: this.currentPage,
          timestamp: this.startTime,
          sessionId: this.sessionId,
          timeSpent
        })
      }
      analytics.pageViews = views
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(analytics))
      this.notify()
    } catch {
      // Ignore storage errors
    }
  }

  private storeVisitorData(data: VisitorData) {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      const analytics = stored ? JSON.parse(stored) : { visitors: [], pageViews: [] }

      const existingVisitor = analytics.visitors.find(
        (v: VisitorData) => v.sessionId === data.sessionId
      )
      if (!existingVisitor) {
        analytics.visitors.push(data)
      }

      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(analytics))
    } catch {
      // Ignore storage errors
    }
  }

  private storePageView(data: PageView) {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      const analytics = stored ? JSON.parse(stored) : { visitors: [], pageViews: [] }

      analytics.pageViews.push(data)
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(analytics))
    } catch {
      // Ignore storage errors
    }
  }

  private loadExternalTrackers() {
    if (this.externalScriptsLoaded) return
    this.externalScriptsLoaded = true

    // 1. Google Analytics 4 (GA4)
    if (this.GA_ID && /^G-[A-Z0-9]+$/i.test(this.GA_ID)) {
      const gaScript = document.createElement('script')
      gaScript.async = true
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(this.GA_ID)}`
      document.head.appendChild(gaScript)

      ;(window as any).dataLayer = (window as any).dataLayer || []
      const gtag = (...args: unknown[]) => {
        ;(window as any).dataLayer.push(args)
      }
      ;(window as any).gtag = gtag
      gtag('js', new Date())
      gtag('config', this.GA_ID, { anonymize_ip: true })
    }

    // 2. Microsoft Clarity (Heatmaps & Session Recordings)
    if (this.CLARITY_ID && /^[a-z0-9]+$/i.test(this.CLARITY_ID)) {
      const clarityFn: any =
        (window as any).clarity ||
        function (...args: unknown[]) {
          ;(clarityFn.q = clarityFn.q || []).push(args)
        }
      ;(window as any).clarity = clarityFn
      const clarityScript = document.createElement('script')
      clarityScript.async = true
      clarityScript.src = `https://www.clarity.ms/tag/${encodeURIComponent(this.CLARITY_ID)}`
      document.head.appendChild(clarityScript)
    }
  }

  private getSupabaseHeaders(extra?: Record<string, string>): Record<string, string> {
    const key = this.SUPABASE_ANON_KEY || ''
    const headers: Record<string, string> = {
      apikey: key,
      ...extra
    }
    // Legacy JWT anon keys (eyJ...) require Bearer auth; new sb_publishable_ keys use apikey only
    if (key.startsWith('eyJ')) {
      headers.Authorization = `Bearer ${key}`
    }
    return headers
  }

  private async sendToBackend(data: VisitorData) {
    if (!this.SUPABASE_URL || !this.SUPABASE_ANON_KEY) return
    try {
      const baseUrl = this.SUPABASE_URL.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '')
      await fetch(`${baseUrl}/rest/v1/portfolio_analytics`, {
        method: 'POST',
        headers: this.getSupabaseHeaders({
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        }),
        body: JSON.stringify({
          session_id: data.sessionId,
          page: data.page,
          country: data.country || 'Unknown',
          city: data.city || 'Unknown',
          device_type: this.getDeviceTypeFromUserAgent(data.userAgent),
          referrer: data.referrer || ''
        })
      })
      this.fetchGlobalStats(true)
    } catch {
      // Silently ignore network errors
    }
  }

  private async fetchGlobalStats(force = false) {
    if (!this.SUPABASE_URL || !this.SUPABASE_ANON_KEY) return
    if (!force && Date.now() - this.lastGlobalFetch < 15000) return
    this.lastGlobalFetch = Date.now()

    try {
      const baseUrl = this.SUPABASE_URL.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '')
      const res = await fetch(
        `${baseUrl}/rest/v1/portfolio_analytics?select=session_id,page,country,device_type,created_at&order=created_at.desc&limit=1000`,
        {
          headers: this.getSupabaseHeaders()
        }
      )
      if (!res.ok) return
      const rows: Array<{
        session_id: string
        page: string
        country: string | null
        device_type: string | null
        created_at: string
      }> = await res.json()

      if (!Array.isArray(rows) || rows.length === 0) return

      const sessionFirstSeen = new Map<string, { country: string; device: string; ts: number; views: number }>()
      const sectionCount: Record<string, number> = {}
      const todayStr = new Date().toDateString()
      let todayViews = 0

      rows.forEach((row) => {
        const ts = new Date(row.created_at).getTime()
        if (new Date(ts).toDateString() === todayStr) todayViews += 1
        const sec = this.getSection(row.page || '/')
        sectionCount[sec] = (sectionCount[sec] || 0) + 1

        const existing = sessionFirstSeen.get(row.session_id)
        if (!existing) {
          sessionFirstSeen.set(row.session_id, {
            country: row.country || 'Unknown',
            device: row.device_type || 'Desktop',
            ts,
            views: 1
          })
        } else {
          existing.views += 1
        }
      })

      const uniqueVisitors = sessionFirstSeen.size
      const oneHourAgo = Date.now() - 60 * 60 * 1000
      let recentVisitors = 0
      let singleViewSessions = 0
      const countryCount: Record<string, number> = {}
      const deviceCount: Record<string, number> = {}

      sessionFirstSeen.forEach((s) => {
        if (s.ts > oneHourAgo) recentVisitors += 1
        if (s.views <= 1) singleViewSessions += 1
        countryCount[s.country] = (countryCount[s.country] || 0) + 1
        deviceCount[s.device] = (deviceCount[s.device] || 0) + 1
      })

      this.globalStatsCache = {
        totalViews: rows.length,
        uniqueVisitors,
        todayViews,
        recentVisitors,
        bounceRate: uniqueVisitors > 0 ? Math.round((singleViewSessions / uniqueVisitors) * 100) : 0,
        topCountries: Object.entries(countryCount)
          .map(([name, count]) => ({
            name,
            percentage: Math.round((count / uniqueVisitors) * 100),
            flag: this.getCountryFlag(name)
          }))
          .sort((a, b) => b.percentage - a.percentage)
          .slice(0, 5),
        deviceBreakdown: Object.entries(deviceCount).map(([type, count]) => ({
          type,
          percentage: Math.round((count / uniqueVisitors) * 100)
        })),
        popularSections: Object.entries(sectionCount)
          .map(([name, views]) => ({
            name,
            views,
            percentage: Math.round((views / rows.length) * 100)
          }))
          .sort((a, b) => b.views - a.views)
      }
      this.notify()
    } catch {
      // Keep local fallback if Supabase is unreachable
    }
  }

  getAnalytics(): AnalyticsData {
    const consentStatus = this.getConsentStatus()
    const liveSessionSeconds = Math.floor((Date.now() - this.sessionStartTime) / 1000)

    const stored = localStorage.getItem(this.STORAGE_KEY)
    if (!stored) {
      return {
        ...this.getDefaultAnalytics(),
        liveSessionSeconds,
        consentStatus
      }
    }

    const data = JSON.parse(stored)
    const visitors: VisitorData[] = data.visitors || []
    const pageViews: PageView[] = data.pageViews || []

    const totalViews = pageViews.length
    const uniqueVisitors = visitors.length
    const avgSessionTime = this.calculateAverageSessionTime(pageViews, liveSessionSeconds)
    const bounceRate = this.calculateBounceRate(visitors, pageViews)
    const topCountries = this.getTopCountries(visitors)
    const deviceBreakdown = this.getDeviceBreakdown(visitors)
    const popularSections = this.getPopularSections(pageViews)
    const todayViews = this.getTodayViews(pageViews)
    const recentVisitors = this.getRecentVisitors(visitors)

    return {
      totalViews,
      uniqueVisitors,
      avgSessionTime,
      bounceRate,
      topCountries,
      deviceBreakdown,
      popularSections,
      recentVisitors,
      todayViews,
      ...(this.globalStatsCache || {}),
      liveSessionSeconds,
      consentStatus
    }
  }

  private calculateAverageSessionTime(pageViews: PageView[], liveSeconds: number): string {
    if (pageViews.length === 0) return '0:00'

    const recordedTime = pageViews.reduce((sum, view) => sum + (view.timeSpent || 0), 0)
    const totalMs = recordedTime > 0 ? recordedTime : liveSeconds * 1000
    const avgTime = totalMs / Math.max(1, pageViews.length)

    const minutes = Math.floor(avgTime / 60000)
    const seconds = Math.floor((avgTime % 60000) / 1000)

    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  private calculateBounceRate(visitors: VisitorData[], pageViews: PageView[]): number {
    if (visitors.length === 0) return 0

    const sessionsWithOneView = visitors.filter((visitor) => {
      const sessionViews = pageViews.filter((view) => view.sessionId === visitor.sessionId)
      return sessionViews.length <= 1
    }).length

    return Math.round((sessionsWithOneView / visitors.length) * 100)
  }

  private getTopCountries(visitors: VisitorData[]): Array<{ name: string; percentage: number; flag: string }> {
    if (visitors.length === 0) return []
    const countryCount: Record<string, number> = {}

    visitors.forEach((visitor) => {
      const country = visitor.country || 'Unknown'
      countryCount[country] = (countryCount[country] || 0) + 1
    })

    const total = visitors.length
    return Object.entries(countryCount)
      .map(([name, count]) => ({
        name,
        percentage: Math.round((count / total) * 100),
        flag: this.getCountryFlag(name)
      }))
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 5)
  }

  private getCountryFlag(country: string): string {
    const flags: Record<string, string> = {
      'Sri Lanka': '🇱🇰',
      India: '🇮🇳',
      'United States': '🇺🇸',
      'United Kingdom': '🇬🇧',
      Canada: '🇨🇦',
      Australia: '🇦🇺',
      Germany: '🇩🇪',
      France: '🇫🇷',
      Japan: '🇯🇵',
      Singapore: '🇸🇬',
      Unknown: '🌍'
    }
    return flags[country] || '🌍'
  }

  private getDeviceBreakdown(visitors: VisitorData[]): Array<{ type: string; percentage: number }> {
    if (visitors.length === 0) return []
    const deviceCount: Record<string, number> = {}

    visitors.forEach((visitor) => {
      const deviceType = this.getDeviceTypeFromUserAgent(visitor.userAgent)
      deviceCount[deviceType] = (deviceCount[deviceType] || 0) + 1
    })

    const total = visitors.length
    return Object.entries(deviceCount).map(([type, count]) => ({
      type,
      percentage: Math.round((count / total) * 100)
    }))
  }

  private getDeviceTypeFromUserAgent(userAgent: string): string {
    const ua = userAgent.toLowerCase()
    if (/tablet|ipad/.test(ua)) return 'Tablet'
    if (/mobile|android|iphone/.test(ua)) return 'Mobile'
    return 'Desktop'
  }

  private getPopularSections(pageViews: PageView[]): Array<{ name: string; views: number; percentage: number }> {
    if (pageViews.length === 0) return []
    const sectionCount: Record<string, number> = {}

    pageViews.forEach((view) => {
      const section = this.getSection(view.page)
      sectionCount[section] = (sectionCount[section] || 0) + 1
    })

    const total = pageViews.length
    return Object.entries(sectionCount)
      .map(([name, views]) => ({
        name,
        views,
        percentage: Math.round((views / total) * 100)
      }))
      .sort((a, b) => b.views - a.views)
  }

  private getSection(page: string): string {
    if (page.includes('#projects') || page.includes('projects')) return 'Projects'
    if (page.includes('#about') || page.includes('about')) return 'About'
    if (page.includes('#skills') || page.includes('skills')) return 'Skills'
    if (page.includes('#contact') || page.includes('contact')) return 'Contact'
    if (page.includes('#blog') || page.includes('blog')) return 'Blog'
    if (page.includes('#experience') || page.includes('experience')) return 'Experience'
    return 'Home'
  }

  private getTodayViews(pageViews: PageView[]): number {
    const today = new Date().toDateString()
    return pageViews.filter((view) => new Date(view.timestamp).toDateString() === today).length
  }

  private getRecentVisitors(visitors: VisitorData[]): number {
    const oneHourAgo = Date.now() - 60 * 60 * 1000
    return visitors.filter((visitor) => visitor.timestamp > oneHourAgo).length
  }

  private getDefaultAnalytics(): AnalyticsData {
    return {
      totalViews: 0,
      uniqueVisitors: 0,
      avgSessionTime: '0:00',
      bounceRate: 0,
      topCountries: [],
      deviceBreakdown: [],
      popularSections: [],
      recentVisitors: 0,
      todayViews: 0,
      liveSessionSeconds: 0,
      consentStatus: this.getConsentStatus()
    }
  }

  clearAnalytics(resetConsent: boolean = false) {
    localStorage.removeItem(this.STORAGE_KEY)
    sessionStorage.removeItem(this.SESSION_KEY)
    this.trackedSectionsInSession.clear()
    if (resetConsent) {
      localStorage.removeItem(this.CONSENT_KEY)
      document.cookie = `${this.CONSENT_KEY}=; max-age=0; path=/; SameSite=Lax`
      this.initialized = false
    }
    this.notify()
  }
}

export const analyticsService = new AnalyticsService()
export type { AnalyticsData }
