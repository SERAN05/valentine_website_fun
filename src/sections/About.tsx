import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Minimal. Confident. Startup-grade."
      subtitle="I build intelligent systems and premium interfaces — bridging AI, product engineering, and data to create high-impact outcomes."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal className="rounded-[26px] p-6 glass glow-ring">
          <div className="text-sm text-white/70 leading-relaxed">
            I’m <span className="text-white font-semibold">Seralathan C A</span>, an ambitious builder with a futuristic
            mindset. I work end-to-end — from ideation to deployment — creating AI applications, full-stack products,
            automation systems, and analytics dashboards that feel modern, fast, and precise.
          </div>
          <div className="mt-5 text-sm text-white/65 leading-relaxed">
            I care about two things: <span className="text-white/90">engineering excellence</span> and{' '}
            <span className="text-white/90">design that converts</span>. The result is a “digital experience” — not just
            pages.
          </div>
        </Reveal>

        <Reveal delay={0.08} className="rounded-[26px] p-6 glass">
          <div className="text-xs uppercase tracking-[0.32em] text-white/55">What I deliver</div>
          <ul className="mt-5 space-y-3 text-sm text-white/72">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-blue-400/80 shadow-[0_0_18px_rgba(96,165,250,.5)]" />
              Startup-grade product development with clean architecture.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-violet-400/80 shadow-[0_0_18px_rgba(167,139,250,.5)]" />
              AI & ML applications: insights, automation, and intelligent UX.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-pink-400/80 shadow-[0_0_18px_rgba(251,113,133,.5)]" />
              Data analytics and dashboards that communicate clearly.
            </li>
          </ul>

          <div className="mt-7 grid grid-cols-3 gap-3">
            {[
              { k: 'Speed', v: 'Fast builds' },
              { k: 'Quality', v: 'Polished UI' },
              { k: 'Impact', v: 'Real outcomes' },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <div className="text-xs text-white/55">{s.k}</div>
                <div className="mt-1 text-sm font-semibold">{s.v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

