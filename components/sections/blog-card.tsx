"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface BlogPostProps {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishDate: string;
  readTime: string;
  image: string;
  slug: string;
  featured?: boolean;
}

export function BlogCard({
  title,
  excerpt,
  category,
  author,
  publishDate,
  readTime,
  image,
  slug,
  featured,
}: BlogPostProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}>
      <Card
        className={`group hover:shadow-xl transition-all duration-500 bg-card border-border overflow-hidden relative ${
          featured ? "lg:col-span-2" : ""
        }`}>
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-[#D4AF37]/10 opacity-0 z-10"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />

        <div
          className={`${
            featured ? "aspect-[2/1]" : "aspect-video"
          } bg-muted relative overflow-hidden`}>
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 66vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
          />
          <div className="absolute top-4 left-4 z-20">
            <motion.span
              className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium shadow-lg"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              }}
              transition={{ duration: 0.2 }}>
              {category}
            </motion.span>
          </div>
          <motion.div
            className="absolute inset-0 bg-black/20 opacity-0 z-10"
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <CardContent className="p-6 relative z-20">
          <motion.h3
            className={`font-heading font-semibold text-card-foreground mb-3 group-hover:text-[#D4AF37] transition-colors duration-300 ${
              featured ? "text-2xl" : "text-xl"
            }`}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}>
            <Link
              href={`/blog/${slug}`}
              className="hover:underline">
              {title}
            </Link>
          </motion.h3>

          <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-3">
            {excerpt}
          </p>

          <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
            <div className="flex items-center space-x-4">
              <motion.div
                className="flex items-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}>
                <Calendar className="h-4 w-4 mr-1 text-[#D4AF37]" />
                {publishDate}
              </motion.div>
              <motion.div
                className="flex items-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}>
                <Clock className="h-4 w-4 mr-1 text-[#D4AF37]" />
                {readTime}
              </motion.div>
            </div>
            <span className="font-medium group-hover:text-[#D4AF37] transition-colors duration-300">
              {author}
            </span>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              className="bg-transparent hover:text-white group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-[#D4AF37] group-hover:text-white group-hover:border-[#D4AF37] transition-all duration-500 relative overflow-hidden"
              asChild>
              <Link
                href={`/blog/${slug}`}
                className="relative z-10">
                <motion.span
                  whileHover={{ x: -5 }}
                  transition={{ duration: 0.3 }}>
                  Read More
                </motion.span>
                <motion.div
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block ml-2">
                  <ArrowRight className="h-4 w-4" />
                </motion.div>
              </Link>
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
