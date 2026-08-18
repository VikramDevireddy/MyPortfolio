"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "./ui/button"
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
              <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tighter">About</h2>
              <div className="h-1 w-20 bg-primary mb-6" />
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-4">
              I'm Vikram — a full-stack developer who ended up specializing in applied ML, mostly because the
              interesting problems kept turning out to be computer vision or signal processing problems in disguise.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-4">
              I built a real-time yoga-pose recognition system that placed 3rd at the VedicVision hackathon, spent a
              research stint at NARL processing MST radar I/Q data for space-object detection, and I'm currently
              freelancing as a developer and technical trainer with WOW Light Signal — building products and running
              hands-on AI workshops for students.
            </motion.p>

            <motion.div variants={itemVariants} className="mb-6">
              <p className="text-lg text-muted-foreground">
                Outside of that: self-help and finance books, photography, trekking, and dancing at culturals.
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
