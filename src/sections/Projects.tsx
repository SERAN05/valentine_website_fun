import { motion, useScroll, useTransform } from 'framer-motion'
import Tilt from 'react-parallax-tilt'
import { ArrowUpRight, Cpu, Sparkles, Wand2 } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { cn } from '../lib/cn'
import { useRef } from 'react'

const projects = [
  {
    title: 'AI Product Assistant',
    desc: 'An intelligent assistant that turns messy requirements into structured product specs, tasks, and UI copy.',
    tags: ['LLMs', 'RAG', 'TypeScript', 'UX'],
    icon: Sparkles,
    accent: 'from-blue-400/25 via-violet-400/20 to-pink-400/15',
  },
  {
    title: 'Automation Control Tower',
    desc: 'A dashboard to orchestrate workflows, monitor jobs, and ship reliable automation at scale.',
    tags: ['Automation', 'Observability', 'APIs', 'Systems'],
    icon: Wand2,
    accent: 'from-violet-400/25 via-blue-400/18 to-pink-400/10',
  },
  {
    title: 'Analytics & Visualization Suite',
    desc: 'High-signal metrics, interactive charts, and decision-ready insights with premium UI patterns.',
    tags: ['Data', 'Dashboards', 'Storytelling', 'Performance'],
    icon: Cpu,
    accent: 'from-pink-400/22 via-violet-400/16 to-blue-400/12',
  },
]

function ProjectCard(p: (typeof projects)[number]) {
  const Icon = p.icon
  return (
    <Tilt
      tiltMaxAngleX={10}
      tiltMaxAngleY={10}
      glareEnable
      glareMaxOpacity={0.22}
      glareColor="rgba(167,139,250,0.7)"
      glarePosition="all"
      scale={1.02}
      transitionSpeed={1200}
      className="rounded-[26px]"
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className={cn(
          'group relative overflow-hidden rounded-[26px] border border-white/10 bg-black/35 p-6 backdrop-blur-xl',
          'shadow-[0_0_0_1px_rgba(255,255,255,.05),0_30px_80px_rgba(0,0,0,.55)]',
        )}
      >
        <div className={cn('absolute inset-0 opacity-70', 'bg-gradient-to-br', p.accent)} />
        <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,.16),transparent_55%)]" />

        <div className="relative">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="rounded-2xl bg-white/6 p-3 ring-1 ring-white/10 shadow-glow-sm">
                <Icon className="h-5 w-5 text-white/85" />
              </div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/55">Featured</div>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 text-sm font-semibold text-white/75 transition group-hover:text-white"
            >
              Details
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="mt-5 text-xl font-semibold tracking-tight">{p.title}</div>
          <p className="mt-3 text-sm leading-relaxed text-white/72">{p.desc}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-white/6 px-3 py-1 text-xs font-semibold text-white/75 ring-1 ring-white/10"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-10 left-1/2 h-24 w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-pink-500/20 blur-2xl opacity-0 transition duration-500 group-hover:opacity-100" />
      </motion.div>
    </Tilt>
  )
}

export function Projects() {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])
  const scale = useTransform(scrollYProgress, [0, 1], [0.98, 1.02])

  return (
    <div ref={ref}>
      <Section
        id="projects"
        eyebrow="Projects"
        title="Digital systems with cinematic UX."
        subtitle="Dark glass UI with neon glow, parallax motion, and hover expansion — designed to feel like a premium product."
      >
        <motion.div style={{ y, scale }} className="grid gap-5 md:grid-cols-3">
          {projects.map((p, idx) => (
            <Reveal key={p.title} delay={idx * 0.06}>
              <ProjectCard {...p} />
            </Reveal>
          ))}
        </motion.div>
      </Section>
    </div>
  )
}

