"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { Github, ExternalLink } from "lucide-react"

type CaseStudy = {
  title: string
  image: string
  tags: string[]
  demoUrl: string
  githubUrl: string
  result: string
  problem: string
  decision: string
  tradeoff: string
}

type CompactProject = {
  title: string
  description: string
  image: string
  tags: string[]
  demoUrl: string
  githubUrl: string
}

const caseStudies: CaseStudy[] = [
  {
    title: "AI Yoga Assistant",
    image: "https://res.cloudinary.com/l5lghjek/image/upload/v1786761944/Screenshot_2026-08-15_081433_d3j61g.png",
    tags: ["React", "TensorFlow.js", "MoveNet", "Keras", "Node.js"],
    demoUrl: "https://aiyoga.netlify.app/",
    githubUrl: "https://github.com/VikramDevireddy/AI_YOGA_TUTOR",
    result: "~90% pose-recognition accuracy · 3rd prize, VedicVision Hackathon",
    problem:
      "Recognize whether someone is holding a yoga pose correctly from a normal webcam, in real time, without wearables or scripted routines — across body types, lighting, and camera angles.",
    decision:
      "Split the pipeline in two: Google MoveNet extracts body keypoints, and a separately trained Keras model classifies the pose from those keypoints — not raw pixels. Both run in-browser via TensorFlow.js, so there's no round trip to a server.",
    tradeoff:
      "Classifying on keypoints instead of pixels makes the model far less sensitive to background and clothing, but it also makes final accuracy hostage to how well MoveNet locates the body in the first place — garbage keypoints in, garbage classification out.",
  },
  {
    title: "Multi-Modal Anemia Detection",
    image: "https://res.cloudinary.com/l5lghjek/image/upload/v1786762122/Screenshot_2026-08-15_081827_jiplov.png",
    tags: ["Python", "U-Net", "DenseNet121", "XGBoost", "SMOTE"],
    demoUrl: "https://colab.research.google.com/drive/1PGzWhTTcm0tE_RDsri0kEloqM9zQmG0L?usp=sharing",
    githubUrl: "https://drive.google.com/drive/folders/1jdRKa6pcyY3hLGEAwS70SmGn74TEU_KD?usp=sharing",
    result: "87.5% accuracy, weighted XGBoost ensemble · 450-sample self-collected dataset",
    problem:
      "Estimate anemia severity from smartphone photos of the eye and nail — a signal that's subtle, easily swamped by lighting and camera noise, and normally needs a blood draw to diagnose.",
    decision:
      "A five-stage pipeline: U-Net (ResNet34) segments the conjunctiva and nail so the classifier only ever sees relevant tissue, DenseNet121 extracts 1024-d features from each region, the two are fused into a 2048-d vector, and a weighted ensemble of two XGBoost models (0.6 / 0.4) makes the final call.",
    tradeoff:
      "The dataset was badly imbalanced — 7 severe cases out of 450. SMOTE helped represent the minority class, but with that few real examples, synthetic oversampling risks amplifying noise rather than fixing the imbalance — an open tradeoff I chose not to paper over. I also tested PCA and dropped it after it measurably hurt accuracy, despite the instinct that high-dimensional features should need it.",
  },
  {
    title: "Space Object Detection — MST Radar",
    image: "https://imgs.search.brave.com/feAanRMdGcvbUYJuMszb2WJioao2Hwx13BXGpLEXMew/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YTIuc3BhY2VyZWYu/Y29tL25ld3MvMjAx/Ni9zdG90dzEuanBn",
    tags: ["Python", "Signal Processing", "I/Q Data", "Doppler", "DBSCAN"],
    demoUrl:
      "https://docs.google.com/presentation/d/1RYP4Z29Oy-56m0jTE7OympJJJHDyj4c4/edit?usp=sharing&ouid=111206879554699109094&rtpof=true&sd=true",
    githubUrl: "https://drive.google.com/drive/folders/1cR_HTnAx8O-nqmrwokDnaPN9WoItGRKf?usp=sharing",
    result: "Research internship, NARL · pipeline used for object detection & trajectory analysis",
    problem:
      "Detect and track space objects — satellites, the Moon — from raw MST radar returns. No images to work with, just I/Q signal data buried in noise and clutter.",
    decision:
      "Worked from the raw complex I/Q signal to derive physically meaningful features — signal-to-noise ratio and Doppler shift — before any ML step, instead of treating the radar data as generic input for a black-box model.",
    tradeoff:
      "Physics-informed features are interpretable and need far less data than training a deep model directly on raw I/Q — at the cost of relying on manual signal-processing work instead of letting a model discover its own representations.",
  },
]

