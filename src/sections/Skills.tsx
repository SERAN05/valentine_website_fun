import { motion } from 'framer-motion'
import { Brain, Code2, Database, LineChart, Zap } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { cn } from '../lib/cn'

const skills = [
  { label: 'AI / ML', icon: Brain, color: 'from-blue-400/25 to-blue-400/5' },
  { label: 'Full-Stack', icon: Code2, color: 'from-violet-400/25 to-violet-400/5' },
  { label: 'Data', icon: LineChart, color: 'from-pink-400/25 to-pink-400/5' },
  { label: 'Databases', icon: Database, color: 'from-blue-400/20 to-pink-400/10' },
  { label: 'Automation', icon: Zap, color: 'from-violet-400/20 to-blue-400/10' },
]

const bars = [
  { label: 'TypeScript / React', value: 88 },
  { label: 'Node / APIs', value: 82 },
  { label: 'Python / AI', value: 86 },
  { label: 'Data Analytics', value: 80 },
  { label: 'System Design', value: 78 },
]

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="A modern stack with real-world depth."
      subtitle="Tech that ships fast, scales cleanly, and feels premium. Animated badges, glow progress, and scroll-triggered motion."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal className="rounded-[26px] p-6 glass">
          <div className="text-xs uppercase tracking-[0.32em] text-white/55">Core strengths</div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.08 } },
            }}
            className="mt-5 flex flex-wrap gap-3"
          >
            {skills.map((s) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.label}
                  variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                  className={cn(
                    'group inline-flex items-center gap-2 rounded-2xl px-4 py-3 ring-1 ring-white/10',
                    'bg-gradient-to-b',
                    s.color,
                    'hover:bg-white/8 transition',
                  )}
                >
                  <Icon className="h-4 w-4 text-white/85 transition group-hover:scale-110" />
                  <span className="text-sm font-semibold tracking-tight text-white/85">{s.label}</span>
                </motion.div>
              )
            })}
          </motion.div>
        </Reveal>

        <Reveal delay={0.08} className="rounded-[26px] p-6 glass glow-ring">
          <div className="text-xs uppercase tracking-[0.32em] text-white/55">Tech stack fluency</div>
          <div className="mt-6 space-y-4">
            {bars.map((b, idx) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: idx * 0.05 }}
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/75">{b.label}</span>
                  <span className="text-white/55">{b.value}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/8 ring-1 ring-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${b.value}%` }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1.0, ease: [0.2, 0.8, 0.2, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-400 via-violet-400 to-pink-400 shadow-[0_0_22px_rgba(124,58,237,.35)]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

