"use client";

import { motion } from "framer-motion";
import Link from "next/link"; // 1. Added Link import
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";

interface ProjectProps {
  title: string;
  category: string;
  description: string;
  image: string;
  href?: string;
}

function ProjectCard({
  title,
  category,
  description,
  image,
  href,
}: ProjectProps) {
  // 2. Created the card content as a variable to keep the return clean
  const CardContentComponent = (
    <Card className="group hover:shadow-xl transition-all duration-300 bg-card border-border overflow-hidden h-full">
      <div className="aspect-video bg-muted relative overflow-hidden">
        <motion.img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
        {/* Overlay with Icon */}
        <motion.div
          className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}>
          <motion.div
            initial={{ scale: 0.8 }}
            whileHover={{ scale: 1 }}
            transition={{ duration: 0.2 }}>
            <ExternalLink className="h-8 w-8 text-white" />
          </motion.div>
        </motion.div>
      </div>
      <CardContent className="p-6">
        <div className="text-sm text-accent font-medium mb-2">{category}</div>
        <h3 className="font-heading font-semibold text-xl text-card-foreground mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );

  return (
    <StaggerItem>
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="h-full" // Ensure height consistency
      >
        {/* 3. Conditionally wrap with Link if href exists */}
        {href ? (
          <Link
            href={href}
            className="block h-full cursor-pointer">
            {CardContentComponent}
          </Link>
        ) : (
          CardContentComponent
        )}
      </motion.div>
    </StaggerItem>
  );
}

export function PortfolioPreview() {
  const projects = [
    {
      title: "Apple Gadgets: Premier Tech & Lifestyle Store",
      category: "E-commerce Development",
      description:
        "A leading e-commerce platform specializing in genuine Apple products, smartphones, and premium accessories. Features dynamic pricing, pre-order capabilities, and a seamless mobile shopping experience.",
      image: "/apple.png",
      href: "/portfolio/apple-gadgets-bd",
    },
    {
      title: "Dazzle: Premium Electronics & Gadget Store",
      category: "E-commerce Development",
      description:
        "A comprehensive e-commerce platform for high-end electronics, laptops, and accessories. Features advanced product filtering, warranty verification systems, and a high-performance cart for tech enthusiasts.",
      image: "/e.png",
      href: "/portfolio/dazzle-electronics",
    },
    {
      title: "OpShop BD: Cross-Border E-commerce",
      category: "E-commerce Development",
      description:
        "A specialized e-commerce platform facilitating direct product sourcing from China. Features a robust order management system handling international shipping statuses and local delivery tracking.",
      image: "/opshop-preview.png",
      href: "/portfolio/opshop-bd-ecommerce",
    },
  ];

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Take a look at some of our recent work and see how we've helped
            businesses achieve their digital goals.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
            />
          ))}
        </StaggerContainer>

        <FadeIn className="text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              className="bg-transparent"
              asChild>
              <Link href="/portfolio">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
