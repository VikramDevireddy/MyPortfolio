"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  Html5,
  Css3,
  Javascript,
  ReactLogo,
  Tailwind,
  Nodejs,
  Git,
  Github,
  Python,
  Java,
  MachineLearning,
  Numpy,
  Pandas,
  MongoDB,
  MySQL
} from "./tech-icons"

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const skillGroups = [
    {
      label: "AI / ML",
      items: [
        { name: "Machine Learning", icon: <MachineLearning className="h-6 w-6" /> },
        { name: "Python", icon: <Python className="h-6 w-6" /> },
        { name: "NumPy", icon: <Numpy className="h-6 w-6" /> },
        { name: "Pandas", icon: <Pandas className="h-6 w-6" /> },
      ],
    },
    {
      label: "Frontend",
      items: [
        { name: "React", icon: <ReactLogo className="h-6 w-6" /> },
        { name: "JavaScript", icon: <Javascript className="h-6 w-6" /> },
        { name: "Tailwind CSS", icon: <Tailwind className="h-6 w-6" /> },
        { name: "HTML", icon: <Html5 className="h-6 w-6" /> },
        { name: "CSS", icon: <Css3 className="h-6 w-6" /> },
      ],
    },
    {
      label: "Backend / Data",
      items: [
        { name: "Node.js", icon: <Nodejs className="h-6 w-6" /> },
        { name: "Java", icon: <Java className="h-6 w-6" /> },
        { name: "MongoDB", icon: <MongoDB className="h-6 w-6" /> },
        { name: "MySQL", icon: <MySQL className="h-6 w-6" /> },
      ],
    },
    {
      label: "Tooling",
      items: [
        { name: "Git", icon: <Git className="h-6 w-6" /> },
        { name: "GitHub", icon: <Github className="h-6 w-6" /> },
      ],
    },
  ]

  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            Tools I Reach For
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Grouped by what I actually use them for, not a percentage I made up.
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 max-w-5xl mx-auto"
        >
          {skillGroups.map((group) => (
            <motion.div key={group.label} variants={itemVariants}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-5">{group.label}</h3>
              <div className="space-y-4">
                {group.items.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3">
                    <div className="flex items-center justify-center shrink-0">{skill.icon}</div>
                    <span className="text-sm font-medium text-foreground/90">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
