"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

interface GoldenStarProps {
  filled: boolean
  delay?: number
  size?: "sm" | "md" | "lg"
}

export function GoldenStar({ filled, delay = 0, size = "md" }: GoldenStarProps) {
  const sizeClasses = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: -180 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.2, rotate: 5 }}
      transition={{
        delay,
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <Star
        className={`${sizeClasses[size]} transition-all duration-300 ${
          filled ? "text-[#D4AF37] fill-[#D4AF37] drop-shadow-sm" : "text-muted-foreground"
        }`}
        style={{
          filter: filled ? "drop-shadow(0 0 4px rgba(212, 175, 55, 0.3))" : "none",
        }}
      />
    </motion.div>
  )
}
