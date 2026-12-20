import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sun,
  Moon,
  X,
  Send,
  Plus,
  History,
  Trash2,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  Mic,
  Pause,
  Play,
  ChevronRight
} from 'lucide-react'
import { getIntelligentReply } from '../utils/malithAssistant'

interface ActionButtonProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

interface ChatMessage {
  text: string
  isBot: boolean
  timestamp: string
}

interface ChatSession {
  id: string
  title: string
  updatedAt: number
  messages: ChatMessage[]
  lastIntent: string | null
  suggestions: string[]
}

const STORAGE_KEY = 'malith_ai_chat_sessions_v1'

const DEFAULT_SUGGESTIONS = [
  'Innovior Internship',
  'Top Projects',
  'Tech Stack',
  'Hire / Contact'
]

const createWelcomeMessage = (): ChatMessage => ({
  text: "Hi there! 👋 I'm Malith's AI assistant. Ask me anything in your own words — about his Innovior internship, Next.js & Nest.JS stack, ImpactEcho, SoundWave, NIBM studies, or how to connect!",
  isBot: true,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
})

const createNewSession = (): ChatSession => ({
  id: `chat_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
  title: 'New Conversation',
  updatedAt: Date.now(),
  messages: [createWelcomeMessage()],
  lastIntent: null,
  suggestions: DEFAULT_SUGGESTIONS
})

/** Custom futuristic Neural Core / Cyber AI SVG Icon */
const CyberAIIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    {/* Outer orbital ring */}
    <circle
      cx="16"
      cy="16"
      r="13"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeDasharray="5 3"
      strokeOpacity="0.65"
    />
    {/* Sleek AI visor / core hexagon */}
    <path
      d="M16 5.5L24.5 10.5V21.5L16 26.5L7.5 21.5V10.5L16 5.5Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Glowing cyber eyes / neural nodes */}
    <circle cx="12.5" cy="15.5" r="1.7" fill="currentColor" />
    <circle cx="19.5" cy="15.5" r="1.7" fill="currentColor" />
    {/* Neural bridge wave */}
    <path
      d="M12.5 20C13.7 21.1 18.3 21.1 19.5 20"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    {/* Top antenna spark */}
    <circle cx="16" cy="3" r="1.4" fill="currentColor" />
  </svg>
)

const ActionButton = ({ theme, onToggleTheme }: ActionButtonProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [copiedMsgIndex, setCopiedMsgIndex] = useState<number | null>(null)
  const [voiceState, setVoiceState] = useState<'idle' | 'listening' | 'paused'>('idle')
  const [input, setInput] = useState('')

  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as ChatSession[]
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // Ignore storage errors
    }
    return [createNewSession()]
  })

  const [activeSessionId, setActiveSessionId] = useState<string>(() => sessions[0]?.id || '')
  const usedIndicesRef = useRef<Record<string, number[]>>({})
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)
  const voiceBaseInputRef = useRef('')
  const voiceCommittedRef = useRef('')
  const voiceSessionLatestRef = useRef('')
  const voiceIntentRef = useRef<'idle' | 'listening' | 'paused'>('idle')

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) || sessions[0] || createNewSession()

  const speechSupported =
    typeof window !== 'undefined' &&
    Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions.slice(0, 15)))
    } catch {
      // Ignore quota errors
    }
  }, [sessions])

  useEffect(() => {
    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 350)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isChatOpen && !isHistoryOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [activeSession.messages, isTyping, isChatOpen, isHistoryOpen])

  const startNewChat = () => {
    const fresh = createNewSession()
    setSessions((prev) => [fresh, ...prev])
    setActiveSessionId(fresh.id)
    setIsHistoryOpen(false)
    setInput('')
  }

  const selectSession = (id: string) => {
    setActiveSessionId(id)
    setIsHistoryOpen(false)
  }

  const deleteSession = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.id !== id)
      if (remaining.length === 0) {
        const fresh = createNewSession()
        setActiveSessionId(fresh.id)
        return [fresh]
      }
      if (id === activeSessionId) {
        setActiveSessionId(remaining[0].id)
      }
      return remaining
    })
  }

  const copyMessage = (text: string, idx: number) => {
    navigator.clipboard.writeText(text)
    setCopiedMsgIndex(idx)
    setTimeout(() => {
      setCopiedMsgIndex((prev) => (prev === idx ? null : prev))
    }, 1800)
  }

  const startRecognitionSession = () => {
    if (!speechSupported) return
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    const recognition = new SpeechRec()
    recognition.lang = 'en-US'
    recognition.continuous = true
    recognition.interimResults = true

    recognition.onresult = (event: any) => {
      if (voiceIntentRef.current !== 'listening') return

      let finalText = ''
      let interimText = ''
      let lastFinalPhrase = ''

      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i]
        const phrase = (res?.[0]?.transcript || '').trim()
        if (!phrase) continue
        if (res.isFinal) {
          // Guard against mobile browsers emitting identical consecutive final segments
          if (phrase.toLowerCase() !== lastFinalPhrase.toLowerCase()) {
            finalText = finalText ? `${finalText} ${phrase}` : phrase
            lastFinalPhrase = phrase
          }
        } else {
          interimText = interimText ? `${interimText} ${phrase}` : phrase
        }
      }

      const sessionCombined = [finalText, interimText].filter(Boolean).join(' ').trim()
      voiceSessionLatestRef.current = sessionCombined

      const fullInput = [
        voiceBaseInputRef.current.trim(),
        voiceCommittedRef.current.trim(),
        sessionCombined
      ]
        .filter(Boolean)
        .join(' ')

      setInput(fullInput)
    }

    recognition.onerror = () => {
      if (voiceIntentRef.current === 'listening') {
        voiceIntentRef.current = 'idle'
        setVoiceState('idle')
      }
    }

    recognition.onend = () => {
      if (voiceIntentRef.current === 'listening') {
        // Browser auto-ended after silence; keep captured text and finish cleanly
        voiceCommittedRef.current = [voiceCommittedRef.current, voiceSessionLatestRef.current]
          .filter(Boolean)
          .join(' ')
          .trim()
        voiceSessionLatestRef.current = ''
        voiceIntentRef.current = 'idle'
        setVoiceState('idle')
      }
    }

    recognitionRef.current = recognition
    voiceSessionLatestRef.current = ''
    voiceIntentRef.current = 'listening'
    setVoiceState('listening')
    recognition.start()
  }

  const handleMicClick = () => {
    if (!speechSupported) return
    if (voiceState === 'idle') {
      voiceBaseInputRef.current = input
      voiceCommittedRef.current = ''
      voiceSessionLatestRef.current = ''
      startRecognitionSession()
    } else {
      finishVoiceInput()
    }
  }

  const pauseOrResumeVoice = () => {
    if (voiceState === 'listening') {
      voiceIntentRef.current = 'paused'
      voiceCommittedRef.current = [voiceCommittedRef.current, voiceSessionLatestRef.current]
        .filter(Boolean)
        .join(' ')
        .trim()
      voiceSessionLatestRef.current = ''
      recognitionRef.current?.stop()
      setVoiceState('paused')
    } else if (voiceState === 'paused') {
      startRecognitionSession()
    }
  }

  const cancelVoiceInput = () => {
    voiceIntentRef.current = 'idle'
    try {
      recognitionRef.current?.abort?.()
      recognitionRef.current?.stop?.()
    } catch {
      // Ignore abort errors
    }
    voiceCommittedRef.current = ''
    voiceSessionLatestRef.current = ''
    setInput(voiceBaseInputRef.current)
    setVoiceState('idle')
  }

  const finishVoiceInput = () => {
    voiceIntentRef.current = 'idle'
    try {
      recognitionRef.current?.stop?.()
    } catch {
      // Ignore stop errors
    }
    voiceCommittedRef.current = ''
    voiceSessionLatestRef.current = ''
    setVoiceState('idle')
  }

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim()
    if (!trimmed || isTyping) return
    if (voiceState !== 'idle') {
      finishVoiceInput()
    }

    const targetId = activeSession.id
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const userMsg: ChatMessage = { text: trimmed, isBot: false, timestamp: nowTime }

    setSessions((prev) =>
      prev.map((s) => {
        if (s.id !== targetId) return s
        const isFirstUserMsg = s.messages.every((m) => m.isBot)
        const autoTitle = isFirstUserMsg
          ? trimmed.length > 32
            ? `${trimmed.slice(0, 32)}...`
            : trimmed
          : s.title
        return {
          ...s,
          title: autoTitle,
          updatedAt: Date.now(),
          messages: [...s.messages, userMsg]
        }
      })
    )

    setInput('')
    setIsHistoryOpen(false)
    setIsTyping(true)

    setTimeout(() => {
      const reply = getIntelligentReply(
        trimmed,
        activeSession.lastIntent,
        usedIndicesRef.current
      )
      const botMsg: ChatMessage = {
        text: reply.text,
        isBot: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setSessions((prev) =>
        prev.map((s) =>
          s.id === targetId
            ? {
                ...s,
                updatedAt: Date.now(),
                lastIntent: reply.intent,
                suggestions: reply.suggestions,
                messages: [...s.messages, botMsg]
              }
            : s
        )
      )
      setIsTyping(false)
    }, 520)
  }

  const handleSend = () => sendMessage(input)

  if (!scrolledPastHero) return null

  return (
    <>
      {/* Floating Cyber Action Hub */}
      <motion.div
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <div className="relative flex items-center justify-center">
          {/* Subtle Orbital Pulse Ring */}
          <span className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#00F5D4]/35 via-[#38BDF8]/30 to-[#00FF87]/35 blur-md animate-pulse pointer-events-none" />

          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Open assistant & theme controls"
            className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#00F5D4] via-[#38BDF8] to-[#00FF87] p-[2px] shadow-[0_0_28px_rgba(0,245,212,0.45)] cursor-pointer"
          >
            <span className="w-full h-full rounded-full bg-[#060a16] [.light_&]:bg-white flex items-center justify-center text-[#00F5D4] [.light_&]:text-teal-600 transition-transform duration-300">
              <motion.span
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              >
                <CyberAIIcon className="w-7 h-7" />
              </motion.span>
            </span>
            {/* Live Online Dot */}
            <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-[#00FF87] border-2 border-[#060a16] [.light_&]:border-white shadow-[0_0_8px_#00FF87]" />
          </motion.button>
        </div>

        {/* Animated Action Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 340, damping: 24 }}
              className="absolute bottom-18 sm:bottom-20 right-0 bg-[#070b18]/95 [.light_&]:bg-white/95 backdrop-blur-md border border-[#00F5D4]/30 [.light_&]:border-slate-300 rounded-2xl p-2 space-y-1.5 min-w-[230px] shadow-[0_20px_50px_rgba(0,0,0,0.75)] [.light_&]:shadow-xl"
            >
              <button
                onClick={() => {
                  setIsChatOpen(true)
                  setIsMenuOpen(false)
                }}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-3 bg-gradient-to-r from-[#00F5D4]/15 to-[#38BDF8]/10 hover:from-[#00F5D4]/25 hover:to-[#38BDF8]/20 border border-[#00F5D4]/25 rounded-xl transition-all text-white [.light_&]:text-slate-900 cursor-pointer font-display font-medium text-sm group"
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#00F5D4]/20 text-[#00F5D4] [.light_&]:text-teal-700 flex items-center justify-center">
                    <CyberAIIcon className="w-4 h-4" />
                  </span>
                  <span>Ask Malith AI</span>
                </span>
                <ChevronRight size={15} className="text-[#00F5D4] group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => {
                  onToggleTheme()
                  setIsMenuOpen(false)
                }}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-white/10 [.light_&]:hover:bg-slate-100 rounded-xl transition-all text-slate-200 [.light_&]:text-slate-800 cursor-pointer font-display font-medium text-sm"
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-white/5 [.light_&]:bg-slate-100 flex items-center justify-center">
                    {theme === 'dark' ? (
                      <Sun size={15} className="text-amber-400" />
                    ) : (
                      <Moon size={15} className="text-slate-700" />
                    )}
                  </span>
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Upgraded Cyber Glassmorphic Chatbot Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 36 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className={`fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col overflow-hidden rounded-3xl border border-[#38BDF8]/30 [.light_&]:border-slate-300 bg-[#060b18]/95 [.light_&]:bg-white/95 backdrop-blur-md shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(56,189,248,0.16)] [.light_&]:shadow-2xl [.light_&]:text-slate-900 transition-all duration-300 ${
              isExpanded
                ? 'w-[calc(100vw-2rem)] sm:w-[520px] h-[640px] max-h-[88vh]'
                : 'w-[calc(100vw-2rem)] sm:w-[410px] h-[540px] max-h-[84vh]'
            }`}
          >
            {/* Top Cyber Gradient Accent Line */}
            <div className="h-[2px] w-full bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#00FF87]" />

            {/* Header with New Chat (+), History, Expand, and Close */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 [.light_&]:border-slate-200 bg-gradient-to-r from-[#38BDF8]/10 via-transparent to-[#00F5D4]/10 [.light_&]:bg-slate-50">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00F5D4] via-[#38BDF8] to-[#00FF87] p-[1.5px] flex-shrink-0 shadow-[0_0_15px_rgba(0,245,212,0.35)]">
                  <div className="w-full h-full rounded-[10px] bg-[#060b18] [.light_&]:bg-white flex items-center justify-center text-[#00F5D4] [.light_&]:text-teal-700">
                    <CyberAIIcon className="w-5 h-5" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-white [.light_&]:text-slate-900 font-display leading-tight truncate">
                    Malith AI
                  </h3>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#00F5D4] [.light_&]:text-teal-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00FF87] animate-pulse" />
                    <span>ONLINE • PORTFOLIO BRAIN</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* New Chat (+) Button */}
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={startNewChat}
                  title="New Chat"
                  aria-label="Start new chat"
                  className="p-2 rounded-xl bg-[#00F5D4]/15 hover:bg-[#00F5D4]/25 border border-[#00F5D4]/30 text-[#00F5D4] [.light_&]:text-teal-700 transition-colors cursor-pointer"
                >
                  <Plus size={16} />
                </motion.button>

                {/* Chat History Button */}
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setIsHistoryOpen(!isHistoryOpen)}
                  title="Chat History"
                  aria-label="Toggle chat history"
                  className={`relative p-2 rounded-xl border transition-colors cursor-pointer ${
                    isHistoryOpen
                      ? 'bg-[#38BDF8]/25 border-[#38BDF8]/50 text-[#38BDF8]'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 [.light_&]:bg-slate-100 [.light_&]:border-slate-300 [.light_&]:text-slate-700'
                  }`}
                >
                  <History size={16} />
                  {sessions.length > 1 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#38BDF8] text-[#060b18] text-[9px] font-mono font-bold flex items-center justify-center">
                      {sessions.length}
                    </span>
                  )}
                </motion.button>

                {/* Expand / Collapse Button (Desktop) */}
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? 'Compact view' : 'Expand view'}
                  aria-label="Toggle chat size"
                  className="hidden sm:flex p-2 rounded-xl hover:bg-white/10 [.light_&]:hover:bg-slate-200 text-slate-400 hover:text-white [.light_&]:text-slate-600 transition-colors cursor-pointer"
                >
                  {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                </button>

                {/* Close Button */}
                <button
                  onClick={() => setIsChatOpen(false)}
                  aria-label="Close chat"
                  className="p-2 rounded-xl hover:bg-white/10 [.light_&]:hover:bg-slate-200 text-slate-400 hover:text-white [.light_&]:text-slate-700 transition-colors cursor-pointer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Body: Chat History Drawer OR Active Conversation */}
            <div className="relative flex-1 overflow-hidden flex flex-col">
              <AnimatePresence mode="wait">
                {isHistoryOpen ? (
                  <motion.div
                    key="history"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    data-lenis-prevent
                    className="flex-1 overflow-y-auto p-4 space-y-2.5 no-scrollbar"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8] [.light_&]:text-teal-700">
                        Saved Conversations ({sessions.length})
                      </span>
                      <button
                        onClick={startNewChat}
                        className="inline-flex items-center gap-1 text-xs font-display font-semibold text-[#00F5D4] [.light_&]:text-teal-700 hover:underline cursor-pointer"
                      >
                        <Plus size={13} />
                        New Chat
                      </button>
                    </div>

                    {sessions.map((session) => {
                      const isCurrent = session.id === activeSession.id
                      return (
                        <div
                          key={session.id}
                          onClick={() => selectSession(session.id)}
                          className={`group flex items-center justify-between gap-3 p-3 rounded-2xl border cursor-pointer transition-all ${
                            isCurrent
                              ? 'bg-[#00F5D4]/12 border-[#00F5D4]/50 [.light_&]:bg-teal-50 [.light_&]:border-teal-400'
                              : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 [.light_&]:bg-slate-50 [.light_&]:hover:bg-slate-100 [.light_&]:border-slate-200'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-xs sm:text-sm font-display font-semibold text-white [.light_&]:text-slate-900 truncate">
                              {session.title}
                            </p>
                            <p className="text-[10px] font-mono text-slate-400 [.light_&]:text-slate-500 mt-0.5">
                              {session.messages.length} msgs •{' '}
                              {new Date(session.updatedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => deleteSession(e, session.id)}
                            aria-label="Delete conversation"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="messages"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    data-lenis-prevent
                    className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar"
                  >
                    {activeSession.messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.22 }}
                        className={`flex gap-2.5 ${msg.isBot ? 'justify-start items-start' : 'justify-end'}`}
                      >
                        {msg.isBot && (
                          <div className="w-7 h-7 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/35 flex items-center justify-center text-[#00F5D4] [.light_&]:text-teal-700 flex-shrink-0 mt-0.5">
                            <CyberAIIcon className="w-4 h-4" />
                          </div>
                        )}

                        <div className={`group relative max-w-[82%] ${msg.isBot ? '' : 'items-end flex flex-col'}`}>
                          <div
                            className={`px-3.5 py-2.5 text-[13px] leading-relaxed shadow-md ${
                              msg.isBot
                                ? 'rounded-2xl rounded-tl-sm bg-gradient-to-br from-[#0e1a30]/95 to-[#0a1324]/95 text-slate-100 border border-[#38BDF8]/25 [.light_&]:bg-none [.light_&]:bg-slate-100 [.light_&]:text-slate-800 [.light_&]:border-slate-200'
                                : 'rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#00FF87] text-[#050814] font-medium shadow-[0_4px_16px_rgba(0,245,212,0.22)]'
                            }`}
                          >
                            {msg.text}
                          </div>

                          <div className="flex items-center gap-2 mt-1 px-1">
                            <span className="text-[10px] font-mono text-slate-500">
                              {msg.timestamp}
                            </span>
                            {msg.isBot && (
                              <button
                                type="button"
                                onClick={() => copyMessage(msg.text, i)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 hover:text-[#00F5D4]"
                              >
                                {copiedMsgIndex === i ? <Check size={11} /> : <Copy size={11} />}
                                <span>{copiedMsgIndex === i ? 'Copied' : 'Copy'}</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {isTyping && (
                      <div className="flex items-start gap-2.5 justify-start">
                        <div className="w-7 h-7 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/35 flex items-center justify-center text-[#00F5D4] flex-shrink-0">
                          <CyberAIIcon className="w-4 h-4" />
                        </div>
                        <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-[#0e1a30]/95 [.light_&]:bg-slate-100 border border-[#38BDF8]/25 [.light_&]:border-slate-200 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00FF87] animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Adaptive Quick-Question Chips */}
            {!isHistoryOpen && (
              <div className="px-3.5 py-2 border-t border-white/5 [.light_&]:border-slate-200 flex flex-wrap gap-1.5 bg-[#040812]/60 [.light_&]:bg-slate-50/80">
                {activeSession.suggestions.map((chip) => (
                  <motion.button
                    key={chip}
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => sendMessage(chip)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-display font-medium bg-[#38BDF8]/10 hover:bg-[#00F5D4]/20 border border-[#38BDF8]/25 hover:border-[#00F5D4]/60 text-slate-200 hover:text-[#00F5D4] [.light_&]:bg-white [.light_&]:border-slate-300 [.light_&]:text-slate-700 [.light_&]:hover:text-teal-700 transition-colors cursor-pointer"
                  >
                    {chip}
                  </motion.button>
                ))}
              </div>
            )}

            {/* Voice Recording Live Bar (Listening / Paused / Cancel) */}
            <AnimatePresence>
              {voiceState !== 'idle' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-[#00F5D4]/25 bg-[#061224]/95 [.light_&]:bg-teal-50/95"
                >
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {voiceState === 'listening' ? (
                        <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
                        </span>
                      ) : (
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400 flex-shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono font-semibold text-white [.light_&]:text-slate-900 truncate">
                          {voiceState === 'listening' ? 'Recording & Recognizing...' : 'Voice Recording Paused'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      {/* Pause / Resume */}
                      <button
                        type="button"
                        onClick={pauseOrResumeVoice}
                        title={voiceState === 'listening' ? 'Pause recording' : 'Resume recording'}
                        aria-label={voiceState === 'listening' ? 'Pause recording' : 'Resume recording'}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 [.light_&]:bg-white [.light_&]:hover:bg-slate-100 border border-white/15 [.light_&]:border-slate-300 text-[11px] font-display font-medium text-slate-200 [.light_&]:text-slate-800 transition-colors cursor-pointer"
                      >
                        {voiceState === 'listening' ? <Pause size={12} /> : <Play size={12} />}
                        <span>{voiceState === 'listening' ? 'Pause' : 'Resume'}</span>
                      </button>

                      {/* Done */}
                      <button
                        type="button"
                        onClick={finishVoiceInput}
                        title="Keep text & stop"
                        aria-label="Finish voice input"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#00F5D4]/20 hover:bg-[#00F5D4]/30 border border-[#00F5D4]/40 text-[11px] font-display font-medium text-[#00F5D4] [.light_&]:text-teal-700 transition-colors cursor-pointer"
                      >
                        <Check size={12} />
                        <span>Done</span>
                      </button>

                      {/* Cancel */}
                      <button
                        type="button"
                        onClick={cancelVoiceInput}
                        title="Cancel voice input"
                        aria-label="Cancel voice input"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-[11px] font-display font-medium text-rose-400 [.light_&]:text-rose-600 transition-colors cursor-pointer"
                      >
                        <X size={12} />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input Bar with Voice & Send */}
            <div className="p-3.5 border-t border-white/10 [.light_&]:border-slate-200 bg-[#050914]/90 [.light_&]:bg-white">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={voiceState === 'listening' ? 'Listening to your voice...' : 'Ask anything about Malith...'}
                  className="flex-1 px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl focus:border-[#00F5D4] focus:outline-none [.light_&]:bg-slate-100 [.light_&]:border-slate-300 [.light_&]:text-slate-900 [.light_&]:placeholder-slate-400 text-sm text-white placeholder-slate-500 transition-colors"
                />

                {speechSupported && (
                  <button
                    type="button"
                    onClick={handleMicClick}
                    title={voiceState !== 'idle' ? 'Finish recording' : 'Voice input'}
                    aria-label="Voice input"
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                      voiceState === 'listening'
                        ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 animate-pulse'
                        : voiceState === 'paused'
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                        : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 [.light_&]:bg-slate-100 [.light_&]:border-slate-300 [.light_&]:text-slate-700'
                    }`}
                  >
                    <Mic size={17} />
                  </button>
                )}

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="p-2.5 bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#00FF87] rounded-xl text-black shadow-[0_0_16px_rgba(0,245,212,0.3)] disabled:opacity-45 cursor-pointer"
                >
                  <Send size={18} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ActionButton
