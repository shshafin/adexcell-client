"use client";

import { useState, useEffect, ReactNode } from "react";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { BlogCard } from "@/components/sections/blog-card";
import { Button } from "@/components/ui/button";
import { RevealAnimation } from "@/components/animations/reveal-animation";
import {
  StaggerContainer,
  // StaggerItem,
} from "@/components/animations/stagger-container";
import { motion } from "framer-motion";
import blogsData from "@/data/blogs.json";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishDate: string;
  readTime: string;
  image: string;
  slug: string;
  featured: boolean;
  tags: string[];
}
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  delay?: number; // ✅ add delay prop
}
export function StaggerItem({
  children,
  className,
  delay = 0,
}: StaggerItemProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}>
      {children}
    </motion.div>
  );
}

export default function BlogPage() {
  const [displayedPosts, setDisplayedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const allPosts = blogsData as BlogPost[];
  const featuredPost = allPosts.find((post) => post.featured);
  const postsPerLoad = 6;

  // Get unique categories
  const categories = [
    "All",
    ...Array.from(new Set(allPosts.map((post) => post.category))),
  ];

  // Filter posts by category
  const filteredPosts =
    selectedCategory === "All"
      ? allPosts.filter((post) => !post.featured)
      : allPosts.filter(
          (post) => post.category === selectedCategory && !post.featured
        );

  useEffect(() => {
    // Reset displayed posts when category changes
    setDisplayedPosts(filteredPosts.slice(0, postsPerLoad));
    setHasMore(filteredPosts.length > postsPerLoad);
  }, [selectedCategory]);

  const loadMorePosts = () => {
    setLoading(true);

    // Simulate loading delay for better UX
    setTimeout(() => {
      const currentLength = displayedPosts.length;
      const nextPosts = filteredPosts.slice(
        currentLength,
        currentLength + postsPerLoad
      );

      setDisplayedPosts((prev) => [...prev, ...nextPosts]);
      setHasMore(currentLength + postsPerLoad < filteredPosts.length);
      setLoading(false);
    }, 800);
  };

  return (
    <PageWrapper>
      <HeroSection
        title="Our Blog"
        subtitle="Insights, Tips, and Industry Updates"
        description="Stay up-to-date with the latest trends in web development, digital marketing, and technology. Our team shares insights, best practices, and expert advice to help your business succeed."
      />

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealAnimation className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
                Featured Article
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <div className="max-w-4xl mx-auto">
                <BlogCard
                  {...featuredPost}
                  featured
                />
              </div>
            </RevealAnimation>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-10 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-background text-foreground hover:bg-primary/10 border border-border"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}>
                  {category}
                </motion.button>
              ))}
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              {selectedCategory === "All"
                ? "Recent Articles"
                : `${selectedCategory} Articles`}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our latest insights and expert advice on digital solutions
              and industry trends.
            </p>
          </RevealAnimation>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {displayedPosts.map((post, index) => (
              <StaggerItem
                key={post.id}
                delay={index * 0.1}>
                <BlogCard {...post} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Load More Button */}
          {hasMore && (
            <RevealAnimation className="text-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={loadMorePosts}
                  disabled={loading}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold relative overflow-hidden">
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <motion.div
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear",
                        }}
                      />
                      Loading...
                    </div>
                  ) : (
                    "Load More Articles"
                  )}
                </Button>
              </motion.div>
            </RevealAnimation>
          )}

          {!hasMore && displayedPosts.length > 0 && (
            <RevealAnimation className="text-center">
              <p className="text-muted-foreground text-lg">
                You've reached the end of our articles!
              </p>
            </RevealAnimation>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-12 sm:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealAnimation>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Stay Updated
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Subscribe to our newsletter and get the latest insights delivered
              directly to your inbox.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 py-3 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary w-full sm:w-auto"
              />
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto">
                <Button className="h-12 px-6 w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
                  Subscribe
                </Button>
              </motion.div>
            </div>
          </RevealAnimation>
        </div>
      </section>
    </PageWrapper>
  );
}
