"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { GraduationCap } from "lucide-react"

const educationData = [
     
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "SRKR College of Engineering",
    period: "2023 - 2026",
    description:"Bhimavaram , AP.",
    //   "Focused on AI, Machine Learning, and Full-Stack Development. Completed multiple projects including AI Yoga Assistant, Anemia Detection, and Radar Space Object Detection.",
    subjects: [],
  },
  {
    degree: "B.Tech Honors in Data Science",
    institution: "SRKR College of Engineering",
    period: "2023 - 2026",
    description:"Bhimavaram, AP.",
    //   "Specialized in Mathematics, Physics, and Chemistry. Participated in coding competitions and science exhibitions.",
    subjects: [],
  },
  {
    degree: "Diploma in Computer engineering (DCME)",
    institution: "MBTS GOVERNEMENT POLYTECHNIC College",
    period: "2020 - 2023",
    description:"Nallapadu, AP.",
    //   "Specialized in Mathematics, Physics, and Chemistry. Participated in coding competitions and science exhibitions.",
    subjects: [],
  },
   {
    degree: "CLASS X",
    institution: "ZILLA PARISHAD HIGH SCHOOL (ZPHS)",
    period: "2019 - 2020",
    description:"Muthupalli, AP.",
    //   "Specialized in Mathematics, Physics, and Chemistry. Participated in coding competitions and science exhibitions.",
    subjects: [],
  }
]

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  }

  return (
    <section id="education" className="py-20 md:py-32 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            My Education
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Here's a snapshot of my academic journey
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-1 gap-8 max-w-3xl mx-auto"
        >
          {educationData.map((edu, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="border border-primary/30 bg-primary/5">
                <CardHeader className="flex items-center gap-3">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  <CardTitle>{edu.degree}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-medium text-muted-foreground mb-1">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mb-2">{edu.period}</p>
                  <CardDescription>{edu.description}</CardDescription>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {edu.subjects.map((subj, i) => (
                      <span
                        key={i}
                        className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
