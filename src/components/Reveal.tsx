import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

const blurIn: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(14px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      variants={blurIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1], delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

