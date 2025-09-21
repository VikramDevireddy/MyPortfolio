"use client"
import { Github, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <button
              onClick={() => scrollToSection("#hero")}
              className="text-xl font-bold tracking-tighter hover:text-primary transition-colors"
            >
              Portfolio
            </button>
            <p className="text-sm text-muted-foreground mt-1">
              &copy; {new Date().getFullYear()} Vikram. All rights reserved.
            </p>
          </div>

          {/* <div className="flex items-center gap-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-10 w-10 rounded-full bg-background border border-border hover:bg-primary/10 hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-10 w-10 rounded-full bg-background border border-border hover:bg-primary/10 hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:hello@example.com"
              className="flex items-center justify-center h-10 w-10 rounded-full bg-background border border-border hover:bg-primary/10 hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div> */}
        </div>

        {/* <div className="mt-8 pt-4 border-t border-border">
          <nav className="flex flex-wrap justify-center gap-6">
            <button onClick={() => scrollToSection("#hero")} className="text-sm hover:text-primary transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("#about")} className="text-sm hover:text-primary transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection("#skills")} className="text-sm hover:text-primary transition-colors">
              Skills
            </button>
            <button
              onClick={() => scrollToSection("#projects")}
              className="text-sm hover:text-primary transition-colors"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("#experience")}
              className="text-sm hover:text-primary transition-colors"
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("#contact")}
              className="text-sm hover:text-primary transition-colors"
            >
              Contact
            </button>
          </nav>
        </div> */}
      </div>
    </footer>
  )
}
