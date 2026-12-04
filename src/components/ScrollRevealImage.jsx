import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

export default function ScrollRevealImage({ className, children }) {
  const ref = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  // Reveal as soon as any part of the image enters the viewport, then keep it open.
  const isInView = useInView(ref, { once: true, amount: 0 })
  const hiddenClip = 'inset(0% 50% 0% 50%)'
  const openClip = 'inset(0% 0% 0% 0%)'

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ clipPath: prefersReducedMotion ? openClip : hiddenClip }}
      animate={{ clipPath: prefersReducedMotion || isInView ? openClip : hiddenClip }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
