"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { Button } from "./ui/button"
import { Download, ExternalLink, Github } from "lucide-react"
import Navbar from "./navbar"
import Tilt from "react-parallax-tilt"



export default function Hero() {
  const constraintsRef = useRef(null)

  const handleDownloadResume = () => {
    // Create a link to download resume
    const link = document.createElement("a")
    link.href = "/resume.pdf"
    link.download = "Vikram_Resume.pdf"
    link.click()
  }

  const handleGithubClick = () => {
    window.open("https://github.com/vikramdevireddy", "_blank", "noopener,noreferrer")
  }

  const scrollToProjects = () => {
    const element = document.querySelector("#projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (

    <section id="hero" className="min-h-screen flex flex-col relative overflow-hidden">
      <Navbar />

  {/* <div className="w-64 h-64 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
    Hello!
  </div> */}
      {/* Animated background */}
      
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-background/50" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div ref={constraintsRef} className="h-full w-full">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-primary/10"
              style={{
                width: Math.random() * 100 + 50,
                height: Math.random() * 100 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1, 1.1, 1],
                opacity: [0, 0.2, 0.1],
                x: Math.random() * 100 - 50,
                y: Math.random() * 100 - 50,
              }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                delay: Math.random() * 5,
              }}
              drag
              dragConstraints={constraintsRef}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6">
              <span className="text-primary">Hello, I'm</span> <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">Vikram</span>
            </h1>
          </motion.div>

          <motion.p
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            I build exceptional digital experiences that make an impact
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button onClick={scrollToProjects} size="lg" className="rounded-full">
              View Projects <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
            <Button onClick={handleDownloadResume} variant="outline" size="lg" className="rounded-full bg-transparent">
              Download Resume <Download className="ml-2 h-4 w-4" />
            </Button>
            {/* <Button onClick={handleGithubClick} variant="outline" size="lg" className="rounded-full bg-transparent">
              GitHub <Github className="ml-2 h-4 w-4" />
            </Button> */}
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-sm text-muted-foreground mb-2">Scroll to Explore</span>
        <motion.div
          className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center p-1"
          initial={{ y: 0 }}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
        >
          <motion.div className="w-1 h-1 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>

  )
}
