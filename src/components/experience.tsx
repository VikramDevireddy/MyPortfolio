"use client"

import { useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

type ExperienceItem = {
  year: string
  company: string
  role: string
  focus: string
  description: string
  technologies: string[]
  isCurrent?: boolean
}

const experiences: ExperienceItem[] = [
  {
    year: "2026 — Present",
    company: "WOW Light Signal",
    role: "Freelance Developer & Assistant Technical Trainer",
    focus: "Building + Teaching",
    description: "Building digital experiences and contributing to hands-on AI workshops, technical training, and student-focused projects.",
    technologies: ["Web Development", "AI", "Technical Training", "Workshops"],
    isCurrent: true,
  },
  {
    year: "2025",
    company: "NARL",
    role: "Machine Learning Research Intern",
    focus: "AI / Research",
    description: "Researched AI/ML-based space-object detection and mapping using MST radar, gaining hands-on experience in real-time radar signal processing and applications.",
    technologies: ["Python", "Machine Learning", "Research", "Radar Data Processing"],
  },
  {
    year: "2025",
    company: "iPixelZen",
    role: "Web Developer Intern",
    focus: "Web Development",
    description: "Built scalable, user-friendly CRM interfaces with React.js and Tailwind, integrating REST APIs and responsive, maintainable designs.",
    technologies: ["React.js", "Tailwind CSS", "REST APIs", "Backend Integration"],
  },
  {
    year: "2023",
    company: "XGENIE Soft",
    role: "Industrial Trainee",
    focus: "Frontend",
    description: "Gained frontend experience with React and Python, worked on real-world projects, and contributed to developing the company website in React.",
    technologies: ["JavaScript", "React.js", "Frontend Development", "SEO"],
  }
]

export default function Experience() {
  const scrollRef = useRef<HTMLDivElement>(null)

  // Wheel to horizontal scroll mapping
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return
      const isScrollable = el.scrollWidth > el.clientWidth
      if (!isScrollable) return

      const isAtLeft = el.scrollLeft === 0
      const isAtRight = Math.abs(el.scrollWidth - el.clientWidth - el.scrollLeft) < 1

      if (isAtLeft && e.deltaY < 0) return
      if (isAtRight && e.deltaY > 0) return

      e.preventDefault()
      el.scrollLeft += e.deltaY * 0.7
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const scrollLeftBtn = () => scrollRef.current?.scrollBy({ left: -320, behavior: 'smooth' })
  const scrollRightBtn = () => scrollRef.current?.scrollBy({ left: 320, behavior: 'smooth' })

  return (
    <section id="experience" className="min-h-[70vh] py-16 md:py-24 bg-background flex flex-col justify-center relative overflow-hidden text-foreground">

      {/* Header Container */}
      <div className="container mx-auto px-4 md:px-8 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-20">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary uppercase text-[10px] md:text-xs font-bold tracking-widest rounded-full mb-4"
          >
            Experience
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-foreground mb-2 md:mb-4"
          >
            Where I've Worked
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm md:text-base text-muted-foreground max-w-2xl"
          >
            Frontend internships, an ML research stint, and freelance work — in that order.
          </motion.p>
        </div>

        {/* Arrow Navigation Tools */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="hidden md:flex gap-3"
        >
          <button onClick={scrollLeftBtn} aria-label="Scroll left" className="p-3 rounded-full bg-card border border-border hover:bg-primary/20 hover:border-primary/50 transition-colors shadow-sm">
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button onClick={scrollRightBtn} aria-label="Scroll right" className="p-3 rounded-full bg-card border border-border hover:bg-primary/20 hover:border-primary/50 transition-colors shadow-sm">
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        </motion.div>
      </div>

      {/* Main Timeline Sequence Container */}
      <div className="relative w-full mt-10 md:mt-0">
        <div
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 pt-6 pb-12 px-4 sm:px-8 md:px-[max(2rem,calc((100vw-1200px)/2))] lg:px-[max(4rem,calc((100vw-1280px)/2))] scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {experiences.map((exp, i) => {
            // Alternate rhythm for desktop view
            const isTop = i % 2 === 0

            return (
              <div key={exp.company} className="relative shrink-0 snap-center w-[290px] lg:w-[320px] flex flex-col md:block md:h-[480px] group transition-all">

                {/* Interactive Node & Track Segment */}
                <div className="flex items-center relative h-12 md:absolute md:top-1/2 md:left-0 md:right-0 md:-translate-y-1/2 md:h-auto z-10 w-full mb-2 md:mb-0">

                  {/* Track Segment (Draws toward the next timeline entity) */}
                  {i !== experiences.length - 1 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: i * 0.15 + 0.2, ease: "easeInOut" }}
                      className="origin-left absolute top-1/2 left-[23px] md:left-1/2 w-[calc(100%+1.5rem)] h-[2px] bg-border/60 -translate-y-1/2 z-0 md:group-hover:bg-primary/50 transition-colors duration-500"
                    />
                  )}

                  {/* Center Node Dot */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: exp.isCurrent ? 1.25 : 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: i * 0.15 }}
                    className={`w-[14px] h-[14px] rounded-full border-[2.5px] ${exp.isCurrent ? 'border-primary bg-background' : 'border-primary bg-background'} relative z-10 transition-transform duration-300 md:group-hover:scale-[1.6] md:group-hover:bg-primary shadow-[0_0_12px_rgba(var(--primary),0.3)] ml-4 md:ml-auto md:mx-auto`}
                  />

                  {/* Ping Animation for Current Job */}
                  {exp.isCurrent && (
                    <div className="absolute top-1/2 left-[1.35rem] md:left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-primary/20 animate-ping z-0 pointer-events-none" />
                  )}

                  {/* Embedded Focus Labels (Mobile) */}
                  <span className="md:hidden ml-4 text-[10px] uppercase font-bold tracking-widest text-primary/80 transition-colors">
                    {exp.focus}
                  </span>

                  {/* Embedded Focus Labels (Desktop) */}
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.15 + 0.3 }}
                    className={`hidden md:block absolute left-1/2 -translate-x-1/2 text-[10px] uppercase font-bold tracking-widest whitespace-nowrap transition-colors duration-300 pointer-events-none
                                  ${isTop ? 'top-6 text-muted-foreground/60 group-hover:text-primary' : 'bottom-6 text-muted-foreground/60 group-hover:text-primary'}
                               `}
                  >
                    {exp.focus}
                  </motion.span>
                </div>

                {/* Experience Content Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.15 + 0.4 }}
                  className={`
                              w-full bg-background/40 backdrop-blur-sm border border-border/40 transition-all duration-300 rounded-2xl p-6
                              flex flex-col flex-grow
                              md:absolute md:left-0 md:right-0 md:h-[210px]
                              ${isTop ? 'md:bottom-[calc(50%+2.5rem)]' : 'md:top-[calc(50%+2.5rem)]'}
                              hover:border-primary/50 hover:bg-card/40 z-20 md:group-hover:-translate-y-1 md:hover:shadow-lg hover:shadow-primary/5
                           `}
                >
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[13px] md:text-sm font-black text-muted-foreground uppercase tracking-widest block leading-none">{exp.year}</span>
                      {exp.isCurrent && (
                        <span className="text-[9px] font-bold text-primary uppercase tracking-widest inline-flex items-center gap-1.5 bg-primary/10 px-2 py-1 rounded-full leading-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Current
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors tracking-tight line-clamp-1">{exp.company}</h3>
                    <p className="text-sm font-medium text-foreground/80 line-clamp-1">{exp.role}</p>
                  </div>

                  <p className="text-[13px] text-muted-foreground leading-relaxed flex-grow line-clamp-3 md:line-clamp-none">
                    {exp.description}
                  </p>

                  {/* Compact Tech Data Pills */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-border/40">
                    {exp.technologies.slice(0, 3).map(tech => (
                      <span key={tech} className="text-[10px] font-medium text-foreground/70 bg-foreground/5 px-2 py-1 rounded-sm transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                        {tech}
                      </span>
                    ))}
                    {exp.technologies.length > 3 && (
                      <span className="text-[10px] font-medium text-foreground/70 bg-foreground/5 px-2 py-1 rounded-sm transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                        +{exp.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
