import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import type Lenis from 'lenis'
import { cn } from '../lib/cn'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Hire Me', href: '#contact' },
]

export function Navbar({ lenis }: { lenis: Lenis | null }) {
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })
  const opacity = useTransform(scrollYProgress, [0, 0.08], [0, 1])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        style={{ opacity }}
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/35 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4">
        <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 glass glow-ring">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              lenis?.scrollTo(0, { duration: 1.15 })
              if (!lenis) window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="group flex items-center gap-2"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-400/25 via-violet-400/25 to-pink-400/25 ring-1 ring-white/10 shadow-[0_0_40px_rgba(124,58,237,.25)]" />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">
                Seralathan <span className="text-white/70">C A</span>
              </div>
              <div className="text-[11px] text-white/55">AI Developer • Full-Stack</div>
            </div>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  const target = document.querySelector(l.href) as HTMLElement | null
                  if (target) {
                    lenis?.scrollTo(target, { offset: -96, duration: 1.15 })
                    if (!lenis)
                      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                }}
                className={cn(
                  'rounded-xl px-3 py-2 text-sm text-white/70 transition',
                  'hover:text-white hover:bg-white/5',
                )}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              const target = document.querySelector('#contact') as HTMLElement | null
              if (target) {
                lenis?.scrollTo(target, { offset: -96, duration: 1.15 })
                if (!lenis) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            }}
            className={cn(
              'rounded-xl px-3 py-2 text-sm font-semibold tracking-tight',
              'bg-gradient-to-r from-blue-400/20 via-violet-400/18 to-pink-400/18 ring-1 ring-white/10',
              'hover:bg-white/10 hover:ring-white/15 transition shadow-glow-sm',
            )}
          >
            Let’s build
          </a>
        </div>

        <motion.div className="mt-3 h-[2px] w-full origin-left bg-gradient-to-r from-blue-400 via-violet-400 to-pink-400">
          <motion.div style={{ scaleX: bar }} className="h-full w-full origin-left" />
        </motion.div>
      </div>
    </header>
  )
}

