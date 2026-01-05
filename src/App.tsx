import "./App.css"

import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"

import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import Skills from "./components/sections/Skills"
import Projects from "./components/sections/Projects"
import Experience from "./components/sections/Experience"
import Contact from "./components/sections/Contact"

function App() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="App">
      <Navbar onNavigate={scrollToSection} />

      <Hero onScrollToProjects={() => scrollToSection("projects")} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

      <Footer />
    </div>
  )
}

export default App
