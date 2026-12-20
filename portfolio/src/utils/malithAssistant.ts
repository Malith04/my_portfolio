export interface AssistantReply {
  text: string
  intent: string
  suggestions: string[]
}

interface IntentRule {
  intent: string
  phrases: string[]
  keywords: string[]
  weight?: number
  responses: string[]
  followUps?: string[]
  suggestions: string[]
}

const INTENT_RULES: IntentRule[] = [
  {
    intent: 'greeting',
    phrases: ['good morning', 'good afternoon', 'good evening', 'whats up', 'how are you', 'who are you'],
    keywords: ['hi', 'hello', 'hey', 'hola', 'yo', 'greetings'],
    weight: 0.9,
    responses: [
      "Hey there! 👋 I'm Malith's AI assistant. Ask me anything about his Innovior internship, Next.js & Nest.JS stack, projects like ImpactEcho or SoundWave, or how to hire him!",
      "Hello! 🚀 Welcome to Malith Rajamanthri's portfolio. I know all about his education at NIBM, his full-stack projects, and his industry experience. What would you like to explore?",
      "Hi! 😊 I'm here to help you get to know Malith — from his Full Stack Developer internship at Innovior to his BSc studies and flagship apps. What are you curious about?"
    ],
    suggestions: ['Innovior Internship', 'Top Projects', 'Tech Stack', 'Hire / Contact']
  },
  {
    intent: 'internship_innovior',
    phrases: [
      'work experience',
      'industry experience',
      'full stack intern',
      'did he work',
      'worked anywhere',
      'previous job',
      'company he worked',
      'may 2026',
      'november 2026'
    ],
    keywords: ['innovior', 'intern', 'internship', 'experience', 'work', 'job', 'career', 'company', 'background'],
    weight: 1.25,
    responses: [
      "Malith completed a 6-month Full Stack Developer Internship at Innovior (Pvt) Ltd (May 2026 – November 2026). There, he built production Next.js frontends, Nest.JS backend services, MongoDB & AWS S3 integrations, RESTful APIs, and Figma UI/UX prototypes.",
      "From May to November 2026, Malith worked as a Full Stack Developer Intern at Innovior (Pvt) Ltd — contributing to real-world apps using Next.js, Nest.JS, MongoDB, AWS S3, REST APIs, and Figma.",
      "At Innovior (Pvt) Ltd (May–Nov 2026), Malith gained hands-on industry experience across the full stack: engineering responsive Next.js interfaces, Nest.JS microservices, MongoDB databases, AWS S3 cloud storage, and Figma prototypes."
    ],
    followUps: [
      "During his Innovior internship, he also served as Frontend Engineer & UI/UX Designer for ImpactEcho under Innovior Interns Group One — building its design system, Reels/Stories UI, and offline caching."
    ],
    suggestions: ['ImpactEcho Project', 'Tech Stack', 'Education', 'Download CV']
  },
  {
    intent: 'impactecho',
    phrases: ['impact echo', 'social impact', 'volunteering platform', 'cause network'],
    keywords: ['impactecho', 'volunteer', 'volunteering', 'reels', 'dexie', 'fastapi'],
    weight: 1.4,
    responses: [
      "ImpactEcho is a verified social impact & volunteering platform built with Next.js, React, TypeScript, and Tailwind CSS on the frontend, paired with Nest.JS, PostgreSQL, Prisma, JWT/2FA, Socket.IO, and a Python/FastAPI AI content moderation microservice.",
      "Malith served as Frontend Engineer & UI/UX Designer on ImpactEcho — crafting its multi-theme design system, vertical Reels player, 24h Stories studio, Zustand + TanStack Query state layer, and Dexie.js offline caching.",
      "ImpactEcho turns grassroots activism into verified volunteer hours. It combines real-time WebSockets, Nest.JS + PostgreSQL/Prisma APIs, AI moderation (Python/FastAPI), and a fluid React/Next.js interface."
    ],
    followUps: [
      "You can inspect the full architecture breakdown of ImpactEcho in the Featured Projects and Case Studies sections right on this page!"
    ],
    suggestions: ['SoundWave App', 'AgroSmart 2.0', 'Tech Stack', 'Contact Malith']
  },
  {
    intent: 'soundwave',
    phrases: ['sound wave', 'music app', 'music streaming', 'spotify', 'live site', 'live url'],
    keywords: ['soundwave', 'music', 'audio', 'howler', 'equalizer', 'spotify', 'jamendo', 'itunes'],
    weight: 1.4,
    responses: [
      "SoundWave is Malith's Spotify-inspired Full-Stack Music Streaming PWA built with React, Firebase, Tailwind CSS, and Howler.js. It integrates iTunes, Jamendo, YouTube Data API v3, and lyrics APIs — live at soundwave-official.netlify.app!",
      "Built as a Progressive Web App, SoundWave features a 10-band equalizer, spatial audio, mood-based music fixing, custom playlists, an admin analytics dashboard, and a genre-based recommendation engine.",
      "You can try SoundWave live at https://soundwave-official.netlify.app/! It's powered by React, Firebase, Tailwind CSS, and Howler.js with real-time audio controls and smart recommendations."
    ],
    followUps: [
      "SoundWave's source code is also on GitHub (github.com/Malith04/SoundWave) and featured in the Case Studies section."
    ],
    suggestions: ['ImpactEcho Project', 'AgroSmart 2.0', 'GitHub Profile', 'Tech Stack']
  },
  {
    intent: 'agrosmart',
    phrases: ['agro smart', 'smart agriculture', 'iot farm', '3d farm'],
    keywords: ['agrosmart', 'agriculture', 'iot', 'farming', 'sensor', 'ar', 'threejs', 'irrigation'],
    weight: 1.4,
    responses: [
      "AgroSmart 2.0 is an AR-based & 3D Smart Agriculture Monitoring Platform that pairs IoT environmental sensors (soil moisture, temperature, humidity) with real-time visualization dashboards and analytics-based crop recommendations.",
      "With AgroSmart 2.0, Malith enhanced agricultural monitoring using interactive real-time data dashboards, automated irrigation logic, and advanced 3D/AR visualization techniques."
    ],
    suggestions: ['ImpactEcho Project', 'SoundWave App', 'Skills & Tools', 'Contact Malith']
  },
  {
    intent: 'projects_overview',
    phrases: ['what has he built', 'his projects', 'best project', 'portfolio projects', 'show me projects'],
    keywords: ['project', 'projects', 'built', 'created', 'made', 'apps', 'applications', 'work', 'portfolio', 'showcase'],
    weight: 1.1,
    responses: [
      "Malith's flagship projects include: 1) ImpactEcho (Next.js, Nest.JS, PostgreSQL, AI moderation), 2) SoundWave (Music Streaming PWA at soundwave-official.netlify.app), and 3) AgroSmart 2.0 (AR & IoT Smart Agriculture Platform).",
      "He's delivered 15+ projects spanning full-stack social platforms (ImpactEcho), Progressive Web Apps (SoundWave), IoT telemetry dashboards (AgroSmart 2.0), and fleet/POS systems.",
      "Want details on a specific build? His top 3 are ImpactEcho (verified volunteering), SoundWave (Spotify-style music PWA), and AgroSmart 2.0 (smart agriculture). Ask me about any of them!"
    ],
    suggestions: ['ImpactEcho Project', 'SoundWave App', 'AgroSmart 2.0', 'GitHub Profile']
  },
  {
    intent: 'skills_all',
    phrases: ['tech stack', 'what technologies', 'programming languages', 'what can he do', 'tools he uses', 'skills'],
    keywords: [
      'skill',
      'skills',
      'stack',
      'tech',
      'technology',
      'technologies',
      'language',
      'languages',
      'framework',
      'frameworks',
      'react',
      'nextjs',
      'typescript',
      'javascript',
      'nestjs',
      'node',
      'python',
      'java',
      'mongodb',
      'mysql',
      'firebase',
      'aws',
      'figma',
      'tailwind'
    ],
    weight: 1.15,
    responses: [
      "Malith's core stack: TypeScript, JavaScript, Python, Java, PHP & C/C# | Frontend: React.js, Next.js, Tailwind CSS, Vite, Framer Motion, GSAP | Backend & Cloud: Node.js, Nest.JS, FastAPI, Firebase, AWS S3, REST APIs | Databases: MongoDB, PostgreSQL, MySQL, Firestore.",
      "He specializes in modern full-stack web engineering — React.js & Next.js on the frontend, Node.js / Nest.JS on the backend, MongoDB / MySQL / Firebase for data, AWS S3 for cloud storage, and Figma for UI/UX design.",
      "From UI/UX prototyping in Figma to production React/Next.js frontends and Nest.JS + MongoDB/PostgreSQL backends, Malith covers the entire modern web development lifecycle."
    ],
    followUps: [
      "His daily developer toolkit also includes Git, GitHub, VS Code, IntelliJ IDEA, Android Studio, and Netlify."
    ],
    suggestions: ['Innovior Internship', 'Top Projects', 'Education', 'Download CV']
  },
  {
    intent: 'education_nibm',
    phrases: ['where does he study', 'what degree', 'higher education', 'university', 'college'],
    keywords: ['education', 'study', 'studying', 'degree', 'bsc', 'hnd', 'hndse', 'diploma', 'dse', 'nibm', 'university'],
    weight: 1.2,
    responses: [
      "Malith is currently reading for his BSc (Hons) in Computer Science, following his Higher National Diploma in Software Engineering (HNDSE, 2025–2026) and Diploma in Software Engineering (2024–2025) at NIBM Kandy.",
      "His academic path at NIBM (National Institute of Business Management, Kandy) includes the Diploma in Software Engineering (2024–2025), HND in Software Engineering (2025–2026), and now his BSc (Hons) Computer Science degree.",
      "At NIBM Kandy, Malith progressed from the Diploma in Software Engineering to the HNDSE and is actively reading for his BSc (Hons) in Computer Science — while also serving as an IT Society Committee Member."
    ],
    suggestions: ['School Background', 'Sports & Activities', 'Innovior Internship', 'Tech Stack']
  },
  {
    intent: 'education_school',
    phrases: ['high school', 'secondary education', 'dharmaraja college', 'which school'],
    keywords: ['school', 'dharmaraja', 'rajan', 'al', 'ol', 'secondary', 'science'],
    weight: 1.25,
    responses: [
      "Malith is a proud 11-year alumnus of Dharmaraja College, Kandy (2013–2024), where he completed his G.C.E. A/L in the Physical Science stream (2023/2024) and G.C.E. O/L (2020).",
      "Before university, Malith spent 11 years at Dharmaraja College, Kandy (2013–2024), studying Physical Science for A/Ls and representing the college in U15 Cricket and U19 Baseball."
    ],
    suggestions: ['NIBM Degree', 'Sports & Activities', 'Innovior Internship']
  },
  {
    intent: 'sports_activities',
    phrases: ['extra curricular', 'outside coding', 'free time', 'sports'],
    keywords: ['sport', 'sports', 'cricket', 'baseball', 'hobby', 'hobbies', 'robotics', 'cybots', 'gaming', 'club', 'society', 'leadership'],
    weight: 1.25,
    responses: [
      "Beyond code, Malith is a competitive athlete and event organizer! He plays on the NIBM Cricket Team, previously represented Dharmaraja College in U15 Cricket and U19 Baseball, and helps organize Robotics, CYBOTS, and Gaming events with the NIBM IT Society.",
      "Malith balances engineering with athletics and leadership: NIBM Cricket Team member, Dharmaraja U15 Cricket & U19 Baseball player, and an active organizer for CYBOTS robotics competitions and tech events."
    ],
    suggestions: ['Education', 'Top Projects', 'Contact Malith']
  },
  {
    intent: 'cv_resume',
    phrases: ['download cv', 'get resume', 'see his cv', 'curriculum vitae'],
    keywords: ['cv', 'resume', 'pdf', 'download'],
    weight: 1.35,
    responses: [
      "You can view or download Malith's latest CV directly from the Hero section at the top of the page — click 'View CV & Resume' for an interactive preview or 'PDF' for an instant download!",
      "Malith's up-to-date CV (including his Innovior Full Stack Internship, NIBM BSc/HNDSE, and projects) is ready to download as a PDF right in the Hero section."
    ],
    suggestions: ['Innovior Internship', 'Contact Malith', 'LinkedIn & GitHub']
  },
  {
    intent: 'contact_hire',
    phrases: ['how to contact', 'get in touch', 'reach him', 'hire malith', 'available for', 'open to work', 'open for roles'],
    keywords: ['contact', 'hire', 'available', 'availability', 'email', 'whatsapp', 'linkedin', 'instagram', 'facebook', 'reach', 'message', 'collaborate', 'freelance'],
    weight: 1.2,
    responses: [
      "Malith is currently available for open software engineering roles, freelance projects, and collaborations! You can email him at malithrajamanthri@gmail.com, message him via WhatsApp Direct in the Contact section, or connect on LinkedIn.",
      "Ready to collaborate or hire Malith? Scroll down to the Get In Touch section to connect directly via WhatsApp, Email (malithrajamanthri@gmail.com), LinkedIn, or the instant Contact Me form!",
      "He typically responds within 24 hours! Reach out via malithrajamanthri@gmail.com, connect on LinkedIn (linkedin.com/in/hashintha-malith-794823361), or use WhatsApp Direct below."
    ],
    suggestions: ['Download CV', 'Location & Timezone', 'Top Projects']
  },
  {
    intent: 'location',
    phrases: ['where is he from', 'where does he live', 'which country', 'time zone'],
    keywords: ['location', 'where', 'kandy', 'colombo', 'sri', 'lanka', 'timezone', 'country', 'city', 'based'],
    weight: 1.2,
    responses: [
      "Malith is based in Kandy / Colombo, Sri Lanka (GMT+5:30), and is open to both local opportunities and remote global collaborations!",
      "He's from Kandy, Sri Lanka (GMT+5:30) and available for on-site, hybrid, or remote engineering roles worldwide."
    ],
    suggestions: ['Hire / Contact', 'Education', 'Innovior Internship']
  },
  {
    intent: 'github',
    phrases: ['github profile', 'source code', 'repositories'],
    keywords: ['github', 'repo', 'repos', 'code', 'git'],
    weight: 1.25,
    responses: [
      "Check out Malith's code on GitHub at github.com/Malith04 — or scroll to the GitHub Statistics section on this page to see his live repos, stars, streaks, and language breakdown!",
      "His GitHub (@Malith04) hosts his open-source and portfolio projects, including SoundWave and AgroSmart. The portfolio pulls live stats directly from GitHub!"
    ],
    suggestions: ['Top Projects', 'Tech Stack', 'Hire / Contact']
  },
  {
    intent: 'reference',
    phrases: ['who is his reference', 'referee', 'lecturer'],
    keywords: ['reference', 'referee', 'lecturer', 'abeywardhana'],
    weight: 1.35,
    responses: [
      "Malith's academic reference is Mrs. H. M. D. S. Abeywardhana, Lecturer at NIBM Kandy (listed on his downloadable CV)."
    ],
    suggestions: ['Download CV', 'Education', 'Hire / Contact']
  },
  {
    intent: 'identity',
    phrases: ['who is malith', 'tell me about malith', 'about him', 'introduce malith'],
    keywords: ['malith', 'rajamanthri', 'who', 'about', 'summary', 'profile'],
    weight: 0.95,
    responses: [
      "Malith Rajamanthri is a Computer Science undergraduate (BSc Hons) at NIBM and a Full Stack Developer with industry internship experience at Innovior (Pvt) Ltd (May–Nov 2026). He specializes in React, Next.js, Nest.JS, TypeScript, and modern UI/UX.",
      "In short: Malith is a full-stack engineer & UI/UX builder from Kandy, Sri Lanka — combining NIBM software engineering studies, Innovior industry experience, and 15+ shipped projects like ImpactEcho, SoundWave, and AgroSmart 2.0."
    ],
    suggestions: ['Innovior Internship', 'Top Projects', 'Tech Stack', 'Hire / Contact']
  },
  {
    intent: 'thanks',
    phrases: ['thank you', 'thanks a lot', 'appreciate it', 'cool thanks', 'got it'],
    keywords: ['thank', 'thanks', 'thx', 'awesome', 'great', 'nice', 'cool'],
    weight: 0.85,
    responses: [
      "You're very welcome! 😊 Let me know if you'd like to explore Malith's projects, CV, or contact details.",
      "Anytime! Feel free to ask anything else about Malith's work or reach out to him directly below. 🚀"
    ],
    suggestions: ['Top Projects', 'Download CV', 'Hire / Contact']
  }
]

