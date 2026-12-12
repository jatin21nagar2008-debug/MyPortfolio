import React from 'react'
import About from './components/About'
import BackgroundEffects from './components/BackgroundEffects'
import Contact from './components/Contact'
import Education from './components/Education'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#F8F7F4] text-[#171717]">
      <BackgroundEffects />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
      </main>
      <Contact />
    </div>
  )
}
