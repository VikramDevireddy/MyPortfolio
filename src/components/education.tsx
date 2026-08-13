"use client"

import { useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react"

type EduItem = {
  id: string
  type: "qualification" | "entrance"
  period?: string
  year?: string
  title: string
  institution?: string
  location?: string
  score?: string
  rank?: string
  description?: string
}

const educationData: EduItem[] = [
  {
    id: "class-x",
    type: "qualification",
    period: "2019 – 2020",
    title: "Class X",
    institution: "ZILLA PARISHAD HIGH SCHOOL (ZPHS)",
    location: "Mudunapalli, AP",
    score: "99%" // Replace with actual score
  },
  {
    id: "polycet",
    type: "entrance",
    year: "2020",
    title: "AP POLYCET 2020",
    rank: "#1000",
    description: ""
  },
  {
    id: "diploma",
    type: "qualification",
    period: "2020 – 2023",
    title: "Diploma in Computer Engineering (DCME)",
    institution: "MBTS Government Polytechnic College",
    location: "Nallapadu, AP",
    score: "88%" // Replace with actual score
  },
  {
    id: "ecet",
    type: "entrance",
    year: "2023",
    title: "AP ECET",
    rank: "#50",
    description: ""
  },
  {
    id: "btech",
    type: "qualification",
    period: "2023 – 2026",
    title: "B.Tech in Computer Science & Engineering",
    institution: "SRKR College of Engineering",
    location: "Bhimavaram, AP",
    score: "8.93 CGPA" // Replace with actual score
  },
  {
    id: "honors",
    type: "qualification",
    period: "2023 – 2026",
    title: "Honors in Data Science",
    institution: "SRKR College of Engineering",
    location: "Bhimavaram, AP",
    score: "7.7 CGPA" // Replace with actual score
  },
  {
    id: "gate",
    type: "entrance",
    year: "2026",
    title: "GATE 2026",
    rank: "QUALIFIED",
    description: "Latest Milestone"
  }
]

export default function Education() {
  const scrollRef = useRef<HTMLDivElement>(null)

  // Map vertical wheel scrolling to horizontal scroll for this container
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return
      const isScrollable = el.scrollWidth > el.clientWidth
      if (!isScrollable) return

      const isAtLeft = el.scrollLeft === 0
      const isAtRight = Math.abs(el.scrollWidth - el.clientWidth - el.scrollLeft) < 1

      // Let standard vertical scroll happen if at boundaries
      if (isAtLeft && e.deltaY < 0) return
      if (isAtRight && e.deltaY > 0) return

      e.preventDefault()
      el.scrollLeft += e.deltaY * 0.7
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const scrollLeftBtn = () => {
    scrollRef.current?.scrollBy({ left: -320, behavior: 'smooth' })
  }

  const scrollRightBtn = () => {
    scrollRef.current?.scrollBy({ left: 320, behavior: 'smooth' })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <section id="education" className="min-h-[70vh] py-16 md:py-24 bg-background flex flex-col justify-center relative border-y border-border/20 overflow-hidden">

      {/* Header Container */}
      <div className="container mx-auto px-4 md:px-8 mb-8 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary uppercase text-xs font-bold tracking-widest rounded-full mb-4">
            Education
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-foreground mb-2 md:mb-4">The Journey So Far</h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl">From my first engineering entrance exam to qualifying GATE 2026.</p>
        </div>

        {/* Navigation Buttons for Desktop */}
        <div className="hidden md:flex gap-3">
          <button onClick={scrollLeftBtn} aria-label="Scroll left" className="p-3 rounded-full bg-card border border-border hover:bg-primary/20 hover:border-primary/50 transition-colors shadow-sm">
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button onClick={scrollRightBtn} aria-label="Scroll right" className="p-3 rounded-full bg-card border border-border hover:bg-primary/20 hover:border-primary/50 transition-colors shadow-sm">
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Scrolling Journey track */}
      <div className="relative w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          ref={scrollRef}
          // Uses viewport padding to bleed out horizontally perfectly
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-12 pt-4 px-4 sm:px-8 md:px-[max(2rem,calc((100vw-768px)/2))] lg:px-[max(4rem,calc((100vw-1200px)/2))] xl:px-[calc((100vw-1280px)/2)] scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {educationData.map((item, i) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="relative w-[280px] min-w-[280px] snap-start md:snap-center shrink-0 flex flex-col group cursor-default"
            >
              {/* The Node Header Line */}
              <div className="flex items-center mb-5 relative h-8 px-2">
                {/* Connecting Line to next node */}
                {i !== educationData.length - 1 && (
                  <div className="absolute top-1/2 left-[14px] w-[calc(100%+16px)] h-[2px] bg-border/60 -translate-y-1/2 transition-colors duration-300 group-hover:bg-primary/60" />
                )}
                {/* Current Node Dot */}
                <div className="w-[12px] h-[12px] rounded-full border-[2.5px] border-primary bg-background relative z-10 shadow-[0_0_8px_rgba(var(--primary),0.3)] transition-all duration-300 group-hover:bg-primary group-hover:scale-[1.3]" />
                <span className="ml-4 text-[11px] font-bold text-primary tracking-widest opacity-80 group-hover:opacity-100 transition-opacity uppercase">
                  {item.period || item.year}
                </span>
              </div>

              {/* The Interactive Card */}
              <div className="bg-card hover:bg-muted/30 border border-border/50 hover:border-primary/50 transition-all duration-300 rounded-2xl p-5 md:p-6 flex flex-col h-[220px] shadow-sm hover:shadow-lg relative overflow-hidden group-hover:-translate-y-[4px]">

                {/* Glow effect for Entrances */}
                {item.type === "entrance" && (
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/10 blur-[40px] rounded-full pointer-events-none group-hover:bg-primary/20 transition-colors duration-500" />
                )}

                <h3 className="text-base font-bold text-foreground mb-1 leading-tight tracking-tight pr-2">
                  {item.title}
                </h3>

                {item.type === "qualification" && (
                  <p className="text-[13px] text-muted-foreground leading-snug break-words pr-2 line-clamp-2">
                    {item.institution}
                  </p>
                )}

                {item.type === "entrance" && (
                  <p className="text-[13px] text-muted-foreground">
                    {item.description}
                  </p>
                )}

                {/* Card Footer Metric */}
                <div className="mt-auto z-10">
                  {item.type === "qualification" ? (
                    <div className="pt-3 border-t border-border/50 flex items-center justify-between text-[11px] font-medium">
                      <div className="px-2 py-1 rounded-sm bg-primary/10 text-primary whitespace-nowrap">
                        {item.score}
                      </div>
                      <div className="text-muted-foreground flex items-center shrink-0 ml-1 overflow-hidden" title={item.location}>
                        <MapPin className="w-3 h-3 mr-1 shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-3 border-t border-border/50">
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400 group-hover:from-primary group-hover:to-cyan-300 transition-colors leading-none">
                          {item.rank}
                        </span>
                        {item.rank !== "QUALIFIED" && (
                          <span className="text-[10px] uppercase font-bold text-foreground/80 tracking-widest pl-1 opacity-80">
                            Rank
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  )
}
