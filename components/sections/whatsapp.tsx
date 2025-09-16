"use client";

import { motion, useAnimation } from "framer-motion";
import { useState, useEffect } from "react";

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  const glowControl = useAnimation();

  const gradientColors = [
    "#FFD700",
    "#FFEA00",
    "#FFC107",
    "#FFB300",
    "#FFF176",
  ];

  // Glow + color cycle animation
  useEffect(() => {
    glowControl.start({
      boxShadow: [
        "0 0 20px rgba(212,175,55,0.3)",
        "0 0 50px rgba(212,175,55,0.6)",
        "0 0 20px rgba(212,175,55,0.3)",
      ],
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
    });
  }, [glowControl]);

  return (
    <motion.div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50">
      <motion.a
        href="https://wa.me/8801827460000"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        initial={{ scale: 1, rotate: 0 }}
        animate={{
          scale: [1, 1.08, 1],
          rotate: [0, 3, -3, 0],
          boxShadow: [
            "0 0 20px rgba(212,175,55,0.3)",
            "0 0 50px rgba(212,175,55,0.6)",
            "0 0 20px rgba(212,175,55,0.3)",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative p-4 sm:p-5 rounded-full cursor-pointer bg-gradient-to-br from-green-500 via-green-400 to-yellow-400 text-white shadow-2xl flex items-center justify-center">
        {/* WhatsApp Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 sm:h-7 sm:w-7"
          fill="currentColor"
          viewBox="0 0 24 24">
          <path d="M20.52 3.48A11.88 11.88 0 0 0 12 .6a11.37 11.37 0 0 0-9.82 16.94L.6 23.4l6.13-1.92A11.37 11.37 0 0 0 12 23.4h.01A11.88 11.88 0 0 0 20.52 3.48ZM12 21.06a9.33 9.33 0 0 1-4.76-1.3l-.34-.2-3.64 1.14 1.19-3.55-.23-.37a9.34 9.34 0 1 1 7.78 4.28ZM17 14.4c-.29-.14-1.7-.84-1.96-.94s-.46-.14-.66.14-.76.94-.94 1.13-.35.21-.64.07a7.61 7.61 0 0 1-2.23-1.38 8.31 8.31 0 0 1-1.54-1.91c-.16-.28 0-.43.12-.57.12-.12.28-.29.42-.43.14-.14.18-.24.28-.4.1-.19.05-.36-.02-.5-.07-.14-.66-1.58-.9-2.16-.24-.57-.48-.5-.66-.5h-.57c-.19 0-.5.07-.76.36s-1 1-1 2.43 1 2.83 1.14 3.02c.14.19 2 3.05 4.86 4.28.68.3 1.21.48 1.62.61.68.22 1.29.19 1.77.12.54-.08 1.7-.7 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.54-.33Z" />
        </svg>

        {/* Hover Sparkle Explosion */}
        {[...Array(20)].map((_, i) => {
          const color = gradientColors[i % gradientColors.length];
          const size = 1 + Math.random() * 3;
          const rotation = Math.random() * 360;
          return (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: size + "px",
                height: size + "px",
                backgroundColor: color,
              }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: hovered
                  ? Math.random() * 80 - 40
                  : [0, (i + 1) * 6, -(i + 1) * 6],
                y: hovered
                  ? Math.random() * -80
                  : [0, -(i + 1) * 6, (i + 1) * 6],
                rotate: rotation,
                scale: hovered ? [1, 1.6, 1] : [1, 1.2, 1],
              }}
              transition={{
                duration: 1 + Math.random() * 0.8,
                repeat: Infinity,
                delay: Math.random(),
                ease: "easeInOut",
              }}
            />
          );
        })}

        {/* 360° Halo Glitter + Smooth Rotation + Color Cycle */}
        {[...Array(25)].map((_, i) => {
          const angle = (i / 25) * 360;
          const radius = 28 + Math.random() * 15;
          const size = 1 + Math.random() * 2;
          return (
            <motion.div
              key={`halo-${i}`}
              className="absolute rounded-full opacity-25"
              style={{
                width: size + "px",
                height: size + "px",
                top: `${50 - size / 2}%`,
                left: `${50 - size / 2}%`,
              }}
              animate={{
                x: radius * Math.cos((angle * Math.PI) / 180),
                y: radius * Math.sin((angle * Math.PI) / 180),
                rotate: [0, 360],
                backgroundColor: [
                  "#FFD700",
                  "#FFEA00",
                  "#FFC107",
                  "#FFB300",
                  "#FFF176",
                ],
              }}
              transition={{
                duration: 6 + Math.random() * 2,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.1,
              }}
            />
          );
        })}

        {/* Twinkling Floating Tiny Particles */}
        {[...Array(15)].map((_, i) => {
          const size = 0.5 + Math.random() * 1.5;
          const radius = 40 + Math.random() * 20;
          const angle = Math.random() * 360;
          return (
            <motion.div
              key={`twinkle-${i}`}
              className="absolute rounded-full opacity-30"
              style={{
                width: size + "px",
                height: size + "px",
                top: `${50 - size / 2}%`,
                left: `${50 - size / 2}%`,
              }}
              animate={{
                x: radius * Math.cos((angle * Math.PI) / 180),
                y: radius * Math.sin((angle * Math.PI) / 180),
                opacity: [0.1, 0.8, 0.1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1,
              }}
            />
          );
        })}
      </motion.a>
    </motion.div>
  );
}
