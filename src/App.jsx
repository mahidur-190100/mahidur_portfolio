
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion'
import { FaArrowUp } from 'react-icons/fa'

import Header from './components/Header'
import Hero from './components/Hero'
import Skills from './components/Skills'
import ProjectSection from './components/ProjectSection'
import Education from './components/Education'
import Extracurricular from './components/Extracurricular'
import Contact from './components/Contact'
import About from './components/About'

import './App.css'

function App() {
  const [isMobile, setIsMobile] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = {
    damping: 28,
    stiffness: 650,
    mass: 0.4
  }

  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  const { scrollYProgress } = useScroll()

  const progressScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001
  })

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768)

    checkMobile()

    window.addEventListener('resize', checkMobile)

    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) return

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 12)
      cursorY.set(e.clientY - 12)
    }

    window.addEventListener('mousemove', moveCursor)

    return () => window.removeEventListener('mousemove', moveCursor)
  }, [isMobile, cursorX, cursorY])

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 700)

    window.addEventListener('scroll', handleScroll, { passive: true })

    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-x-hidden selection:bg-cyan-400/30">

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed left-0 right-0 top-0 h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 z-[70]"
        style={{ scaleX: progressScale }}
      />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-28 -left-28 w-[26rem] h-[26rem] rounded-full bg-cyan-500/10 blur-[110px] pulse-glow" />

        <div className="absolute top-[18%] -right-32 w-[30rem] h-[30rem] rounded-full bg-violet-500/10 blur-[120px] pulse-glow" />

        <div className="absolute bottom-[8%] left-[28%] w-[22rem] h-[22rem] rounded-full bg-blue-500/[0.08] blur-[120px]" />

        <div className="absolute inset-0 grid-glow opacity-70" />
      </div>

      {/* Custom Cursor */}
      {!isMobile && (
        <>
          <motion.div
            className="fixed top-0 left-0 w-6 h-6 rounded-full border border-cyan-300/[0.08] pointer-events-none z-[80] mix-blend-screen"
            style={{
              x: cursorXSpring,
              y: cursorYSpring
            }}
          />

          <motion.div
            className="fixed top-0 left-0 w-2 h-2 rounded-full bg-cyan-300 pointer-events-none z-[80]"
            style={{
              x: cursorX,
              y: cursorY
            }}
          />
        </>
      )}

      {/* Main Website */}
      <div className="relative z-10">

        <Header />

        <main>
          <Hero />

          <About />

          <Skills />

          {/* Software & Hardware Projects with Tabs */}
          <ProjectSection />

          <Education />

          <Extracurricular />

          <Contact />
        </main>
      </div>

      {/* Back To Top Button */}
      <motion.button
        type="button"
        aria-label="Back to top"
        initial={false}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          y: showBackToTop ? 0 : 14,
          scale: showBackToTop ? 1 : 0.9
        }}
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-cyan-300 hover:text-white hover:border-cyan-400/40 transition-colors ${
          showBackToTop
            ? 'pointer-events-auto'
            : 'pointer-events-none'
        }`}
      >
        <FaArrowUp />
      </motion.button>

    </div>
  )
}

export default App
