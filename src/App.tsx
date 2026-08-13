import { ThemeProvider } from "./components/theme-provider"
import Hero from "./components/hero"
import About from "./components/about"
import Skills from "./components/skills"
import Projects from "./components/projects"
import Experience from "./components/experience"
import Contact from "./components/contact"
import Footer from "./components/footer"
import CustomCursor from "./components/custom-cursor"
import Education from "./components/education"
import "./App.css"
// import Tilt from "react-parallax-tilt"
import BackToTopButton from "./components/backtotop"


function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background">

        <CustomCursor />
        <Hero />
        <BackToTopButton />
        <About />
        <Education />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
        <Footer />

      </div>

    </ThemeProvider>
  )
}

export default App
