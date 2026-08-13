"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "./ui/button"
import { ArrowRight } from "lucide-react"
import profilepic from "../assets/profilepic.jpg"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  const scrollToContact = () => {
    const element = document.querySelector("#contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="about" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants} className="relative">
            <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-primary/20 to-primary/0 blur-xl opacity-70" />
            <div className="relative aspect-square overflow-hidden rounded-xl border border-border">
              <img
                src={profilepic}
                alt="Profile"
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>

          <div>
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tighter">Who Am I ?</h2>
              <div className="h-1 w-20 bg-primary mb-6" />
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-4">
              Hi, I'm Vikram a Full-Stack Developer & AI Enthusiast who loves turning ideas into clean, modern, and intelligent applications.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-4">
              I've worked across web development, AI/ML, and computer vision, building projects ranging from real-time collaboration platforms to AI-powered applications. My AI Yoga Assistant won 3rd prize at a hackathon, and my work at NARL gave me hands-on exposure to ML and radar data.

              I'm also working as a Freelance Developer & Technical Trainer with WOW Light Signal, building digital experiences and helping students learn through hands-on AI workshops and projects.

              I enjoy learning by building — experimenting with ideas, solving real problems, and continuously getting better at what I do</motion.p>

            {/* <motion.div variants={itemVariants}>
  <h3 className="text-xl font-semibold mb-3">Highlights:</h3>
  <ul className="space-y-2 mb-6">
    <li className="flex items-start">
      <ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 flex-shrink-0" />
      <span>AI Yoga Assistant — real-time feedback & calorie tracking (3rd prize, hackathon).</span>
    </li>
    <li className="flex items-start">
      <ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 flex-shrink-0" />
      <span>Eureka — live collaboration platform with OTP auth & real-time chat.</span>
    </li>
    <li className="flex items-start">
      <ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 flex-shrink-0" />
      <span>Contributed to my CSE department website’s scalable design & UI.</span>
    </li>
    <li className="flex items-start">
      <ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 flex-shrink-0" />
      <span>Currently building an AI system to detect & remove harmful private content.</span>
    </li>
  </ul>
</motion.div> */}

            <motion.div variants={itemVariants} className="mb-6">
              <p className="text-lg text-muted-foreground">
                When I’m not coding, you’ll find me reading self-help & finance books, snapping pics, hitting the outdoors for treks, and dancing my heart out at culturals!
              </p>

            </motion.div>


            <motion.div variants={itemVariants}>
              <Button onClick={scrollToContact}>Get In Touch</Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
