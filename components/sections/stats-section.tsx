"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface StatProps {
  number: string;
  label: string;
  description: string;
}

function StatCard({ number, label, description }: StatProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayNumber, setDisplayNumber] = useState("0");

  useEffect(() => {
    if (isInView) {
      // Extract numeric value for animation
      const numericValue = Number.parseInt(number.replace(/[^\d]/g, ""));
      if (!isNaN(numericValue)) {
        let current = 0;
        const increment = numericValue / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= numericValue) {
            setDisplayNumber(number);
            clearInterval(timer);
          } else {
            setDisplayNumber(
              Math.floor(current) + number.replace(/[\d]/g, "").slice(-1)
            );
          }
        }, 30);
        return () => clearInterval(timer);
      } else {
        setDisplayNumber(number);
      }
    }
  }, [isInView, number]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="text-center">
      <motion.div
        className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-2"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.2 }}>
        {displayNumber}
      </motion.div>
      <div className="font-semibold text-lg text-foreground mb-1">{label}</div>
      <div className="text-muted-foreground text-sm">{description}</div>
    </motion.div>
  );
}

export function StatsSection() {
  const stats = [
    {
      number: "500+",
      label: "Projects Completed",
      description: "Successfully delivered projects",
    },
    {
      number: "98%",
      label: "Client Satisfaction",
      description: "Happy clients worldwide",
    },
    {
      number: "5+",
      label: "Years Experience",
      description: "In digital solutions",
    },
    {
      number: "24/7",
      label: "Support Available",
      description: "Round-the-clock assistance",
    },
  ];

  return (
    <section className="py-10 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              {...stat}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
