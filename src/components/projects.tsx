"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { Github, ExternalLink } from "lucide-react"

export default function Projects() {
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
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  const projects = [
    {
      title: "AI Yoga Assistant",
      description:
        "An AI-powered yoga assistant that tracks pose accuracy, provides real-time feedback, calculates calories burned, and emails progress reports. Winner of 3rd prize at Vedic Vison hackathon.",
      image: "https://res.cloudinary.com/l5lghjek/image/upload/v1786761944/Screenshot_2026-08-15_081433_d3j61g.png",
      tags: ["React", "MediaPipe", "OpenCV", "Node.js", "AI/ML"],
      demoUrl: "https://aiyoga.netlify.app/",
      githubUrl: "https://github.com/VikramDevireddy/AI_YOGA_TUTOR",
    },
    {
      title: "Multi-Modal Anemia Detection System",
      description:
        "Developed a multi-modal anemia detection pipeline using conjunctiva and nail images, combining U-Net (ResNet34) segmentation, ROI + CLAHE enhancement, and DenseNet121 feature extraction.Applied feature fusion(2048D), SMOTE - based balancing, and XGBoost ensemble classification for multi - class prediction",
      image: "https://res.cloudinary.com/l5lghjek/image/upload/v1786762122/Screenshot_2026-08-15_081827_jiplov.png",
      tags: ["Python", "OpenCV", "Machine Learning", "Healthcare AI"],
      demoUrl: "https://colab.research.google.com/drive/1PGzWhTTcm0tE_RDsri0kEloqM9zQmG0L?usp=sharing",
      githubUrl: "https://drive.google.com/drive/folders/1jdRKa6pcyY3hLGEAwS70SmGn74TEU_KD?usp=sharing",
    },
    {
      title: "Space Object Detection using MST Radar Data",
      description:
        "A system to detect and track space objects like satellites and the Moon using raw MST radar data, applying signal processing and AI-based clustering techniques.",
      image: "https://imgs.search.brave.com/feAanRMdGcvbUYJuMszb2WJioao2Hwx13BXGpLEXMew/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YTIuc3BhY2VyZWYu/Y29tL25ld3MvMjAx/Ni9zdG90dzEuanBn",
      tags: ["Python", "Signal Processing", "DBSCAN", "1D CNN"],
      demoUrl: "https://docs.google.com/presentation/d/1RYP4Z29Oy-56m0jTE7OympJJJHDyj4c4/edit?usp=sharing&ouid=111206879554699109094&rtpof=true&sd=true",
      githubUrl: "https://drive.google.com/drive/folders/1cR_HTnAx8O-nqmrwokDnaPN9WoItGRKf?usp=sharing",
    },
    {
      title: "SRKR CSE Official Department Website",
      description:
        "Official website for the CSE department with scalable architecture, responsive UI, and modern design principles.",
      image: "https://imgs.search.brave.com/1QsdVeROUXNON5pHbSA1wJxpFMPqoMif7m7IFDlMBEg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuY29sbGVnZWR1/bmlhLmNvbS9wdWJs/aWMvaW1hZ2UvdW5u/YW1lZF8yMDI1XzA0/XzI1VDE3MTYwMF85/MDFfNjRlMTc1ZDVl/MTQyODU5NTFiY2Vh/ZmFiZDI1M2YxM2Qu/cG5n",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
      demoUrl: "https://www.srkrcse.com/Team/team.html",
      githubUrl: "https://www.srkrcse.com",
    },
    {
      title: "Eureka - Collaboration Platform",
      description:
        "A live collaboration platform with OTP authentication, real-time chat, and encrypted user sessions for seamless team communication.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      tags: ["React", "Node.js", "Socket.io", "MongoDB", "JWT"],
      demoUrl: "https://youtu.be/X305KTR_IUw",
      githubUrl: "https://github.com/praveenkaikala/Prajwalan",
    },
    {
      title: "Real-Time Emotion Detection",
      description:
        "A system that detects human emotions in real-time using facial expressions and the DeepFace library, enabling applications in user experience analysis and AI-driven feedback systems.",
      image: "https://imgs.search.brave.com/pJf_eD6ffuyWBKgruT4nm5yItKnY-NrXhmW2rYyPr5M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zbWFy/dGNsaWNrLmFpL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIyLzA0/L0Vtb3Rpb24tRGV0/ZWN0aW9uLTEucG5n",
      tags: ["Python", "OpenCV", "DeepFace", "Django"],
      demoUrl: "https://youtu.be/Q4XDG7Ip9AU",
      githubUrl: "https://github.com/VikramDevireddy/realtimeemotiondetection",
    },

  ]

  return (
    <section id="projects" className="py-20 md:py-32 bg-background border-y border-border/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/[0.02] via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            Cool Things I Made
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A selection of my recent work and personal projects
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={itemVariants} className="h-full">
              <Card className="flex flex-col overflow-hidden border border-border/40 bg-background/50 backdrop-blur-sm h-full transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 hover:border-primary/50 group">
                <div className="relative h-56 overflow-hidden border-b border-border/40">
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <CardHeader className="flex-none">
                  <CardTitle className="text-xl group-hover:text-primary transition-colors tracking-tight">{project.title}</CardTitle>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-primary/5 text-primary hover:bg-primary/10 border-primary/10 font-semibold tracking-wide text-[10px] uppercase">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription className="text-muted-foreground/80 leading-relaxed text-sm">
                    {project.description}
                  </CardDescription>
                </CardContent>
                <CardFooter className="flex justify-start gap-4 pt-4 pb-6 mt-auto border-t border-border/20">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent border-border/80 hover:bg-muted/30 font-medium"
                    onClick={() => window.open(project.githubUrl, "_blank", "noopener,noreferrer")}
                  >
                    <Github className="mr-2 h-4 w-4 opacity-70" />
                    Code
                  </Button>
                  <Button
                    size="sm"
                    className="shadow-[0_0_15px_rgba(var(--primary),0.15)] hover:shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-shadow font-medium"
                    onClick={() => window.open(project.demoUrl, "_blank", "noopener,noreferrer")}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Demo
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
