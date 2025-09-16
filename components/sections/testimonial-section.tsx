"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { RevealAnimation } from "@/components/animations/reveal-animation";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { Star } from "lucide-react";
import Image from "next/image";
import testimonialsData from "@/data/testimonials.json";

interface TestimonialProps {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
  project: string;
  industry: string;
}

function GoldenStar({
  filled = true,
  size = "md",
}: {
  filled?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.2, rotate: 15 }}
      transition={{ duration: 0.2 }}>
      <Star
        className={`${sizeClasses[size]} ${
          filled ? "fill-[#D4AF37] text-[#D4AF37]" : "text-gray-300"
        } transition-colors duration-200`}
      />
    </motion.div>
  );
}

function TestimonialCard({
  name,
  role,
  company,
  content,
  rating,
  avatar,
  project,
  industry,
}: TestimonialProps) {
  return (
    <StaggerItem>
      <motion.div
        whileHover={{
          y: -8,
          scale: 1.02,
          boxShadow: "0 20px 40px rgba(212, 175, 55, 0.15)",
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}>
        <Card className="bg-card border-border h-full overflow-hidden relative group">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-[#D4AF37]/5 opacity-0"
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />

          <CardContent className="p-6 relative z-10">
            <div className="flex items-center mb-4 gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}>
                  <GoldenStar
                    filled={i < rating}
                    size="md"
                  />
                </motion.div>
              ))}
            </div>

            <blockquote className="text-card-foreground mb-6 leading-relaxed italic text-sm lg:text-base">
              "{content}"
            </blockquote>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <motion.div
                  className="relative w-12 h-12 rounded-full overflow-hidden mr-4 border-2 border-[#D4AF37]/20"
                  whileHover={{ scale: 1.1, borderColor: "#D4AF37" }}
                  transition={{ duration: 0.3 }}>
                  {avatar ? (
                    <Image
                      src={avatar || "/placeholder.svg"}
                      alt={name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/10 flex items-center justify-center">
                      <span className="font-heading font-semibold text-[#D4AF37] text-sm">
                        {name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                </motion.div>
                <div>
                  <div className="font-semibold text-card-foreground text-sm lg:text-base">
                    {name}
                  </div>
                  <div className="text-xs lg:text-sm text-muted-foreground">
                    {role}, {company}
                  </div>
                  <div className="text-xs text-[#D4AF37] font-medium mt-1">
                    {project}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                  {industry}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </StaggerItem>
  );
}

export function TestimonialSection() {
  const testimonials = testimonialsData as TestimonialProps[];

  return (
    <section className="py-10 bg-muted relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 to-transparent" />
        <div className="absolute top-20 right-20 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-[#D4AF37] rounded-full blur-2xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealAnimation className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients
            have to say about Adexcell's premium services and exceptional
            results.
          </p>
        </RevealAnimation>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              {...testimonial}
            />
          ))}
        </StaggerContainer>

        <RevealAnimation
          delay={0.5}
          className="mt-10 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}>
              <div className="text-3xl lg:text-4xl font-bold text-[#D4AF37] mb-2">
                500+
              </div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </motion.div>
            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}>
              <div className="text-3xl lg:text-4xl font-bold text-[#D4AF37] mb-2">
                4.9/5
              </div>
              <div className="text-sm text-muted-foreground">
                Average Rating
              </div>
            </motion.div>
            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}>
              <div className="text-3xl lg:text-4xl font-bold text-[#D4AF37] mb-2">
                98%
              </div>
              <div className="text-sm text-muted-foreground">
                Client Satisfaction
              </div>
            </motion.div>
            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}>
              <div className="text-3xl lg:text-4xl font-bold text-[#D4AF37] mb-2">
                24/7
              </div>
              <div className="text-sm text-muted-foreground">
                Support Available
              </div>
            </motion.div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
}
