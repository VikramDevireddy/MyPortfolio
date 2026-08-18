"use client"

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"
import { Button } from "./ui/button"
import { Download, ExternalLink } from "lucide-react"
import Navbar from "./navbar"

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // useSpring smooths out the raw mouse movement, creating a damped, premium parallax effect
  const springX = useSpring(mouseX, { stiffness: 40, damping: 25 })
  const springY = useSpring(mouseY, { stiffness: 40, damping: 25 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (prefersReducedMotion) return
    const { clientX, clientY } = e
    const x = (clientX / window.innerWidth - 0.5) * 20 // Max 10px shift
    const y = (clientY / window.innerHeight - 0.5) * 20
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleDownloadResume = () => {
    const link = document.createElement("a")
    link.href = "/resume.pdf"
    link.download = "Vikram_Resume.pdf"
    link.click()
  }

  const scrollToProjects = () => {
    const element = document.querySelector("#projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-[100svh] flex flex-col relative overflow-hidden bg-background"
      onMouseMove={handleMouseMove}
    >
      <Navbar />

      {/* --- Premium Architectural Background System --- */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">

        {/* Layer 1: Subtle Atmospheric Depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/[0.03] via-transparent to-transparent opacity-100" />

        {/* Layer 2: Mouse-tracked Parallax Grid & Framing */}
        <motion.div
          className="absolute inset-0"
          style={{ x: springX, y: springY }}
        >
          {/* Extremely slow large geometry creating depth */}
          <motion.div
            animate={prefersReducedMotion ? { rotate: 0 } : { rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="absolute -right-[20vw] -top-[20vw] w-[70vw] h-[70vw] rounded-full border-[1px] border-primary/[0.02] hidden md:block"
          />
          <motion.div
            animate={prefersReducedMotion ? { rotate: 0 } : { rotate: -360 }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            className="absolute -left-[20vw] -bottom-[20vw] w-[80vw] h-[80vw] rounded-full border-[1px] border-primary/[0.02] hidden md:block"
          />

          {/* Core Architectural Frame */}
          <div className="absolute left-[6%] md:left-[8%] right-[6%] md:right-[8%] top-[12%] bottom-[12%] border-[1px] border-border/20 rounded-3xl" />

          {/* Bleeding technical lines */}
          <div className="absolute left-[6%] md:left-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-primary/[0.05] to-transparent" />
          <div className="absolute right-[6%] md:right-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-primary/[0.05] to-transparent" />

          <div className="absolute top-[25%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/[0.02] to-transparent" />
          <div className="absolute bottom-[25%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/[0.02] to-transparent" />

          {/* Subtle joint crosshairs marking framing convergence */}
          <div className="absolute top-[12%] left-[6%] md:left-[8%] -translate-x-1/2 -translate-y-1/2 text-primary/30 text-[10px] select-none font-mono">+</div>
          <div className="absolute top-[12%] right-[6%] md:right-[8%] -translate-x-1/2 -translate-y-1/2 text-primary/30 text-[10px] select-none font-mono">+</div>
          <div className="absolute bottom-[12%] left-[6%] md:left-[8%] -translate-x-1/2 -translate-y-1/2 text-primary/30 text-[10px] select-none font-mono">+</div>
          <div className="absolute bottom-[12%] right-[6%] md:right-[8%] -translate-x-1/2 -translate-y-1/2 text-primary/30 text-[10px] select-none font-mono">+</div>
        </motion.div>

        {/* Layer 3: Unlinked slow vertical drift layer (Foreground geometry) */}
        <motion.div
          className="absolute inset-0"
          animate={prefersReducedMotion ? { y: 0 } : { y: [0, -15, 0] }}
          transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute top-[20%] right-[12%] w-[200px] h-[1px] bg-gradient-to-r from-primary/[0.04] to-transparent" />
          <div className="absolute bottom-[20%] left-[12%] w-[200px] h-[1px] bg-gradient-to-l from-primary/[0.04] to-transparent" />
        </motion.div>

        {/* Base grounding gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-background to-transparent z-0" />
      </div>

      {/* --- Main Hero Content --- */}
      <div className="flex-1 flex items-center justify-center container mx-auto px-4 box-border relative z-10 w-full pt-16">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="px-4 py-1.5 mb-8 md:mb-10 border border-border/40 bg-background/50 backdrop-blur rounded-full text-foreground/80 text-xs font-semibold uppercase tracking-widest inline-flex items-center gap-2"
          >
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse opacity-80" />
            Open to new opportunities
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight mb-4 md:mb-6 leading-[1.1]">
              <span className="text-foreground">Hello, I'm</span>{' '}
              <br className="md:hidden" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/90 to-primary/70 drop-shadow-sm">Vikram</span>
            </h1>
          </motion.div>

          <motion.h2
            className="text-xl md:text-3xl text-muted-foreground mb-6 md:mb-8 font-medium tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Applied ML & Full-Stack Engineer
          </motion.h2>

          <motion.p
            className="text-base md:text-lg text-muted-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            I build systems that turn raw signal into decisions — real-time pose estimation, medical image
            classification, and radar-based object tracking, shipped as working products, not notebooks.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button onClick={scrollToProjects} size="lg" className="rounded-full px-8 h-12 text-sm font-bold shadow-[0_0_20px_rgba(var(--primary),0.15)] hover:shadow-[0_0_25px_rgba(var(--primary),0.3)] transition-shadow">
              View Projects <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
            <Button onClick={handleDownloadResume} variant="outline" size="lg" className="rounded-full px-8 h-12 text-sm font-bold bg-background/50 backdrop-blur border-border/80 hover:bg-muted/50 transition-colors">
              Download Resume <Download className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* --- Scroll Indicator --- */}
      <motion.div
        className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-[10px] md:text-xs text-muted-foreground/60 mb-2 font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-5 h-8 border-[1.5px] border-primary/30 rounded-full flex justify-center p-1"
          initial={prefersReducedMotion ? { y: 0 } : { y: 0 }}
          animate={prefersReducedMotion ? { y: 0 } : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <motion.div className="w-1 h-1.5 bg-primary/70 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
