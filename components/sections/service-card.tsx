"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  icon: LucideIcon;
  href?: string;
  onClick?: () => void;
}

export function ServiceCard({
  title,
  description,
  features,
  icon: Icon,
  href,
  onClick,
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -12, scale: 1.03 }}
      transition={{ duration: 0.4 }}
      style={{ transformStyle: "preserve-3d" }}
      className="relative">
      <div className="bg-card border-border h-full relative overflow-hidden rounded-xl shadow-md p-6">
        {/* Icon + Title */}
        <div className="text-center mb-4">
          <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl w-fit">
            <Icon className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold text-card-foreground">
            {title}
          </h3>
          <p className="text-muted-foreground">{description}</p>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center text-sm text-muted-foreground">
              <span className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Button / Link */}
        {href ? (
          <motion.a
            href={href}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full  inline-flex justify-center items-center px-4 py-2 border border-black rounded-lg bg-transparent text-black hover:bg-gradient-to-r hover:from-primary hover:to-[#D4AF37] hover:text-white transition-all duration-500"
            onClick={() => console.log("Link clicked!")}>
            Learn More
            <ArrowRight className="ml-2 h-4 w-4" />
          </motion.a>
        ) : (
          <motion.button
            onClick={() => {
              console.log("Button clicked!");
              onClick?.();
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full inline-flex justify-center items-center px-4 py-2 border border-[#D4AF37] rounded-lg bg-transparent text-white hover:bg-gradient-to-r hover:from-primary hover:to-[#D4AF37] transition-all duration-500">
            Learn More
            <ArrowRight className="ml-2 h-4 w-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
