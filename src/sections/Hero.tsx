import type Lenis from 'lenis'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, Sparkles } from 'lucide-react'

export function Hero({ lenis }: { lenis: Lenis | null }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 900], [0, 140])
  const blur = useTransform(scrollY, [0, 500], ['blur(0px)', 'blur(10px)'])
  const opacity = useTransform(scrollY, [0, 480], [1, 0])

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-28 md:pt-32">
        <div className="relative rounded-[28px] p-[1px]">
          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-r from-blue-500/35 via-violet-500/30 to-pink-500/30 blur-xl" />
          <div className="relative overflow-hidden rounded-[28px] glass">
            <motion.div
              style={{ y, filter: blur, opacity }}
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl" />
              <div className="absolute top-12 right-[-7rem] h-96 w-96 rounded-full bg-violet-500/22 blur-3xl" />
              <div className="absolute bottom-[-7rem] left-1/3 h-96 w-96 rounded-full bg-pink-500/18 blur-3xl" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,.10),transparent_55%)]" />
            </motion.div>

            <div className="relative z-10 px-6 py-16 md:px-12 md:py-20">
              <motion.div
                initial={{ opacity: 0, y: 12, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70 ring-1 ring-white/10"
              >
                <Sparkles className="h-4 w-4 text-violet-300" />
                Premium portfolio experience
              </motion.div>

              <div className="mt-8 grid items-end gap-10 md:grid-cols-[1.3fr_.7fr]">
                <div>
                  <motion.h1
                    initial={{ opacity: 0, y: 20, filter: 'blur(18px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1.05, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
                    className="text-balance text-4xl font-semibold tracking-tight md:text-6xl"
                  >
                    Building the <span className="text-gradient">Future</span> with AI & Code
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 12, filter: 'blur(12px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.95, delay: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                    className="mt-5 max-w-xl text-pretty text-base text-white/72 md:text-lg"
                  >
                    I’m <span className="text-white">Seralathan C A</span> — an AI Developer, Full-Stack Engineer, and
                    Data Analyst based in India. I design startup-grade products, automation systems, and intelligent
                    digital experiences that feel premium, fast, and alive.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.28 }}
                    className="mt-8 flex flex-col gap-3 sm:flex-row"
                  >
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault()
                        const target = document.querySelector('#contact') as HTMLElement | null
                        if (target) {
                          lenis?.scrollTo(target, { offset: -96, duration: 1.15 })
                          if (!lenis)
                            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                      }}
                      className="group inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold tracking-tight text-white ring-1 ring-white/10 shadow-glow-sm transition hover:bg-white/10"
                    >
                      Hire me
                      <ArrowDownRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                    </a>

                    <a
                      href="#projects"
                      onClick={(e) => {
                        e.preventDefault()
                        const target = document.querySelector('#projects') as HTMLElement | null
                        if (target) {
                          lenis?.scrollTo(target, { offset: -96, duration: 1.15 })
                          if (!lenis)
                            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                      }}
                      className="inline-flex items-center justify-center rounded-2xl bg-white/5 px-5 py-3 text-sm font-semibold tracking-tight text-white/85 ring-1 ring-white/10 transition hover:bg-white/8 hover:text-white"
                    >
                      View projects
                    </a>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 18, filter: 'blur(16px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1.0, delay: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                  className="relative"
                >
                  <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-blue-500/20 via-violet-500/18 to-pink-500/18 blur-2xl" />
                  <div className="relative rounded-[26px] border border-white/10 bg-black/30 p-6 backdrop-blur-xl">
                    <div className="text-xs uppercase tracking-[0.32em] text-white/55">Creator profile</div>
                    <div className="mt-3 text-lg font-semibold tracking-tight">Seralathan C A</div>
                    <div className="mt-1 text-sm text-white/70">
                      AI Developer • Full-Stack Engineer • Data Analyst
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                        <div className="text-white/55">Focus</div>
                        <div className="mt-1 font-semibold">AI products</div>
                      </div>
                      <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                        <div className="text-white/55">Strength</div>
                        <div className="mt-1 font-semibold">Systems</div>
                      </div>
                      <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                        <div className="text-white/55">Style</div>
                        <div className="mt-1 font-semibold">Premium UI</div>
                      </div>
                      <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                        <div className="text-white/55">Location</div>
                        <div className="mt-1 font-semibold">India</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="pointer-events-none absolute -bottom-10 left-1/2 h-24 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-pink-500/20 blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      <motion.div
        style={{ opacity }}
        className="pointer-events-none mx-auto mt-10 hidden max-w-6xl px-4 md:block"
      >
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/45">
          <span>Premium • Futuristic • Bold</span>
          <span>Scroll</span>
        </div>
      </motion.div>
    </section>
  )
}

