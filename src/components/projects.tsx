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
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
      tags: ["React", "MediaPipe", "OpenCV", "Node.js", "AI/ML"],
      demoUrl: "https://aiyogatutor.netlify.app/",
      githubUrl: "https://github.com/JohnPrakash2108/vedic_vision_hackathon/tree/hackathon-release-1.0",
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
      title: "SRKR CSE Official Department Website",
      description:
        "Official website for the CSE department with scalable architecture, responsive UI, and modern design principles.",
      image: "https://imgs.search.brave.com/1QsdVeROUXNON5pHbSA1wJxpFMPqoMif7m7IFDlMBEg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuY29sbGVnZWR1/bmlhLmNvbS9wdWJs/aWMvaW1hZ2UvdW5u/YW1lZF8yMDI1XzA0/XzI1VDE3MTYwMF85/MDFfNjRlMTc1ZDVl/MTQyODU5NTFiY2Vh/ZmFiZDI1M2YxM2Qu/cG5n",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
      demoUrl: "https://www.srkrcse.com/Team/team.html",
      githubUrl: "#",
    },
    // {
    //   title: "AI Content Detection System",
    //   description:
    //     "An AI-powered system to detect and remove non-consensual private videos across platforms using advanced machine learning algorithms.",
    //   image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
    //   tags: ["Python", "TensorFlow", "Computer Vision", "Deep Learning"],
    //   demoUrl: "https://example.com",
    //   githubUrl: "https://github.com/yourusername/ai-content-detection",
    // },
    {
  title: "Anemia Detection from Eyelid Images",
  description:
    "An AI-based system to detect anemia by analyzing eyelid images and hemoglobin levels, providing a fast, non-invasive diagnostic tool.",
  image: "https://imgs.search.brave.com/8uy7CwLwgksSwDmj3bCLNUWodLTAvfqcm0u_sJe4JVo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5hbGxhYm91dHZp/c2lvbi5jb20vY21z/L2NhYXMvdjEvbWVk/aWEvNDIyNDU4L2Rh/dGEvcGljdHVyZS9j/N2Q5N2FiNWUxNzc1/YTA3OTZjNzAwYzQ1/NjZlMjA3NS5wbmc",
  tags: ["Python", "OpenCV", "Machine Learning", "Healthcare AI"],
  demoUrl: "#",
  githubUrl: "https://colab.research.google.com/drive/1FPrqP-l8bN3WytBSd8GPtfEQPe4em3He?usp=sharing",
},
{
  title: "Space Object Detection using Radar Data",
  description:
    "A system to detect and track space objects like satellites and the Moon using raw MST radar data, applying signal processing and AI-based clustering techniques.",
  image: "https://imgs.search.brave.com/feAanRMdGcvbUYJuMszb2WJioao2Hwx13BXGpLEXMew/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YTIuc3BhY2VyZWYu/Y29tL25ld3MvMjAx/Ni9zdG90dzEuanBn",
  tags: ["Python", "Signal Processing", "DBSCAN", "1D CNN"],
  demoUrl: "#",
  githubUrl: "https://colab.research.google.com/drive/1XIRC1B9bPc9ogj2NCO8BuR1AK3fOynEY",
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
    <section id="projects" className="py-20 md:py-32 bg-muted/30">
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
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div key={project.title} variants={itemVariants}>
              <Card className="overflow-hidden border border-border bg-card h-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-sm">{project.description}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(project.githubUrl, "_blank", "noopener,noreferrer")}
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Button>
                  <Button size="sm" onClick={() => window.open(project.demoUrl, "_blank", "noopener,noreferrer")}>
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
