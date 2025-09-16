"use client"

import { motion } from "framer-motion"

export function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating geometric shapes */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 1.2,
            ease: "easeInOut",
          }}
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
        >
          <div
            className={`w-3 h-3 ${
              i % 3 === 0
                ? "bg-[#D4AF37]/20 rounded-full"
                : i % 3 === 1
                  ? "bg-primary/10 rotate-45"
                  : "bg-accent/15 rounded-sm"
            }`}
          />
        </motion.div>
      ))}

      {/* Gradient orbs */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full blur-xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1],
            x: [0, 50, 0],
            y: [0, -25, 0],
          }}
          transition={{
            duration: 12 + i * 3,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 2,
            ease: "easeInOut",
          }}
          style={{
            left: `${30 + i * 25}%`,
            top: `${40 + i * 15}%`,
            width: `${60 + i * 20}px`,
            height: `${60 + i * 20}px`,
            background: `radial-gradient(circle, ${
              i === 0 ? "rgba(212, 175, 55, 0.1)" : i === 1 ? "rgba(0, 0, 0, 0.05)" : "rgba(212, 175, 55, 0.05)"
            } 0%, transparent 70%)`,
          }}
        />
      ))}
    </div>
  )
}
