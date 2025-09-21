"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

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

  const experiences = [
  {
    title: "Machine Learning Intern",
    company: "NARL",
    period: "2025",
    description:
      "Researched AI/ML-based space object detection and mapping at NARL using MST radar, gaining hands-on experience in real-time radar signal processing and applications.",
    technologies: ["Python", "Machine Learning", "Research", "Radar Data Processing"],
  },
  {
    title: "Web Developer Intern",
    company: "iPixelZen",
    period: "2025",
    description:
      "Built scalable, user-friendly multi-module CRM interfaces with React.js & Tailwind, integrating REST APIs and responsive, maintainable designs.",
    technologies: ["CRM","Reactjs","RESTAPI","Backend Integration"],
  },
  {
    title: "Industrial Trainee",
    company: "XGENIE Soft",
    period: "2023",
    description:
      "Gained frontend experience at Xgeniesoft, learning React and Python, working on real-world projects, and developing the company website in React.",
    technologies: ["JavaScript", "React.js", "Frontend Development", "SEO"],
  },
];


  return (
    <section id="experience" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            Where I’ve Worked
                      </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            My professional journey and career highlights
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-3xl mx-auto"
        >
          <div className="relative border-l-2 border-primary/30 pl-8 ml-4">
            {experiences.map((experience, index) => (
              <motion.div key={experience.title} variants={itemVariants} className="mb-12 relative">
                <div className="absolute -left-[41px] h-6 w-6 rounded-full border-2 border-primary bg-background" />
                <Card className="border border-border bg-card">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                      <CardTitle>{experience.title}</CardTitle>
                      <Badge variant="outline" className="w-fit">
                        {experience.period}
                      </Badge>
                    </div>
                    <CardDescription className="text-primary font-medium">{experience.company}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">{experience.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-primary/10 text-primary hover:bg-primary/20"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
