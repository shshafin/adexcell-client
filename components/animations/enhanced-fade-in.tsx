"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface EnhancedFadeInProps {
  children: ReactNode
  delay?: number
  direction?: "up" | "down" | "left" | "right"
  className?: string
  scale?: boolean
  blur?: boolean
}

export function EnhancedFadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
  scale = false,
  blur = false,
}: EnhancedFadeInProps) {
  const directions = {
    up: { y: 60, x: 0 },
    down: { y: -60, x: 0 },
    left: { y: 0, x: 60 },
    right: { y: 0, x: -60 },
  }

  const initialState = {
    opacity: 0,
    ...directions[direction],
    ...(scale && { scale: 0.8 }),
    ...(blur && { filter: "blur(10px)" }),
  }

  const animateState = {
    opacity: 1,
    y: 0,
    x: 0,
    ...(scale && { scale: 1 }),
    ...(blur && { filter: "blur(0px)" }),
  }

  return (
    <motion.div
      initial={initialState}
      whileInView={animateState}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
