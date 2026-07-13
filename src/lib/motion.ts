import type { Transition, Variants } from 'motion/react'

export const enterEase = [0.16, 1, 0.3, 1] as const

export const routeTransition: Transition = {
  duration: 0.22,
  ease: enterEase,
}

export const panelVariants: Variants = {
  hidden: { opacity: 0, x: 8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.2, ease: enterEase },
  },
  exit: {
    opacity: 0,
    x: 4,
    transition: { duration: 0.12, ease: 'easeIn' },
  },
}

export const resultListVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.03,
      staggerChildren: 0.035,
    },
  },
}

export const resultItemVariants: Variants = {
  hidden: { opacity: 0, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, ease: enterEase },
  },
}

export const scoreTransition: Transition = {
  duration: 0.24,
  ease: enterEase,
  delay: 0.08,
}
