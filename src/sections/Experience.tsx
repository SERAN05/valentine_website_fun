import { motion } from 'framer-motion'
import { Award, Briefcase, Rocket } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'

const timeline = [
  {
    year: '2026',
    title: 'AI Product Builder',
    desc: 'Building AI-first products with polished UX, deployable architecture, and measurable impact.',
    icon: Rocket,
  },
  {
    year: '2025',
    title: 'Full-Stack Engineering',
    desc: 'Shipping web apps end-to-end: responsive UI, APIs, integrations, and performance tuning.',
    icon: Briefcase,
  },
  {
    year: '2024',
    title: 'Data Analytics & Visualization',
    desc: 'Insights, dashboards, and analytics workflows that drive business decisions.',
    icon: Award,
  },
]

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Momentum, proof, and craft."
      subtitle="A clean startup-style timeline with sliding motion — designed to feel premium and intentional."
    >
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-blue-400/0 via-white/15 to-pink-400/0 md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-6">
          {timeline.map((t, idx) => {
            const Icon = t.icon
            const side = idx % 2 === 0 ? 'md:pr-10 md:justify-end' : 'md:pl-10 md:justify-start'
            const align = idx % 2 === 0 ? 'md:text-right' : 'md:text-left'
            return (
              <Reveal key={t.year} delay={idx * 0.06}>
                <div className={`relative flex ${side}`}>
                  <div className={`w-full md:w-1/2 ${align}`}>
                    <motion.div
                      initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24, filter: 'blur(12px)' }}
                      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                      className="rounded-[26px] bg-black/35 p-6 backdrop-blur-xl ring-1 ring-white/10 shadow-[0_0_0_1px_rgba(255,255,255,.05),0_30px_80px_rgba(0,0,0,.55)]"
                    >
                      <div className="flex items-center gap-3 md:justify-between">
                        <div className="inline-flex items-center gap-2">
                          <div className="rounded-2xl bg-white/6 p-3 ring-1 ring-white/10 shadow-glow-sm">
                            <Icon className="h-5 w-5 text-white/85" />
                          </div>
                          <div className="text-xs uppercase tracking-[0.32em] text-white/55">{t.year}</div>
                        </div>
                      </div>

                      <div className="mt-4 text-lg font-semibold tracking-tight text-white">{t.title}</div>
                      <p className="mt-2 text-sm leading-relaxed text-white/72">{t.desc}</p>
                    </motion.div>
                  </div>

                  <div className="absolute left-4 top-8 h-3 w-3 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 shadow-[0_0_24px_rgba(124,58,237,.5)] md:left-1/2 md:-translate-x-1/2" />
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

