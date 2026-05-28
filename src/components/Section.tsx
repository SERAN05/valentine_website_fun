import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-4 py-24 md:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/10 via-violet-500/10 to-pink-500/10 blur-3xl" />
      </div>

      <div className="mb-10 md:mb-14">
        <div className="text-xs uppercase tracking-[0.35em] text-white/55">{eyebrow}</div>
        <div className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
          <span className="text-gradient">{title}</span>
        </div>
        <p className={cn('mt-4 max-w-2xl text-base text-white/70 md:text-lg')}>{subtitle}</p>
      </div>

      {children}
    </section>
  )
}

