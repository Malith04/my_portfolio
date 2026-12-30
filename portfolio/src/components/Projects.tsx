import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSectionHeader from './AnimatedSectionHeader'
import SplitText from './SplitText'
import { ExternalLink, Github, Radio, Music, Sprout, Code, Image, Play, ChevronLeft, ChevronRight, Share2, Check } from 'lucide-react'

const toProjectSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [currentScreenshot, setCurrentScreenshot] = useState(0)
  const [copiedProjectLink, setCopiedProjectLink] = useState(false)
  const projects = [
    {
      title: 'ImpactEcho — Cause Social & Verified Volunteering',
      description: 'A revolutionary cause-driven social platform transforming grassroots activism into verified volunteer hours. Built under Innovior Interns Group One, where I served as the Frontend Engineer & UI/UX Designer. I architected the design system, multi-theme engine (dark/light/mono), fluid Framer Motion & GSAP animations, responsive Reels player with custom ReelActionBar, 24-hour ephemeral Stories creator, and Dexie.js offline caching.',
      image: '/images/impactecho-app.png',
      screenshots: [
        '/images/impactecho-app.png',
        '/images/impactecho-preview.png',
        '/images/portfolio.jpg'
      ],
      demoGif: '/images/impactecho-app.png',
      tech: ['Next.js 15', 'React 19', 'TypeScript', 'TailwindCSS', 'Framer Motion 12', 'GSAP', 'Zustand', 'Dexie.js', 'TanStack Query'],
      github: 'https://github.com/Malith04/ImpactEcho.git',
      live: '#',
      category: 'featured',
      role: 'Frontend Engineer & UI/UX Designer',
      icon: <Radio size={24} />,
      features: [
        'Custom Design System & Theme Engine (Dark, Light, Monochrome modes)',
        'Mobile-first vertical Reels player with snap gestures (@use-gesture/react)',
        'Custom ReelActionBar overlay with optimistic like, comment tray & Echo reposting',
        '24-Hour ephemeral Stories creator with media upload, stickers & drawing canvas',
        'Dexie.js (IndexedDB) client-side offline persistence & MiniSearch fast lookup',
        'Fluid micro-interactions & physics-based spring animations with Framer Motion 12 & GSAP'
      ],
      codeSnippet: `// ImpactEcho — ReelActionBar & Optimistic Reaction Engine
// Role: Malith Rajamanthri — Frontend Engineer & UI/UX Designer
export const ReelActionBar = ({ reelId, initialLiked, echoesCount }: ReelProps) => {
  const [isLiked, setIsLiked] = useState(initialLiked);
  const [echoCount, setEchoCount] = useState(echoesCount);

  const handleEcho = async () => {
    // Optimistic UI update with Framer Motion spring pop
    setEchoCount((prev) => prev + 1);
    toast.success("Echoed to your cause network!");
    
    // Broadcast via real-time gateway & update cache
    await echoService.repost(reelId);
  };

  const openProjectModal = (project: any | null) => {
    setSelectedProject(project)
    setActiveTab('overview')
    setCurrentScreenshot(0)
    try {
      const url = new URL(window.location.href)
      if (project?.title) {
        url.searchParams.set('project', toProjectSlug(project.title))
      } else {
        url.searchParams.delete('project')
      }
      window.history.replaceState({}, '', url.toString())
    } catch {
      // Ignore history errors
    }
  }

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const slug = params.get('project')
      if (slug) {
        const match = projects.find(
          (p) => toProjectSlug(p.title) === slug || toProjectSlug(p.title).includes(slug)
        )
        if (match) {
          setSelectedProject(match)
          setTimeout(() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }, 250)
        }
      }
    } catch {
      // Ignore URL parse errors
    }
  }, [])

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="absolute right-4 bottom-24 flex flex-col items-center gap-5 z-30"
    >
      <motion.button 
        whileTap={{ scale: 0.8 }}
        onClick={() => setIsLiked(!isLiked)}
        className={\`p-3.5 rounded-full backdrop-blur-xl border transition-all \${
          isLiked 
            ? 'bg-rose-500/20 border-rose-500/50 text-rose-400' 
            : 'bg-black/40 border-white/10 text-white hover:bg-white/10'
        }\`}
      >
        <Heart size={24} fill={isLiked ? "currentColor" : "none"} />
      </motion.button>

      <motion.button 
        whileTap={{ scale: 0.85 }}
        onClick={handleEcho}
        className="p-3.5 rounded-full backdrop-blur-xl bg-black/40 border border-white/10 text-primary hover:border-primary/40"
      >
        <Repeat2 size={24} />
        <span className="text-xs font-mono mt-1">{echoCount}</span>
      </motion.button>
    </motion.div>
  );
};`
    },
    {
      title: 'SoundWave Music App',
      description: 'A full-stack Spotify-inspired music streaming web app with PWA support. Features 10-band equalizer, AI recommendations, lyrics sync, and comprehensive admin dashboard.',
      image: '/images/soundwave-ui.jpg',
      screenshots: [
        '/images/soundwave-ui.jpg',
        '/images/mockup-phone.jpg',
        '/images/portfolio-ui.jpg'
      ],
      demoGif: '/images/soundwave-ui.jpg',
      tech: ['React 18', 'Tailwind CSS', 'Firebase', 'Howler.js', 'Web Audio API', 'YouTube API'],
      github: 'https://github.com/Malith04/SoundWave.git',
      live: 'https://soundwave-official.netlify.app/',
      category: 'personal',
      icon: <Music size={24} />,
      features: [
        'Music streaming with iTunes & Jamendo APIs',
        '10-band equalizer & audio effects',
        'AI-powered recommendations',
        'Synced lyrics & video playback',
        'PWA with offline support',
        'Comprehensive admin dashboard'
      ],
      codeSnippet: `// 10-Band Equalizer Implementation
const createEqualizer = (audioContext, source) => {
  const filters = [];
  const frequencies = [60, 170, 310, 600, 1000, 3000, 6000, 12000, 14000, 16000];
  
  frequencies.forEach((freq, index) => {
    const filter = audioContext.createBiquadFilter();
    filter.type = index === 0 ? 'lowshelf' : index === frequencies.length - 1 ? 'highshelf' : 'peaking';
    filter.frequency.value = freq;
    filter.Q.value = 1;
    filter.gain.value = 0;
    filters.push(filter);
  });
  
  // Connect filters in series
  source.connect(filters[0]);
  for (let i = 0; i < filters.length - 1; i++) {
    filters[i].connect(filters[i + 1]);
  }
  filters[filters.length - 1].connect(audioContext.destination);
  
  return filters;
};`
    },
    {
      title: 'AgroSmart 2.0',
      description: 'Enhanced agricultural monitoring system with 3D digital twin visualization using React Three Fiber. Real-time IoT sensor integration with AI-based crop recommendations.',
      image: '/images/agrosmart-ui.jpg',
      screenshots: [
        '/images/agrosmart-ui.jpg',
        '/images/mockup-laptop.jpg',
        '/images/portfolio-ui.jpg'
      ],
      demoGif: '/images/agrosmart-ui.jpg',
      tech: ['React', 'Three.js', 'React Three Fiber', 'IoT Integration', 'AI Analytics', 'Real-time Data'],
      github: 'https://github.com/JayamalNarampanawa/AgroSmart.git',
      live: '#',
      category: 'group',
      icon: <Sprout size={24} />,
      features: [
        '3D digital twin farm visualization',
        'Real-time IoT sensor data integration',
        'AI-based crop recommendations',
        'Interactive simulation environment',
        'Data-driven visual feedback',
        'Enhanced decision-making interface'
      ],
      codeSnippet: `// 3D Farm Visualization with Three.js
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';

const FarmModel = ({ sensorData }) => {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
    }
  });

  const openProjectModal = (project: any | null) => {
    setSelectedProject(project)
    setActiveTab('overview')
    setCurrentScreenshot(0)
    try {
      const url = new URL(window.location.href)
      if (project?.title) {
        url.searchParams.set('project', toProjectSlug(project.title))
      } else {
        url.searchParams.delete('project')
      }
      window.history.replaceState({}, '', url.toString())
    } catch {
      // Ignore history errors
    }
  }

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const slug = params.get('project')
      if (slug) {
        const match = projects.find(
          (p) => toProjectSlug(p.title) === slug || toProjectSlug(p.title).includes(slug)
        )
        if (match) {
          setSelectedProject(match)
          setTimeout(() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }, 250)
        }
      }
    } catch {
      // Ignore URL parse errors
    }
  }, [])

  return (
    <group ref={meshRef}>
      {sensorData.map((sensor, index) => (
        <mesh key={index} position={sensor.position}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial 
            color={sensor.status === 'active' ? '#10b981' : '#ef4444'} 
          />
          <Text position={[0, 1.5, 0]} fontSize={0.5}>
            {sensor.temperature}°C
          </Text>
        </mesh>
      ))}
    </group>
  );
};`
    }
  ]

  const openProjectModal = (project: any | null) => {
    setSelectedProject(project)
    setActiveTab('overview')
    setCurrentScreenshot(0)
    try {
      const url = new URL(window.location.href)
      if (project?.title) {
        url.searchParams.set('project', toProjectSlug(project.title))
      } else {
        url.searchParams.delete('project')
      }
      window.history.replaceState({}, '', url.toString())
    } catch {
      // Ignore history errors
    }
  }

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const slug = params.get('project')
      if (slug) {
        const match = projects.find(
          (p) => toProjectSlug(p.title) === slug || toProjectSlug(p.title).includes(slug)
        )
        if (match) {
          setSelectedProject(match)
          setTimeout(() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }, 250)
        }
      }
    } catch {
      // Ignore URL parse errors
    }
  }, [])

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <AnimatedSectionHeader className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 shadow-[0_0_20px_rgba(0,245,212,0.18)]">
            <span className="w-2 h-2 rounded-full bg-[#00F5D4] shadow-[0_0_8px_#00F5D4] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.25em] font-display font-semibold text-[#00F5D4]">
              Core Portfolio Works
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight">
            <SplitText tag="span" text="Featured" className="mr-[0.28em]" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
            <SplitText tag="span" text="Projects & Architectures" charClassName="text-gradient" effect="rise" splitType="chars" delay={30} duration={0.85} hoverEffect="lift" textAlign="center" rootMargin="-60px" />
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-display leading-relaxed">
            Full-stack production applications, real-time IoT architectures, and interactive design systems built with cutting-edge engineering and modern UI/UX workflows.
          </p>
        </AnimatedSectionHeader>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.36, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="surface-card overflow-hidden hover:border-primary/50 dark:hover:border-primary/50 light:hover:border-slate-400/70 transition-all group h-full flex flex-col hover:shadow-2xl cursor-pointer border border-white/10 rounded-2xl bg-[#070914]/95"
              onClick={() => openProjectModal(project)}
            >
              <div className="relative h-52 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Demo GIF Preview */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 mix-blend-multiply" />
                
                {/* Project-specific background patterns */}
                {project.title.includes('ImpactEcho') && (
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 via-violet-600/20 to-primary/30 flex items-center justify-center">
                    <Radio size={80} className="text-primary/30 animate-pulse" />
                  </div>
                )}
                {project.title === 'SoundWave Music App' && (
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <Music size={80} className="text-white/20" />
                  </div>
                )}
                {project.title === 'AgroSmart 2.0' && (
                  <div className="absolute inset-0 bg-gradient-to-br from-green-600/20 to-emerald-500/20 flex items-center justify-center">
                    <Sprout size={80} className="text-white/20" />
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <span className={`pill text-xs ${
                    project.category === 'featured'
                      ? 'border-primary/60 text-primary bg-primary/10 [.light_&]:bg-white/95 [.light_&]:text-teal-700 font-semibold shadow-[0_0_12px_rgba(0,245,212,0.2)]'
                      : project.category === 'personal' 
                        ? 'border-primary/40 text-primary bg-black/40 [.light_&]:bg-white/95 [.light_&]:text-teal-700' 
                        : 'border-accent/40 text-accent bg-black/40 [.light_&]:bg-white/95 [.light_&]:text-emerald-700'
                  }`}>
                    {project.category === 'featured' ? '★ Featured UI/UX Lead' : project.category === 'personal' ? 'Personal' : 'Group'} Project
                  </span>
                </div>

                <div className="absolute top-4 right-4 w-11 h-11 bg-black/75 [.light_&]:bg-slate-900/90 rounded-full flex items-center justify-center text-white [.light_&]:text-cyan-300 border border-white/10 [.light_&]:border-cyan-400/40 shadow-lg">
                  {project.icon}
                </div>

                {/* View Details Hint */}
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/80 rounded-lg text-white text-xs border border-white/15">
                    <Image size={14} className="text-primary" />
                    <span>View Case Study</span>
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-display font-bold mb-3 flex items-center gap-2 text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300/90 [.light_&]:text-slate-700 mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="text-xs uppercase font-mono tracking-wider text-primary mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Key Capabilities:
                    </h4>
                    <ul className="text-xs text-slate-400 space-y-1.5">
                      {project.features.slice(0, 3).map((feature, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="text-primary mt-0.5">▹</span>
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.slice(0, 5).map((tech, j) => (
                      <span
                        key={j}
                        className="px-2.5 py-1 bg-white/5 [.light_&]:bg-teal-50 border border-primary/25 [.light_&]:border-teal-300/70 rounded-md text-xs text-primary [.light_&]:text-teal-800 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="px-2 py-1 bg-white/5 [.light_&]:bg-slate-100 border border-white/10 [.light_&]:border-slate-300 rounded-md text-xs text-slate-400 [.light_&]:text-slate-600">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-white/10 [.light_&]:border-sky-200/70 mt-auto">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white/10 [.light_&]:bg-slate-900 hover:bg-primary [.light_&]:hover:bg-teal-600 hover:text-black [.light_&]:hover:text-white rounded-lg transition-all font-medium text-xs sm:text-sm flex-1 justify-center border border-white/10 [.light_&]:border-slate-800 hover:border-primary [.light_&]:hover:border-teal-600 text-white text-white-keep shadow-sm"
                  >
                    <Github size={15} />
                    <span>Code</span>
                  </motion.a>
                  {project.live !== '#' && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-4 py-2.5 bg-primary [.light_&]:bg-gradient-to-r [.light_&]:from-teal-600 [.light_&]:to-emerald-500 text-black [.light_&]:text-white hover:bg-accent [.light_&]:hover:from-teal-500 [.light_&]:hover:to-emerald-400 rounded-lg transition-all font-semibold text-xs sm:text-sm flex-1 justify-center shadow-lg shadow-primary/20 [.light_&]:shadow-teal-500/25 hover:shadow-primary/40"
                    >
                      <ExternalLink size={15} />
                      <span>Live</span>
                    </motion.a>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      openProjectModal(project)
                    }}
                    className="flex items-center gap-1.5 px-3 py-2.5 bg-white/5 [.light_&]:bg-sky-50 hover:bg-white/15 [.light_&]:hover:bg-sky-100 text-slate-300 [.light_&]:text-sky-800 hover:text-white [.light_&]:hover:text-sky-950 rounded-lg transition-all text-xs font-medium border border-white/10 [.light_&]:border-sky-200"
                    title="View case study details"
                  >
                    <Image size={14} />
                    <span className="hidden sm:inline">Details</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View on GitHub CTA */}
        <div className="text-center mt-16 relative z-20">
          <p className="text-slate-400 mb-4 font-mono text-xs sm:text-sm tracking-wider uppercase">
            // WANT TO EXPLORE MORE PRODUCTION REPOSITORIES &amp; SOURCE CODE?
          </p>
          <a
            href="https://github.com/Malith04"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-accent [.light_&]:from-teal-600 [.light_&]:via-sky-600 [.light_&]:to-emerald-600 rounded-full font-display font-semibold text-black [.light_&]:text-white hover:shadow-[0_0_35px_rgba(0,245,212,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl"
          >
            <Github size={20} className="text-black [.light_&]:text-white" />
            <span>View All Repositories on GitHub</span>
            <ExternalLink size={16} className="text-black/80 [.light_&]:text-white/90" />
          </a>
        </div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-2.5 sm:p-4"
              onClick={() => openProjectModal(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="flex flex-col bg-ink/95 backdrop-blur-xl border border-white/10 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="shrink-0 flex items-center justify-between p-4 sm:p-6 border-b border-white/10">
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0 pr-2">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-ink [.light_&]:text-white shrink-0">
                      {selectedProject.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base sm:text-2xl font-display font-semibold text-white [.light_&]:text-slate-900 truncate">{selectedProject.title}</h3>
                      <p className="text-primary text-[10px] sm:text-xs font-mono mt-0.5 truncate">
                        {selectedProject.role ? `${selectedProject.role} • ` : ''}
                        {selectedProject.category === 'featured' ? '★ Featured Lead' : selectedProject.category === 'personal' ? 'Personal Project' : 'Group Project'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => openProjectModal(null)}
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 [.light_&]:bg-slate-100 hover:bg-white/20 [.light_&]:hover:bg-slate-200 rounded-lg flex items-center justify-center text-white [.light_&]:text-slate-800 transition-colors text-lg sm:text-xl shrink-0 cursor-pointer"
                  >
                    ×
                  </button>
                </div>

                {/* Modal Tabs */}
                <div className="shrink-0 flex border-b border-white/10">
                  {['overview', 'screenshots', 'code'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3.5 sm:px-6 py-2.5 sm:py-4 text-xs sm:text-sm font-medium capitalize transition-colors ${
                        activeTab === tab
                          ? 'text-primary border-b-2 border-primary font-semibold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab === 'screenshots' ? 'Screenshots' : tab === 'code' ? 'Code Snippets' : 'Overview'}
                    </button>
                  ))}
                </div>

                {/* Modal Content */}
                <div data-lenis-prevent className="flex-1 min-h-0 p-4 sm:p-6 overflow-y-auto no-scrollbar">
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <p className="text-slate-300 leading-relaxed">{selectedProject.description}</p>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-3">Key Features & Architecture</h4>
                        <div className="grid md:grid-cols-2 gap-3">
                          {selectedProject.features.map((feature: string, index: number) => (
                            <div key={index} className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/5">
                              <span className="text-primary mt-0.5">▹</span>
                              <span className="text-slate-300 text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-white mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tech.map((tech: string, index: number) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 bg-primary/10 border border-primary/30 rounded-lg text-primary text-xs font-mono font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'screenshots' && (
                    <div className="space-y-6">
                      {/* Screenshot Gallery */}
                      <div className="relative">
                        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl overflow-hidden">
                          <img
                            src={selectedProject.screenshots?.[currentScreenshot] || selectedProject.image}
                            alt={`${selectedProject.title} screenshot ${currentScreenshot + 1}`}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        
                        {/* Screenshot Navigation */}
                        <div className="flex items-center justify-between mt-4">
                          <button
                            onClick={() => setCurrentScreenshot(Math.max(0, currentScreenshot - 1))}
                            className="flex items-center gap-2 px-4 py-2 bg-white/10 [.light_&]:bg-slate-100 hover:bg-white/20 [.light_&]:hover:bg-slate-200 rounded-lg text-white [.light_&]:text-slate-800 transition-colors disabled:opacity-40"
                            disabled={currentScreenshot === 0}
                          >
                            <ChevronLeft size={16} />
                            Previous
                          </button>
                          
                          <div className="flex gap-2">
                            {[0, 1, 2].map((index) => (
                              <button
                                key={index}
                                onClick={() => setCurrentScreenshot(index)}
                                className={`w-3 h-3 rounded-full transition-colors ${
                                  currentScreenshot === index ? 'bg-primary [.light_&]:bg-teal-600' : 'bg-white/30 [.light_&]:bg-slate-300'
                                }`}
                              />
                            ))}
                          </div>
                          
                          <button
                            onClick={() => setCurrentScreenshot(Math.min(2, currentScreenshot + 1))}
                            className="flex items-center gap-2 px-4 py-2 bg-white/10 [.light_&]:bg-slate-100 hover:bg-white/20 [.light_&]:hover:bg-slate-200 rounded-lg text-white [.light_&]:text-slate-800 transition-colors disabled:opacity-40"
                            disabled={currentScreenshot === 2}
                          >
                            Next
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'code' && (
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                          <Code size={20} />
                          Code Implementation
                        </h4>
                        <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto">
                          <pre className="text-sm text-slate-300">
                            <code>{selectedProject.codeSnippet}</code>
                          </pre>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 bg-white/5 rounded-xl">
                          <h5 className="font-semibold text-white mb-2">Architecture</h5>
                          <p className="text-slate-400 text-sm">Modern component-based architecture with clean separation of concerns</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl">
                          <h5 className="font-semibold text-white mb-2">Performance</h5>
                          <p className="text-slate-400 text-sm">Optimized for speed with lazy loading and efficient state management</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5 border-t border-white/10">
                  <div className="flex gap-3">
                    <motion.a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 [.light_&]:bg-slate-900 hover:bg-white/20 [.light_&]:hover:bg-teal-600 rounded-lg text-white text-white-keep transition-colors"
                    >
                      <Github size={16} />
                      View Code
                    </motion.a>
                    {selectedProject.live !== '#' && (
                      <motion.a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2 px-4 py-2 bg-primary [.light_&]:bg-gradient-to-r [.light_&]:from-teal-600 [.light_&]:to-emerald-500 hover:bg-primary/80 rounded-lg text-black [.light_&]:text-white transition-colors font-semibold"
                      >
                        <Play size={16} />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const url = new URL(window.location.href)
                        url.searchParams.set('project', toProjectSlug(selectedProject.title))
                        navigator.clipboard?.writeText(url.toString())
                        setCopiedProjectLink(true)
                        setTimeout(() => setCopiedProjectLink(false), 1800)
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 [.light_&]:bg-slate-100 hover:bg-white/20 [.light_&]:hover:bg-slate-200 rounded-lg text-white [.light_&]:text-slate-800 transition-colors text-sm cursor-pointer"
                    >
                      {copiedProjectLink ? <Check size={15} className="text-emerald-400" /> : <Share2 size={15} />}
                      <span>{copiedProjectLink ? 'Copied!' : 'Copy Link'}</span>
                    </button>
                    <button
                      onClick={() => openProjectModal(null)}
                      className="px-4 py-2 bg-white/10 [.light_&]:bg-slate-100 hover:bg-white/20 [.light_&]:hover:bg-slate-200 rounded-lg text-white [.light_&]:text-slate-800 transition-colors cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Projects