const compactProjects: CompactProject[] = [
  {
    title: "SRKR CSE Official Department Website",
    description:
      "Official website for the CSE department with scalable architecture, responsive UI, and modern design principles.",
    image:
      "https://imgs.search.brave.com/1QsdVeROUXNON5pHbSA1wJxpFMPqoMif7m7IFDlMBEg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuY29sbGVnZWR1/bmlhLmNvbS9wdWJs/aWMvaW1hZ2UvdW5u/YW1lZF8yMDI1XzA0/XzI1VDE3MTYwMF85/MDFfNjRlMTc1ZDVl/MTQyODU5NTFiY2Vh/ZmFiZDI1M2YxM2Qu/cG5n",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    demoUrl: "https://www.srkrcse.com/Team/team.html",
    githubUrl: "https://www.srkrcse.com",
  },
  {
    title: "Eureka — Collaboration Platform",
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
      "Detects human emotions in real time from facial expressions using the DeepFace library, for UX analysis and AI-driven feedback systems.",
    image:
      "https://imgs.search.brave.com/pJf_eD6ffuyWBKgruT4nm5yItKnY-NrXhmW2rYyPr5M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zbWFy/dGNsaWNrLmFpL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIyLzA0/L0Vtb3Rpb24tRGV0/ZWN0aW9uLTEucG5n",
    tags: ["Python", "OpenCV", "DeepFace", "Django"],
    demoUrl: "https://youtu.be/Q4XDG7Ip9AU",
    githubUrl: "https://github.com/VikramDevireddy/realtimeemotiondetection",
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="projects" className="py-20 md:py-32 bg-background border-y border-border/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            Selected Work
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Three projects worth the full story, and a few more worth a look.
          </motion.p>
        </div>

        {/* Flagship case studies */}
        <div ref={ref} className="space-y-20 md:space-y-28 mb-24 md:mb-32">
          {caseStudies.map((project, i) => {
            const reversed = i % 2 === 1
            return (
              <motion.div
                key={project.title}
                variants={itemVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ delay: i * 0.1 }}
                className="grid md:grid-cols-2 gap-8 md:gap-14 items-center"
              >
                <div className={reversed ? "md:order-2" : ""}>
                  <div className="relative rounded-xl overflow-hidden border border-border/60">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      loading="lazy"
                      className="object-cover w-full h-64 md:h-80"
                    />
                  </div>
                </div>

                <div className={reversed ? "md:order-1" : ""}>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    {String(i + 1).padStart(2, "0")} / Case Study
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight mt-2 mb-4">{project.title}</h3>

                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="font-semibold text-foreground/90 mb-1">Problem</p>
                      <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground/90 mb-1">Decision</p>
                      <p className="text-muted-foreground leading-relaxed">{project.decision}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground/90 mb-1">Tradeoff</p>
                      <p className="text-muted-foreground leading-relaxed">{project.tradeoff}</p>
                    </div>
                  </div>

                  <p className="text-sm font-medium text-primary mt-5 pt-4 border-t border-border/40">
                    {project.result}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-primary/5 text-primary border-primary/10 font-semibold tracking-wide text-[10px] uppercase"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-6">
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
                      Details
                    </Button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Compact grid */}
        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8">Also Built</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {compactProjects.map((project) => (
            <Card
              key={project.title}
              className="flex flex-col overflow-hidden border border-border/40 h-full transition-colors hover:border-primary/40 group"
            >
              <div className="relative h-48 overflow-hidden border-b border-border/40">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  loading="lazy"
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardHeader className="flex-none">
                <CardTitle className="text-lg tracking-tight">{project.title}</CardTitle>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-primary/5 text-primary border-primary/10 font-semibold tracking-wide text-[10px] uppercase"
                    >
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
              <CardFooter className="flex justify-start gap-3 pt-4 pb-6 mt-auto border-t border-border/20">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(project.githubUrl, "_blank", "noopener,noreferrer")}
                >
                  <Github className="mr-2 h-4 w-4 opacity-70" />
                  Code
                </Button>
                <Button size="sm" onClick={() => window.open(project.demoUrl, "_blank", "noopener,noreferrer")}>
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Demo
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
