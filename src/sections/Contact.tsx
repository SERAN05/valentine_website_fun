import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { cn } from '../lib/cn'

function Field({
  label,
  name,
  type = 'text',
  placeholder,
}: {
  label: string
  name: string
  type?: string
  placeholder: string
}) {
  return (
    <label className="block">
      <div className="mb-2 text-xs uppercase tracking-[0.32em] text-white/55">{label}</div>
      <motion.input
        whileFocus={{ scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        name={name}
        type={type}
        placeholder={placeholder}
        className={cn(
          'w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35',
          'ring-1 ring-white/10 outline-none transition',
          'focus:ring-white/20 focus:bg-white/7',
        )}
      />
    </label>
  )
}

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s build something premium."
      subtitle="If you’re a startup, recruiter, or premium client: I can help you ship fast, scale cleanly, and look world-class."
    >
      <div className="grid gap-6 md:grid-cols-[1.1fr_.9fr]">
        <Reveal className="relative overflow-hidden rounded-[28px] p-[1px]">
          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-r from-blue-500/35 via-violet-500/30 to-pink-500/30 blur-xl" />
          <div className="relative rounded-[28px] bg-black/35 p-6 ring-1 ring-white/10 backdrop-blur-xl">
            <div className="text-sm font-semibold tracking-tight">Hire me</div>
            <p className="mt-2 text-sm text-white/70">
              Send a message — I’ll reply with next steps, timeline, and a plan.
            </p>

            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                // UI demo form. Replace with your backend/email provider when ready.
                const data = new FormData(e.currentTarget)
                const name = String(data.get('name') ?? '')
                const email = String(data.get('email') ?? '')
                const message = String(data.get('message') ?? '')
                const subject = encodeURIComponent(`Portfolio inquiry — ${name || 'New message'}`)
                const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`)
                window.location.href = `mailto:seralathan@example.com?subject=${subject}&body=${body}`
              }}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Name" name="name" placeholder="Your name" />
                <Field label="Email" name="email" type="email" placeholder="you@company.com" />
              </div>

              <label className="block">
                <div className="mb-2 text-xs uppercase tracking-[0.32em] text-white/55">Message</div>
                <motion.textarea
                  whileFocus={{ scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  name="message"
                  rows={5}
                  placeholder="Tell me what you’re building. I’ll respond with a plan."
                  className={cn(
                    'w-full resize-none rounded-2xl bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35',
                    'ring-1 ring-white/10 outline-none transition',
                    'focus:ring-white/20 focus:bg-white/7',
                  )}
                />
              </label>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  'group inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold',
                  'bg-gradient-to-r from-blue-500/25 via-violet-500/22 to-pink-500/20 ring-1 ring-white/10',
                  'shadow-glow transition hover:bg-white/10',
                )}
                type="submit"
              >
                Send message
                <Send className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>
            </form>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="rounded-[28px] p-6 glass glow-ring">
          <div className="text-xs uppercase tracking-[0.32em] text-white/55">Links</div>
          <div className="mt-4 text-sm text-white/70 leading-relaxed">
            Prefer async? Reach out via email or connect on social. I’m open to AI product roles, full-stack work, and
            premium client projects.
          </div>

          <div className="mt-6 space-y-3">
            {[
              { label: 'Email', icon: Mail, href: 'mailto:seralathan@example.com' },
              { label: 'GitHub', icon: Github, href: 'https://github.com/' },
              { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/' },
            ].map((s) => {
              const Icon = s.icon
              return (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                  whileHover={{ y: -2 }}
                  className={cn(
                    'group flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 transition',
                    'hover:bg-white/8 hover:ring-white/15',
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-white/6 p-3 ring-1 ring-white/10 shadow-glow-sm">
                      <Icon className="h-4 w-4 text-white/85" />
                    </div>
                    <div className="text-sm font-semibold tracking-tight text-white/80">{s.label}</div>
                  </div>
                  <span className="text-xs uppercase tracking-[0.32em] text-white/45 transition group-hover:text-white/60">
                    Open
                  </span>
                </motion.a>
              )
            })}
          </div>

          <div className="mt-7 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="text-xs uppercase tracking-[0.32em] text-white/55">Availability</div>
            <div className="mt-2 text-sm text-white/75">
              Open for new opportunities • Remote-friendly • India
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 text-center text-xs text-white/45">
        © {new Date().getFullYear()} Seralathan C A — crafted with cinematic motion.
      </div>
    </Section>
  )
}

