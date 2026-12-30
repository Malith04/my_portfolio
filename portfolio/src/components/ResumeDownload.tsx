import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { Download, FileText, Eye, Share2, MapPin, Mail, Phone } from 'lucide-react'

interface ResumeDownloadProps {
  variant?: 'compact' | 'full'
}

const ResumeDownload = ({ variant = 'compact' }: ResumeDownloadProps) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const resumeData = {
    personalInfo: {
      name: "Malith Rajamanthri",
      title: "Full Stack Software Engineer | Ex-Intern @ Innovior",
      email: "malithrajamanthri@gmail.com",
      phone: "+94 76 742 1844",
      location: "Kandy, Sri Lanka",
      website: "https://malithraja.netlify.app",
      linkedin: "https://www.linkedin.com/in/hashintha-malith-794823361",
      github: "https://github.com/Malith04"
    },
    summary: "Software Engineering undergraduate with hands-on experience in frontend and full-stack web application development using React.JS, Next.JS, Firebase, JavaScript, and REST API integration. Experienced in building scalable Progressive Web Applications (PWAs), cloud-connected dashboards, machine learning and IoT integrated smart monitoring systems. Currently working as an Intern Software Engineer, contributing to modern software engineering teams and building industry experience.",
    experience: [
      {
        title: "Full Stack Developer Intern",
        company: "Innovior (Pvt) Ltd",
        period: "May 2026 – November 2026",
        responsibilities: [
          "Contributed to full-stack software development projects and worked on real-world applications.",
          "Developed frontend applications using Next.js and backend services using Nest.JS.",
          "Worked with MongoDB for database operations and AWS S3 for cloud storage solutions.",
          "Developed and integrated RESTful APIs for application functionality.",
          "Created UI/UX designs and prototypes using Figma."
        ]
      }
    ],
    education: [
      {
        degree: "BSc (Hons) Computer Science (Reading)",
        institution: "National Institute of Business Management, Kandy",
        period: "Present",
        status: "Reading"
      },
      {
        degree: "Higher National Diploma in Software Engineering",
        institution: "National Institute of Business Management, Kandy",
        period: "2025 - 2026",
        status: "Higher National Diploma"
      },
      {
        degree: "Diploma in Software Engineering",
        institution: "National Institute of Business Management, Kandy",
        period: "2024 - 2025",
        status: "Diploma"
      },
      {
        degree: "Secondary Education",
        institution: "Dharmaraja College, Kandy",
        period: "Alumnus",
        status: "Completed"
      }
    ],
    projects: [
      {
        name: "ImpactEcho – Verified Social Impact & Volunteering Platform",
        tech: "Next.js, React, TypeScript, Tailwind CSS, Nest.js, PostgreSQL, Prisma, Python, FastAPI, Zustand, TanStack Query, Socket.IO, Dexie.js",
        description: "Developed responsive social platform interfaces using Next.js, React, TypeScript and Tailwind CSS, focused on real-world volunteering and community engagement. Implemented secure backend services with JWT authentication, 2FA, role-based access control, real-time WebSockets, and an AI-powered content moderation microservice using Python and FastAPI. Developed backend services using Nest.js, TypeScript, PostgreSQL and Prisma implementing REST APIs, authentication, real-time messaging, campaign management, and verified volunteer attendance. Implemented frontend state management, API integration, real-time interaction support, and offline caching using Zustand, TanStack Query, Socket.IO and Dexie.js."
      },
      {
        name: "SoundWave – Full-Stack Music Streaming Progressive Web Application",
        tech: "React, Firebase, Tailwind CSS, Howler.js, iTunes API, Jamendo API, YouTube Data API v3",
        description: "Developed Spotify-inspired Progressive Web App using React, Firebase, Tailwind CSS, and Howler.js. Integrated iTunes API, Jamendo API, YouTube Data API v3, and lyrics APIs. Implemented equalizer controls, spatial audio, create playlist, Music for mood fixing. Designed admin dashboard for managing users, songs, analytics, and uploads. Built recommendation engine using listening behaviour and genre-based scoring."
      },
      {
        name: "AgroSmart 2.0 – AR-Based Smart Agriculture Monitoring and Visualization Platform",
        tech: "Interactive Real-Time Visualization Dashboards, IoT, AR Visualization",
        description: "Enhanced AgroSmart using interactive real-time visualization dashboards. Designed data-driven monitoring interfaces for environmental condition tracking. Integrated analytics-based crop recommendation modules. Improved usability using advanced visualization techniques."
      }
    ],
    skills: {
      programming: ["JavaScript", "Java", "Python", "PHP", "C/C#"],
      frontend: ["React.js", "Next.js", "Node.js", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
      backend: ["Node.js", "Nest.js", "Firebase", "REST APIs", "AWS S3"],
      databases: ["MySQL", "MongoDB", "Firebase"],
      tools: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Android Studio", "Netlify", "Figma"]
    },
    competencies: [
      "Frontend & Full-Stack Web Application Development",
      "Progressive Web Applications (PWAs)",
      "RESTful API Development & Integration",
      "Cloud-Connected Dashboards & AWS S3 Storage",
      "Machine Learning & IoT Integrated Smart Systems",
      "UI/UX Design & Prototyping (Figma)",
      "Database Operations (MongoDB, MySQL, Firebase)",
      "Real-Time WebSockets & Audio Processing"
    ],
    activities: [
      "Member of Cricket Team - NIBM",
      "U15 Cricket – Dharmaraja College Kandy",
      "U19 Baseball – Dharmaraja College Kandy",
      "Organizing Team – Robotics Events, CYBOTS, Gaming Events"
    ],
    reference: {
      name: "Mrs. H. M. D. S. Abeywardhana",
      role: "Lecturer, NIBM Kandy",
      phone: "+94 76 975 8124"
    }
  }

  const downloadResume = (format: 'pdf' | 'docx') => {
    if (format === 'pdf') {
      const link = document.createElement('a')
      link.href = '/Malith_Rajamanthri_CV.pdf'
      link.download = 'Malith_Rajamanthri_CV.pdf'
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      return
    }

    // Create a downloadable resume content
    const resumeContent = generateResumeContent()
      // For DOCX, create a downloadable HTML file that can be opened in Word
      const blob = new Blob([resumeContent], { type: 'application/msword' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `Malith_Rajamanthri_Resume.${format}`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }

  const generateResumeContent = () => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Malith Rajamanthri - Resume</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; margin: 40px; color: #333; }
        .header { text-align: center; border-bottom: 2px solid #4DD0E1; padding-bottom: 20px; margin-bottom: 30px; }
        .header h1 { margin: 0; font-size: 28px; color: #2c3e50; }
        .header .title { font-size: 18px; color: #4DD0E1; margin: 5px 0; }
        .contact-info { font-size: 14px; color: #666; }
        .section { margin-bottom: 25px; }
        .section h2 { color: #4DD0E1; border-bottom: 1px solid #4DD0E1; padding-bottom: 5px; margin-bottom: 15px; }
        .experience-item, .education-item, .project-item { margin-bottom: 15px; }
        .experience-item h3, .project-item h3 { margin: 0; color: #2c3e50; }
        .experience-item .company, .education-item .institution { color: #4DD0E1; font-weight: bold; }
        .experience-item .period, .education-item .period { color: #666; font-style: italic; }
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; }
        .skill-category h4 { margin: 0 0 8px 0; color: #2c3e50; }
        .skill-tags { display: flex; flex-wrap: wrap; gap: 5px; }
        .skill-tag { background: #f0f9ff; color: #4DD0E1; padding: 3px 8px; border-radius: 12px; font-size: 12px; }
        .competencies ul, .activities ul { list-style-type: none; padding: 0; }
        .competencies li, .activities li { padding: 5px 0; border-left: 3px solid #4DD0E1; padding-left: 15px; margin-bottom: 8px; }
        @media print { body { margin: 20px; } }
    </style>
</head>
<body>
    <div class="header">
        <h1>${resumeData.personalInfo.name}</h1>
        <div class="title">${resumeData.personalInfo.title}</div>
        <div class="contact-info">
            ${resumeData.personalInfo.location} | ${resumeData.personalInfo.phone} | ${resumeData.personalInfo.email}<br>
            LinkedIn: ${resumeData.personalInfo.linkedin}<br>
            GitHub: ${resumeData.personalInfo.github} | Portfolio: ${resumeData.personalInfo.website}
        </div>
    </div>

    <div class="section">
        <h2>PROFESSIONAL SUMMARY</h2>
        <p>${resumeData.summary}</p>
    </div>

    <div class="section">
        <h2>PROFESSIONAL EXPERIENCE</h2>
        ${resumeData.experience.map(exp => `
            <div class="experience-item">
                <h3>${exp.title} - <span class="company">${exp.company}</span></h3>
                <div class="period">${exp.period}</div>
                <ul>
                    ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
                </ul>
            </div>
        `).join('')}
    </div>

    <div class="section">
        <h2>CORE COMPETENCIES</h2>
        <div class="competencies">
            <ul>
                ${resumeData.competencies.map(comp => `<li>${comp}</li>`).join('')}
            </ul>
        </div>
    </div>

    <div class="section">
        <h2>TECHNICAL SKILLS</h2>
        <div class="skills-grid">
            <div class="skill-category">
                <h4>Programming</h4>
                <div class="skill-tags">
                    ${resumeData.skills.programming.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            <div class="skill-category">
                <h4>Frontend</h4>
                <div class="skill-tags">
                    ${resumeData.skills.frontend.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            <div class="skill-category">
                <h4>Backend & Cloud</h4>
                <div class="skill-tags">
                    ${resumeData.skills.backend.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            <div class="skill-category">
                <h4>Databases</h4>
                <div class="skill-tags">
                    ${resumeData.skills.databases.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            <div class="skill-category">
                <h4>Tools</h4>
                <div class="skill-tags">
                    ${resumeData.skills.tools.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>PROJECTS</h2>
        ${resumeData.projects.map(project => `
            <div class="project-item">
                <h3>${project.name}</h3>
                <div class="company">${project.tech}</div>
                <p>${project.description}</p>
            </div>
        `).join('')}
    </div>

    <div class="section">
        <h2>EDUCATION</h2>
        ${resumeData.education.map(edu => `
            <div class="education-item">
                <h3>${edu.degree}</h3>
                <div class="institution">${edu.institution}</div>
                <div class="period">${edu.period} • ${edu.status}</div>
            </div>
        `).join('')}
    </div>

    <div class="section">
        <h2>EXTRA-CURRICULAR ACTIVITIES</h2>
        <div class="activities">
            <ul>
                ${resumeData.activities.map(activity => `<li>${activity}</li>`).join('')}
            </ul>
        </div>
    </div>

    <div class="section">
        <h2>REFERENCES</h2>
        <div class="education-item">
            <h3>${resumeData.reference.name}</h3>
            <div class="institution">${resumeData.reference.role}</div>
            <div class="period">${resumeData.reference.phone}</div>
        </div>
    </div>
</body>
</html>
    `
  }

  const shareResume = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Malith Rajamanthri - Resume',
          text: 'Check out my resume and portfolio',
          url: window.location.href
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Portfolio link copied to clipboard!')
    }
  }

  return (
    <div className="space-y-4">
      {variant === 'compact' ? (
        <div className="flex flex-wrap items-center gap-2.5">
          <motion.button
            onClick={() => setIsPreviewOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 [.light_&]:border-sky-300 bg-white/5 [.light_&]:bg-white/90 hover:bg-white/10 [.light_&]:hover:bg-sky-50 hover:border-primary/50 [.light_&]:hover:border-teal-500 text-xs font-display font-medium text-slate-300 [.light_&]:text-slate-800 hover:text-white [.light_&]:hover:text-teal-700 transition-all shadow-md cursor-pointer"
          >
            <Eye size={13} className="text-primary" />
            <span>View CV &amp; Resume</span>
          </motion.button>

          <motion.button
            onClick={() => downloadResume('pdf')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-primary/30 [.light_&]:border-transparent bg-primary/10 [.light_&]:bg-gradient-to-r [.light_&]:from-teal-600 [.light_&]:to-emerald-600 hover:bg-primary/20 [.light_&]:hover:from-teal-500 [.light_&]:hover:to-emerald-500 text-xs font-display font-semibold text-primary [.light_&]:!text-white transition-all shadow-sm cursor-pointer"
            title="Download PDF"
          >
            <Download size={13} className="[.light_&]:!text-white" />
            <span className="[.light_&]:!text-white">PDF</span>
          </motion.button>
        </div>
      ) : (
        /* Download Buttons */
        <div className="flex flex-wrap gap-4 justify-center">
          <motion.button
            onClick={() => downloadResume('pdf')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary to-accent [.light_&]:from-teal-600 [.light_&]:to-sky-600 rounded-xl font-semibold text-ink [.light_&]:text-white shadow-lg hover:shadow-xl transition-all"
          >
            <Download size={20} />
            <span>Download PDF</span>
          </motion.button>

          <motion.button
            onClick={() => downloadResume('docx')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-6 py-3 bg-white/10 [.light_&]:bg-white/90 hover:bg-white/20 [.light_&]:hover:bg-sky-50 border border-white/20 [.light_&]:border-sky-200 rounded-xl font-semibold text-white [.light_&]:text-slate-800 transition-all shadow-sm"
          >
            <FileText size={20} />
            <span>Download DOCX</span>
          </motion.button>

          <motion.button
            onClick={() => setIsPreviewOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-6 py-3 bg-white/10 [.light_&]:bg-white/90 hover:bg-white/20 [.light_&]:hover:bg-sky-50 border border-white/20 [.light_&]:border-sky-200 rounded-xl font-semibold text-white [.light_&]:text-slate-800 transition-all shadow-sm"
          >
            <Eye size={20} />
            <span>Preview</span>
          </motion.button>

          <motion.button
            onClick={shareResume}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-6 py-3 bg-white/10 [.light_&]:bg-white/90 hover:bg-white/20 [.light_&]:hover:bg-sky-50 border border-white/20 [.light_&]:border-sky-200 rounded-xl font-semibold text-white [.light_&]:text-slate-800 transition-all shadow-sm"
          >
            <Share2 size={20} />
            <span>Share</span>
          </motion.button>
        </div>
      )}

      {/* Resume Preview Modal — Futuristic Executive CV Viewer (Portaled above Navbar) */}
      {isPreviewOpen &&
        typeof document !== 'undefined' &&
        createPortal(
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-[999] flex items-center justify-center p-2.5 sm:p-5"
          onClick={() => setIsPreviewOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 18 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_45px_rgba(0,245,212,0.12)] border border-white/15 bg-[#060b18] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Laser Gradient Conduit */}
            <div className="h-[2.5px] w-full bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#00FF87] shrink-0" />

            {/* Futuristic Modal Chrome Header */}
            <div className="px-5 sm:px-7 py-3.5 bg-[#060b18] border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#00F5D4]/15 border border-[#00F5D4]/35 flex items-center justify-center text-[#00F5D4] shrink-0">
                  <FileText size={16} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm sm:text-base font-display font-semibold text-white text-white-keep truncate">
                      Curriculum Vitae
                    </h2>
                    <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[10px] font-mono text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      ATS READY
                    </span>
                  </div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">
                    MALITH RAJAMANTHRI // UPDATED 2026
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                aria-label="Close resume preview"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0 text-sm"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Executive CV Sheet */}
            <div
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-6 bg-slate-900/95 no-scrollbar"
            >
              <div className="bg-white text-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-200/80">
                {/* Executive Dark Identity Banner */}
                <div className="relative p-6 sm:p-8 bg-gradient-to-br from-slate-950 via-[#0a1224] to-slate-900 text-white overflow-hidden">
                  <div
                    className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle, rgba(0,245,212,0.18) 0%, transparent 70%)'
                    }}
                  />
                  <div
                    className="absolute -bottom-24 -left-16 w-56 h-56 rounded-full pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle, rgba(56,189,248,0.14) 0%, transparent 70%)'
                    }}
                  />

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#00F5D4] mb-1.5">
                        // Software Engineer Profile
                      </p>
                      <h1 className="text-2xl sm:text-4xl font-display font-bold tracking-tight text-white text-white-keep">
                        {resumeData.personalInfo.name}
                      </h1>
                      <p className="text-sm sm:text-base text-slate-300 font-display mt-1">
                        {resumeData.personalInfo.title}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-200">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                        <MapPin size={12} className="text-[#00F5D4]" />
                        {resumeData.personalInfo.location}
                      </span>
                      <a
                        href={`tel:${resumeData.personalInfo.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition-colors"
                      >
                        <Phone size={12} className="text-[#00F5D4]" />
                        {resumeData.personalInfo.phone}
                      </a>
                    </div>
                  </div>

                  {/* Clickable Contact Links Strip */}
                  <div className="relative z-10 flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/10 text-[11px] font-display">
                    <a
                      href={`mailto:${resumeData.personalInfo.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.07] hover:bg-[#00F5D4]/20 border border-white/10 hover:border-[#00F5D4]/40 text-slate-200 transition-colors"
                    >
                      <Mail size={12} className="text-[#00F5D4]" />
                      {resumeData.personalInfo.email}
                    </a>
                    <a
                      href={resumeData.personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.07] hover:bg-[#38BDF8]/20 border border-white/10 hover:border-[#38BDF8]/40 text-slate-200 transition-colors"
                    >
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={resumeData.personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.07] hover:bg-[#00FF87]/20 border border-white/10 hover:border-[#00FF87]/40 text-slate-200 transition-colors"
                    >
                      <span>GitHub</span>
                    </a>
                    <a
                      href={resumeData.personalInfo.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.07] hover:bg-white/20 border border-white/10 text-slate-200 transition-colors"
                    >
                      <span>Portfolio</span>
                    </a>
                  </div>
                </div>

                {/* Standard Executive Body */}
                <div className="p-5 sm:p-8 space-y-7 bg-white text-slate-800">
                  {/* 01 Professional Summary */}
                  <section>
                    <div className="flex items-center gap-2.5 pb-2 mb-3 border-b border-slate-200">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                        01
                      </span>
                      <h3 className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-slate-900">
                        Professional Summary
                      </h3>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-display">
                      {resumeData.summary}
                    </p>
                  </section>

                  {/* 02 Professional Experience */}
                  <section>
                    <div className="flex items-center gap-2.5 pb-2 mb-4 border-b border-slate-200">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                        02
                      </span>
                      <h3 className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-slate-900">
                        Professional Experience
                      </h3>
                    </div>
                    <div className="space-y-5">
                      {resumeData.experience.map((exp, index) => (
                        <div key={index} className="relative pl-5 border-l-2 border-teal-500/50">
                          <span className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-teal-600 ring-4 ring-teal-50" />
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display font-bold text-sm sm:text-base text-slate-900">
                              {exp.title}
                            </h4>
                            <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                              {exp.period}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-display font-semibold text-teal-700 mt-0.5 mb-2">
                            {exp.company}
                          </p>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                            {exp.responsibilities.map((resp, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-2 leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 03 Core Competencies */}
                  <section>
                    <div className="flex items-center gap-2.5 pb-2 mb-3 border-b border-slate-200">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                        03
                      </span>
                      <h3 className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-slate-900">
                        Core Competencies
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {resumeData.competencies.map((competency, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
                          <span>{competency}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 04 Technical Skills */}
                  <section>
                    <div className="flex items-center gap-2.5 pb-2 mb-3 border-b border-slate-200">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                        04
                      </span>
                      <h3 className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-slate-900">
                        Technical Skills
                      </h3>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {[
                        { title: 'Programming', items: resumeData.skills.programming },
                        { title: 'Frontend', items: resumeData.skills.frontend },
                        { title: 'Backend & Cloud', items: resumeData.skills.backend },
                        { title: 'Databases', items: resumeData.skills.databases },
                        { title: 'Tools & Workflow', items: resumeData.skills.tools }
                      ].map((group) => (
                        <div
                          key={group.title}
                          className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80"
                        >
                          <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                            {group.title}
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-xs font-medium text-slate-800"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 05 Key Projects */}
                  <section>
                    <div className="flex items-center gap-2.5 pb-2 mb-3 border-b border-slate-200">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                        05
                      </span>
                      <h3 className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-slate-900">
                        Key Projects
                      </h3>
                    </div>
                    <div className="grid gap-3">
                      {resumeData.projects.map((project, index) => (
                        <div
                          key={index}
                          className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 hover:border-teal-300 transition-colors"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <h4 className="font-display font-bold text-sm sm:text-base text-slate-900">
                              {project.name}
                            </h4>
                            <span className="text-[10px] font-mono text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
                              {project.tech}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 06 Education */}
                  <section>
                    <div className="flex items-center gap-2.5 pb-2 mb-4 border-b border-slate-200">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                        06
                      </span>
                      <h3 className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-slate-900">
                        Education
                      </h3>
                    </div>
                    <div className="space-y-4">
                      {resumeData.education.map((edu, index) => (
                        <div key={index} className="relative pl-5 border-l-2 border-sky-500/45">
                          <span className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-sky-600 ring-4 ring-sky-50" />
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display font-bold text-sm text-slate-900">
                              {edu.degree}
                            </h4>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                              {edu.period}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600">{edu.institution}</p>
                          <p className="text-[11px] font-mono text-teal-700 mt-0.5">{edu.status}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 07 Extra-Curricular & 08 References */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <section>
                      <div className="flex items-center gap-2.5 pb-2 mb-3 border-b border-slate-200">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                          07
                        </span>
                        <h3 className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-slate-900">
                          Extra-Curricular
                        </h3>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                        {resumeData.activities.map((activity, index) => (
                          <li key={index} className="flex items-start gap-2 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section>
                      <div className="flex items-center gap-2.5 pb-2 mb-3 border-b border-slate-200">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                          08
                        </span>
                        <h3 className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-slate-900">
                          Reference
                        </h3>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <h4 className="font-display font-bold text-sm text-slate-900">
                          {resumeData.reference.name}
                        </h4>
                        <p className="text-xs text-slate-600 mt-0.5">{resumeData.reference.role}</p>
                        <p className="text-xs font-mono text-teal-700 mt-1.5">
                          {resumeData.reference.phone}
                        </p>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>

            {/* Futuristic Action Footer */}
            <div className="px-5 sm:px-7 py-4 bg-[#060b18] border-t border-white/10 shrink-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="hidden sm:inline text-[11px] font-mono text-slate-400">
                  Ready to share • Standard ATS-friendly export
                </span>
                <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-end">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => downloadResume('pdf')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#00FF87] text-slate-950 font-display font-semibold text-xs sm:text-sm shadow-[0_0_24px_rgba(0,245,212,0.28)] cursor-pointer"
                  >
                    <Download size={15} />
                    <span>Download PDF</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => downloadResume('docx')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-white-keep font-display font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    <FileText size={15} />
                    <span>Download DOCX</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>,
        document.body
      )}
    </div>
  )
}

export default ResumeDownload