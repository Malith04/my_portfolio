import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AnimatedSectionHeader from './AnimatedSectionHeader'
import SplitText from './SplitText'
import ActivityRibbon, { type ActivityPoint } from './ActivityRibbon'
import { Github, GitBranch, Star, Users, Calendar, TrendingUp, Code, Coffee, GitCommitHorizontal, Sparkles, ExternalLink } from 'lucide-react'

const GITHUB_USERNAME = 'Malith04'
const CACHE_KEY = `github_stats_v5_${GITHUB_USERNAME}`
const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutes

interface LanguageItem {
  name: string
  percentage: number
  color: string
}

interface DayActivity {
  day: string
  commits: number
}

interface LatestActivity {
  repoName: string
  repoUrl: string
  message: string
  pushedAt: string
  language: string | null
}

interface GitHubStatsData {
  totalRepos: number
  totalCommits: number
  totalStars: number
  totalForks: number
  contributionsThisYear: number
  longestStreak: number
  currentStreak: number
  activityData: DayActivity[]
  ribbonData?: ActivityPoint[]
  languages: LanguageItem[]
  latestActivity?: LatestActivity | null
  isLive: boolean
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  Python: '#3572A5',
  Java: '#b07219',
  HTML: '#e34f26',
  CSS: '#1572b6',
  PHP: '#4F5D95',
  'C#': '#178600',
  C: '#555555',
  'C++': '#f34b7d',
  Dart: '#00B4AB',
  Kotlin: '#A97BFF'
}

const DEFAULT_DATA: GitHubStatsData = {
  totalRepos: 15,
  totalCommits: 342,
  totalStars: 28,
  totalForks: 12,
  contributionsThisYear: 156,
  longestStreak: 23,
  currentStreak: 7,
  activityData: [
    { day: 'Mon', commits: 5 },
    { day: 'Tue', commits: 8 },
    { day: 'Wed', commits: 3 },
    { day: 'Thu', commits: 12 },
    { day: 'Fri', commits: 7 },
    { day: 'Sat', commits: 4 },
    { day: 'Sun', commits: 6 }
  ],
  languages: [
    { name: 'TypeScript', percentage: 38, color: '#3178c6' },
    { name: 'JavaScript', percentage: 30, color: '#f7df1e' },
    { name: 'CSS', percentage: 12, color: '#1572b6' },
    { name: 'Java', percentage: 10, color: '#b07219' },
    { name: 'Python', percentage: 6, color: '#3572A5' },
    { name: 'Others', percentage: 4, color: '#6b7280' }
  ],
  isLive: false
}

function computeStreaks(contributions: Array<{ date: string; count: number }>) {
  if (!contributions.length) return { currentStreak: 0, longestStreak: 0 }

  let longestStreak = 0
  let running = 0
  for (const day of contributions) {
    if (day.count > 0) {
      running += 1
      if (running > longestStreak) longestStreak = running
    } else {
      running = 0
    }
  }

  // Current streak: count backwards from today (or yesterday if today has 0 commits yet)
  let currentStreak = 0
  let i = contributions.length - 1
  if (i >= 0 && contributions[i].count === 0) {
    i -= 1
  }
  while (i >= 0 && contributions[i].count > 0) {
    currentStreak += 1
    i -= 1
  }

  return { currentStreak, longestStreak }
}

