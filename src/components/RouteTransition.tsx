import { useRouterState } from '@tanstack/react-router'
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from 'motion/react'
import type { ReactNode } from 'react'
import { routeTransition } from '#/lib/motion.ts'

export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const shouldReduceMotion = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={pathname}
          className="route-motion-frame"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : routeTransition}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  )
}
