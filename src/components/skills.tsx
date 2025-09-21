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

  const skills = [
    { name: "HTML", icon: <Html5 className="h-10 w-10" />, level: 90 },
    { name: "CSS", icon: <Css3 className="h-10 w-10" />, level: 85 },
    { name: "JavaScript", icon: <Javascript className="h-10 w-10" />, level: 90 },
    { name: "React", icon: <ReactLogo className="h-10 w-10" />, level: 90 },
    { name: "Tailwind CSS", icon: <Tailwind className="h-10 w-10" />, level: 90 },
    { name: "Node.js", icon: <Nodejs className="h-10 w-10" />, level: 75 },
    { name: "Git", icon: <Git className="h-10 w-10" />, level: 80 },
    { name: "GitHub", icon: <Github className="h-10 w-10" />, level: 85 },
        { name: "Java", icon: <Java className="h-10 w-10" />, level: 85 },
    { name: "Python", icon: <Python className="h-10 w-10" />, level: 85 },
    { name: "Numpy", icon: <Numpy className="h-10 w-10" />, level: 85 },
    { name: "Pandas", icon: <Pandas className="h-10 w-10" />, level: 85 },
    { name: "MongoDB", icon: <MongoDB className="h-10 w-10" />, level: 85 },
    { name: "Mysql", icon: <MySQL className="h-10 w-10" />, level: 85 },
    { name: "MachineLearning", icon: <MachineLearning className="h-10 w-10" />, level: 85 },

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
            I'm Good At
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A collection of technologies I've worked with and mastered over the years
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="flex flex-col items-center"
            >
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-primary/50 rounded-full blur opacity-30 group-hover:opacity-100 transition duration-500" />
                <div className="relative flex items-center justify-center h-20 w-20 rounded-full bg-background border border-border p-4">
                  {skill.icon}
                </div>

                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-background border border-border rounded-full h-1 w-16 mx-auto overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    />
                  </div>
                </div>
              </div>
              <span className="mt-4 font-medium">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
