import { motion } from 'framer-motion'
import AnimatedSectionHeader from './AnimatedSectionHeader'
import { Code, Laptop, Trophy, Wrench, Star } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code size={28} />,
      title: 'Programming Languages',
      description: 'Proficient in modern programming languages with strong problem-solving abilities.',
      skills: [
        { name: 'TypeScript', level: 90, category: 'Advanced' },
        { name: 'JavaScript (ES6+)', level: 92, category: 'Expert' },
        { name: 'HTML5 & CSS3', level: 95, category: 'Expert' },
        { name: 'Java', level: 75, category: 'Intermediate' },
        { name: 'C#', level: 70, category: 'Intermediate' },
        { name: 'Python', level: 72, category: 'Intermediate' }
      ]
    },
    {
      icon: <Laptop size={28} />,
      title: 'Frameworks & Modern UI',
      description: 'Experience with cutting-edge frontend architecture, animation engines, and state systems.',
      skills: [
        { name: 'Next.js 15 & React 19', level: 92, category: 'Expert' },
        { name: 'Tailwind CSS & Design Systems', level: 92, category: 'Expert' },
        { name: 'Framer Motion & GSAP', level: 88, category: 'Advanced' },
        { name: 'Zustand & TanStack Query', level: 85, category: 'Advanced' },
        { name: 'Dexie.js (IndexedDB)', level: 82, category: 'Advanced' },
        { name: 'Node.js & Express', level: 75, category: 'Intermediate' }
      ]
    },
    {
      icon: <Trophy size={28} />,
      title: 'Sports & Leadership',
      description: 'Active in sports with strong leadership and strategic thinking abilities.',
      skills: [
        { name: 'Cricket', level: 85, category: 'Advanced' },
        { name: 'Baseball', level: 80, category: 'Advanced' },
        { name: 'Team Leadership', level: 88, category: 'Advanced' },
        { name: 'Strategic Thinking', level: 90, category: 'Advanced' },
        { name: 'Problem Solving', level: 92, category: 'Expert' },
        { name: 'Communication', level: 85, category: 'Advanced' },
        { name: 'Time Management', level: 88, category: 'Advanced' },
        { name: 'Adaptability', level: 90, category: 'Advanced' }
      ]
    },
    {
      icon: <Wrench size={28} />,
      title: 'Tools & Learning',
      description: 'Experienced with development tools and committed to continuous learning.',
      skills: [
        { name: 'Git', level: 85, category: 'Advanced' },
        { name: 'VS Code', level: 95, category: 'Expert' },
        { name: 'Figma', level: 75, category: 'Intermediate' },
        { name: 'English Knowledge', level: 90, category: 'Advanced' },
        { name: 'Self-Learning', level: 95, category: 'Expert' },
        { name: 'AI Handling', level: 80, category: 'Advanced' }
      ]
    }
  ]

  const getStarRating = (level: number) => {
    if (level >= 90) return 5
    if (level >= 80) return 4
    if (level >= 70) return 3
    if (level >= 60) return 2
    return 1
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Expert': return 'text-green-400 [.light_&]:text-emerald-700 bg-green-400/20 [.light_&]:bg-emerald-100 border-green-400/30 [.light_&]:border-emerald-300'
      case 'Advanced': return 'text-blue-400 [.light_&]:text-sky-700 bg-blue-400/20 [.light_&]:bg-sky-100 border-blue-400/30 [.light_&]:border-sky-300'
      case 'Intermediate': return 'text-yellow-400 [.light_&]:text-amber-700 bg-yellow-400/20 [.light_&]:bg-amber-100 border-yellow-400/30 [.light_&]:border-amber-300'
      default: return 'text-slate-400 [.light_&]:text-slate-700 bg-slate-400/20 [.light_&]:bg-slate-100 border-slate-400/30 [.light_&]:border-slate-300'
    }
  }

  return (
    <section id="skills" className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <AnimatedSectionHeader className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-2 shadow-[0_0_15px_rgba(0,245,212,0.15)]">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs uppercase tracking-[0.22em] font-display font-semibold text-primary">
              Core Technical Competencies
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight text-white leading-tight">
            Skills &amp; <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-display leading-relaxed">
            A comprehensive inventory of modern languages, frontend frameworks, backend runtimes, cloud platforms, and engineering toolsets.
          </p>
        </AnimatedSectionHeader>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="surface-card overflow-hidden"
            >
              <div className="p-6 border-b border-white/10 [.light_&]:border-sky-200/70 bg-gradient-to-r from-white/5 [.light_&]:from-sky-100/70 [.light_&]:via-teal-50/50 to-transparent">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 [.light_&]:bg-gradient-to-br [.light_&]:from-teal-500/20 [.light_&]:to-sky-500/20 text-primary [.light_&]:border [.light_&]:border-teal-400/30">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold text-slate-100">{category.title}</h3>
                    <p className="text-slate-400">{category.description}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                {category.skills.map((skill, j) => (
                  <motion.div
                    key={j}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + j * 0.05 }}
                    className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 p-3 bg-white/5 [.light_&]:bg-white/65 rounded-xl hover:bg-white/10 [.light_&]:hover:bg-sky-50/90 [.light_&]:border [.light_&]:border-sky-200/60 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[150px]">
                      <span className="text-slate-200 [.light_&]:text-slate-900 font-medium text-xs sm:text-sm">{skill.name}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium border ${getCategoryColor(skill.category)}`}>
                        {skill.category}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                      {/* Star Rating */}
                      <div className="hidden sm:flex items-center gap-1">
                        {[...Array(5)].map((_, starIndex) => (
                          <Star
                            key={starIndex}
                            size={13}
                            className={`${
                              starIndex < getStarRating(skill.level)
                                ? 'text-primary fill-primary'
                                : 'text-slate-600'
                            }`}
                          />
                        ))}
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-16 sm:w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 + j * 0.05 + 0.3, duration: 0.8 }}
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        />
                      </div>
                      
                      {/* Percentage */}
                      <span className="text-primary font-semibold text-xs sm:text-sm w-8 sm:w-10 text-right">
                        {skill.level}%
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
