"use client";

import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";

export function CallToActionButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      {/* Call Now Button */}
      <motion.a
        href="https://wa.me/8801827460000"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-green-500 to-green-600 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        <Phone size={20} />
        Call Now
        {/* Subtle glow effect */}
        <span className="absolute inset-0 rounded-full bg-green-400/20 opacity-0 hover:opacity-30 transition-all duration-300 blur-xl"></span>
      </motion.a>

      {/* Mail Now Button */}
      <motion.a
        href="mailto:info.adexcell@gmail.com"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-3 rounded-full font-semibold text-primary border-2 border-primary bg-transparent shadow-lg hover:bg-primary hover:text-white hover:shadow-xl transition-all duration-300 overflow-hidden">
        <Mail size={20} />
        Mail Now
        {/* Subtle glow effect */}
        <span className="absolute inset-0 rounded-full bg-primary/20 opacity-0 hover:opacity-30 transition-all duration-300 blur-xl"></span>
      </motion.a>
    </div>
  );
}
