import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import Lenis from 'lenis'
import { ParticlesBg } from './components/ParticlesBg'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { Contact } from './sections/Contact'

export default function App() {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    const l = new Lenis({
      duration: 1.15,
      wheelMultiplier: 0.95,
      lerp: 0.08,
      smoothWheel: true,
    })
    setLenis(l)

    let raf = 0
    const loop = (time: number) => {
      l.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      l.destroy()
      setLenis(null)
    }
  }, [])

  const motion = useMemo(
    () => ({
      transition: { type: 'spring' as const, stiffness: 280, damping: 28, mass: 0.7 },
      reducedMotion: 'user' as const,
    }),
    [],
  )

  return (
    <MotionConfig {...motion}>
      <AnimatePresence mode="wait">
        <div className="min-h-dvh overflow-x-clip">
          <div className="grain noise-mask" />
          <ParticlesBg />
          <Navbar lenis={lenis} />

          <main className="relative z-10">
            <Hero lenis={lenis} />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>
        </div>
      </AnimatePresence>
    </MotionConfig>
  )
}