const FOLLOWUP_TRIGGERS = [
  'more',
  'detail',
  'details',
  'elaborate',
  'explain',
  'tell me more',
  'another',
  'else',
  'what about it',
  'how'
]

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s./-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getIntelligentReply(
  userMessage: string,
  lastIntent: string | null,
  usedIndices: Record<string, number[]>
): AssistantReply {
  const clean = normalize(userMessage)
  const tokens = clean.split(' ').filter(Boolean)

  // Check if the user is asking for more detail on the previous topic
  const isFollowUp =
    Boolean(lastIntent) &&
    tokens.length <= 6 &&
    FOLLOWUP_TRIGGERS.some((trigger) => clean.includes(trigger))

  let bestRule: IntentRule | null = null
  let bestScore = 0

  if (isFollowUp && lastIntent) {
    bestRule = INTENT_RULES.find((r) => r.intent === lastIntent) || null
  }

  if (!bestRule) {
    for (const rule of INTENT_RULES) {
      let score = 0

      for (const phrase of rule.phrases) {
        if (clean.includes(phrase)) {
          score += 3.2
        }
      }

      for (const kw of rule.keywords) {
        if (tokens.includes(kw)) {
          score += 1.6
        } else if (kw.length >= 4 && tokens.some((t) => t.startsWith(kw) || kw.startsWith(t))) {
          score += 1.0
        }
      }

      score *= rule.weight ?? 1
      if (score > bestScore) {
        bestScore = score
        bestRule = rule
      }
    }
  }

  if (!bestRule || (!isFollowUp && bestScore < 0.8)) {
    const fallbacks = [
      "I'd love to help! You can ask me about Malith's Innovior internship, his React/Next.js/Nest.JS tech stack, projects like ImpactEcho or SoundWave, his NIBM education, or how to contact him.",
      "Great question! Try asking about Malith's experience, skills, education at NIBM & Dharmaraja College, sports, or tap one of the quick topics below."
    ]
    return {
      text: fallbacks[Math.floor(Math.random() * fallbacks.length)],
      intent: lastIntent ?? 'default',
      suggestions: ['Innovior Internship', 'Top Projects', 'Tech Stack', 'Hire / Contact']
    }
  }

  // Pick a response variant that hasn't been used recently
  const pool =
    isFollowUp && bestRule.followUps && bestRule.followUps.length > 0
      ? bestRule.followUps
      : bestRule.responses

  const used = usedIndices[bestRule.intent] || []
  const availableIndexes = pool.map((_, i) => i).filter((i) => !used.includes(i))
  const chosenIdx =
    availableIndexes.length > 0
      ? availableIndexes[Math.floor(Math.random() * availableIndexes.length)]
      : Math.floor(Math.random() * pool.length)

  usedIndices[bestRule.intent] = availableIndexes.length > 0 ? [...used, chosenIdx] : [chosenIdx]

  return {
    text: pool[chosenIdx],
    intent: bestRule.intent,
    suggestions: bestRule.suggestions
  }
}