const GitHubStats = () => {
  const [data, setData] = useState<GitHubStatsData>(DEFAULT_DATA)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const loadGitHubStats = async () => {
      // Check sessionStorage cache first to avoid hitting GitHub's 60 req/hr unauthenticated limit
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY)
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as { ts: number; payload: GitHubStatsData }
          if (Date.now() - cached.ts < CACHE_TTL_MS) {
            if (!cancelled) {
              setData(cached.payload)
              setIsLoading(false)
            }
            return
          }
        }
      } catch {
        // Ignore storage access errors
      }

      try {
        const currentYear = new Date().getFullYear()
        const [userRes, reposRes, contribRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=${currentYear}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=10`).catch(() => null)
        ])

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub REST API request failed')
        }

        const userJson = await userRes.json()
        const reposJson: Array<{
          name?: string
          html_url?: string
          description?: string | null
          pushed_at?: string
          stargazers_count?: number
          forks_count?: number
          language?: string | null
          size?: number
          fork?: boolean
        }> = await reposRes.json()

        const totalRepos = typeof userJson.public_repos === 'number' ? userJson.public_repos : reposJson.length
        const totalStars = reposJson.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
        const totalForks = reposJson.reduce((sum, r) => sum + (r.forks_count || 0), 0)

        // Calculate language distribution across owned repositories
        const langCounts: Record<string, number> = {}
        for (const repo of reposJson) {
          if (repo.language) {
            const weight = Math.max(1, repo.size || 1)
            langCounts[repo.language] = (langCounts[repo.language] || 0) + weight
          }
        }
        const totalLangWeight = Object.values(langCounts).reduce((a, b) => a + b, 0)
        let languages: LanguageItem[] = DEFAULT_DATA.languages
        if (totalLangWeight > 0) {
          const sorted = Object.entries(langCounts).sort((a, b) => b[1] - a[1])
          const top5 = sorted.slice(0, 5)
          const top5Weight = top5.reduce((sum, [, w]) => sum + w, 0)
          const othersWeight = totalLangWeight - top5Weight

          languages = top5.map(([name, weight]) => ({
            name,
            percentage: Math.max(1, Math.round((weight / totalLangWeight) * 100)),
            color: LANGUAGE_COLORS[name] || '#38bdf8'
          }))

          if (othersWeight > 0) {
            languages.push({
              name: 'Others',
              percentage: Math.max(1, Math.round((othersWeight / totalLangWeight) * 100)),
              color: '#6b7280'
            })
          }
        }

        // Contributions & weekly activity
        let contributionsThisYear = DEFAULT_DATA.contributionsThisYear
        let totalCommits = DEFAULT_DATA.totalCommits
        let longestStreak = DEFAULT_DATA.longestStreak
        let currentStreak = DEFAULT_DATA.currentStreak
        let activityData = DEFAULT_DATA.activityData
        let ribbonData: ActivityPoint[] = DEFAULT_DATA.activityData.map((d) => ({
          label: d.day,
          value: d.commits
        }))

        if (contribRes.ok) {
          const contribJson: {
            total?: Record<string, number>
            contributions?: Array<{ date: string; count: number }>
          } = await contribRes.json()

          const yearTotal = contribJson.total?.[String(currentYear)]
          if (typeof yearTotal === 'number') {
            contributionsThisYear = yearTotal
            totalCommits = yearTotal
          }

          if (Array.isArray(contribJson.contributions) && contribJson.contributions.length > 0) {
            // Exclude future dates in the calendar year so streaks and last 7 days end today
            const now = new Date()
            const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
            const upToToday = contribJson.contributions.filter((d) => d.date <= todayStr)

            if (upToToday.length > 0) {
              const streaks = computeStreaks(upToToday)
              longestStreak = streaks.longestStreak
              currentStreak = streaks.currentStreak

              // Last 7 days ending today mapped to Sun-Sat labels
              const last7 = upToToday.slice(-7)
              const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
              activityData = last7.map((d) => {
                const dt = new Date(`${d.date}T00:00:00`)
                return {
                  day: dayNames[dt.getDay()],
                  commits: d.count
                }
              })

              // Aggregate the current year's contributions by month for the ActivityRibbon scrubber
              const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
              const currentMonthIdx = now.getMonth()
              const monthTotals = new Array(currentMonthIdx + 1).fill(0)
              for (const d of upToToday) {
                const year = Number(d.date.slice(0, 4))
                const month = Number(d.date.slice(5, 7)) - 1
                if (year === currentYear && month >= 0 && month <= currentMonthIdx) {
                  monthTotals[month] += d.count
                }
              }
              ribbonData = monthTotals.map((total, idx) => ({
                label: monthNames[idx],
                value: total
              }))
            }
          }
        }

        // Determine latest live activity from PushEvent or most recently pushed repo
        let latestActivity: LatestActivity | null = null
        try {
          if (eventsRes && eventsRes.ok) {
            const eventsJson: Array<{
              type?: string
              created_at?: string
              repo?: { name?: string }
              payload?: { commits?: Array<{ message?: string }> }
            }> = await eventsRes.json()
            const pushEvent = eventsJson.find((ev) => ev.type === 'PushEvent' && ev.payload?.commits?.length)
            if (pushEvent && pushEvent.repo?.name) {
              latestActivity = {
                repoName: pushEvent.repo.name.replace(`${GITHUB_USERNAME}/`, ''),
                repoUrl: `https://github.com/${pushEvent.repo.name}`,
                message: pushEvent.payload!.commits![0]?.message?.split('\n')[0] || 'Pushed latest updates',
                pushedAt: pushEvent.created_at || new Date().toISOString(),
                language: null
              }
            }
          }
        } catch {
          // Ignore optional events parse errors
        }

        if (!latestActivity && reposJson.length > 0) {
          const latestRepo = [...reposJson].sort((a, b) =>
            (b.pushed_at || '').localeCompare(a.pushed_at || '')
          )[0]
          if (latestRepo?.name) {
            latestActivity = {
              repoName: latestRepo.name,
              repoUrl: latestRepo.html_url || `https://github.com/${GITHUB_USERNAME}/${latestRepo.name}`,
              message: latestRepo.description || 'Active repository development & updates',
              pushedAt: latestRepo.pushed_at || new Date().toISOString(),
              language: latestRepo.language || null
            }
          }
        }

        const nextPayload: GitHubStatsData = {
          totalRepos,
          totalCommits,
          totalStars,
          totalForks,
          contributionsThisYear,
          longestStreak,
          currentStreak,
          activityData,
          ribbonData,
          languages,
          latestActivity,
          isLive: true
        }

        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), payload: nextPayload }))
        } catch {
          // Ignore storage quota errors
        }

        if (!cancelled) {
          setData(nextPayload)
        }
      } catch {
        // Keep graceful fallback values if offline or rate-limited
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    loadGitHubStats()
    return () => {
      cancelled = true
    }
  }, [])

  const statCards = [
    {
      icon: <Github size={26} className="text-cyan-400" />,
      label: 'Public Repos',
      value: data.totalRepos,
      bgColor: 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-400'
    },
    {
      icon: <GitBranch size={26} className="text-emerald-400" />,
      label: 'Yearly Contributions',
      value: data.totalCommits,
      bgColor: 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
    },
    {
      icon: <Star size={26} className="text-amber-400" />,
      label: 'Stars Earned',
      value: data.totalStars,
      bgColor: 'bg-amber-500/15 border border-amber-500/30 text-amber-400'
    },
    {
      icon: <Users size={26} className="text-purple-400" />,
      label: 'Forks',
      value: data.totalForks,
      bgColor: 'bg-purple-500/15 border border-purple-500/30 text-purple-400'
    }
  ]

  return (
    <section id="github" className="py-20 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        <AnimatedSectionHeader className="text-center mb-14 relative z-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <p className="section-kicker font-display font-semibold tracking-[0.22em] text-[#00f5d4]">
              Development Activity
            </p>
            {data.isLive && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[10px] font-mono font-semibold text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE @{GITHUB_USERNAME}
              </span>
            )}
          </div>
          <h2 className="section-title text-white text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-tight">
            <SplitText tag="span" text="GitHub" className="mr-[0.28em]" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
            <SplitText tag="span" text="Statistics" charClassName="text-gradient" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
          </h2>
          <p className="text-slate-300 mt-4 max-w-2xl mx-auto font-display text-sm sm:text-base leading-relaxed">
            Real-time insights into my coding journey and contribution patterns
          </p>
        </AnimatedSectionHeader>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Unified Contribution Activity & Key GitHub Stats */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="surface-card p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Calendar className="text-green-400" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-white">Yearly Contributions</h3>
                  <p className="text-slate-400 text-sm">Hover or drag across the curve to inspect each month</p>
                </div>
              </div>

              <ActivityRibbon
                label={`Monthly activity (${new Date().getFullYear()})`}
                unit="contributions"
                data={
                  data.ribbonData && data.ribbonData.length > 0
                    ? data.ribbonData
                    : data.activityData.map((d) => ({ label: d.day, value: d.commits }))
                }
                width="100%"
                height={145}
                className="activity-ribbon--embedded"
              />
            </div>

            {/* Unified Stats Strip inside ActivityRibbon Panel */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/10">
              {statCards.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-white/[0.03] [.light_&]:bg-sky-50/70 border border-white/[0.07] [.light_&]:border-sky-200/70 p-2.5 sm:p-3 text-center"
                >
                  <div className="text-lg sm:text-xl font-display font-bold text-white leading-tight">
                    {isLoading ? (
                      <div className="h-5 w-10 mx-auto bg-slate-700/60 rounded animate-pulse" />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">{stat.label}</div>
                </div>
              ))}
              <div className="rounded-xl bg-white/[0.03] [.light_&]:bg-sky-50/70 border border-white/[0.07] [.light_&]:border-sky-200/70 p-2.5 sm:p-3 text-center">
                <div className="text-lg sm:text-xl font-display font-bold text-orange-400 leading-tight">
                  {data.longestStreak}
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">Longest Streak</div>
              </div>
              <div className="rounded-xl bg-white/[0.03] [.light_&]:bg-sky-50/70 border border-white/[0.07] [.light_&]:border-sky-200/70 p-2.5 sm:p-3 text-center">
                <div className="text-lg sm:text-xl font-display font-bold text-blue-400 leading-tight">
                  {data.currentStreak}
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">Current Streak</div>
              </div>
            </div>
          </motion.div>

          {/* Language Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="surface-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Code className="text-purple-400" size={20} />
              </div>
              <div>
                <h3 className="text-xl font-display font-semibold text-white">Languages Used</h3>
                <p className="text-slate-400 text-sm">Across public repositories</p>
              </div>
            </div>

            <div className="space-y-4">
              {data.languages.map((lang, index) => (
                <div key={lang.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-slate-300 text-sm">{lang.name}</span>
                    </div>
                    <span className="text-slate-400 text-sm">{lang.percentage}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 [.light_&]:bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.6 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 text-center">
              <div className="flex items-center justify-center gap-2 text-slate-400">
                <Coffee size={16} />
                <span className="text-sm">Powered by passion for coding</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Live Latest Commit & Currently Building Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 surface-card rounded-2xl p-5 sm:p-6 border border-[#00F5D4]/25 [.light_&]:border-sky-300/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#00F5D4]/15 [.light_&]:bg-teal-100 border border-[#00F5D4]/30 [.light_&]:border-teal-300 flex items-center justify-center text-[#00F5D4] [.light_&]:text-teal-700 shrink-0">
              <GitCommitHorizontal size={20} />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#00FF87] [.light_&]:text-emerald-700 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#00FF87] animate-pulse" />
                  Latest GitHub Activity
                </span>
                {data.latestActivity?.language && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 [.light_&]:bg-sky-100 text-slate-300 [.light_&]:text-sky-800">
                    {data.latestActivity.language}
                  </span>
                )}
              </div>
              {data.latestActivity ? (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                  <a
                    href={data.latestActivity.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-display font-semibold text-white [.light_&]:text-slate-900 hover:text-[#00F5D4] [.light_&]:hover:text-teal-700 transition-colors"
                  >
                    <span>{data.latestActivity.repoName}</span>
                    <ExternalLink size={12} />
                  </a>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-300 [.light_&]:text-slate-600 truncate max-w-xl">
                    {data.latestActivity.message}
                  </span>
                </div>
              ) : (
                <p className="text-sm text-slate-300 [.light_&]:text-slate-600">
                  Syncing latest public repository activity...
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] [.light_&]:bg-sky-50 border border-white/10 [.light_&]:border-sky-200 text-xs font-display text-slate-300 [.light_&]:text-slate-700 shrink-0">
            <Sparkles size={14} className="text-[#38BDF8] [.light_&]:text-sky-600 shrink-0" />
            <span>
              <strong className="text-white [.light_&]:text-slate-900">Currently Building:</strong>{' '}
              Next.js 15 + NestJS &amp; AI/IoT Systems
            </span>
          </div>
        </motion.div>

        {/* GitHub Profile Link */}
        <div className="text-center mt-12 relative z-20">
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 [.light_&]:from-teal-700 [.light_&]:via-sky-700 [.light_&]:to-indigo-700 hover:from-slate-800 hover:to-slate-700 [.light_&]:hover:from-teal-600 [.light_&]:hover:to-indigo-600 rounded-full font-display font-semibold text-white text-white-keep border border-slate-600/80 [.light_&]:border-teal-500/40 hover:border-primary/60 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl hover:shadow-[0_0_30px_rgba(0,245,212,0.25)]"
          >
            <Github size={20} className="text-primary [.light_&]:text-cyan-200" />
            <span>View Full GitHub Profile</span>
            <TrendingUp size={16} className="text-[#00FF87] [.light_&]:text-emerald-300" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default GitHubStats
