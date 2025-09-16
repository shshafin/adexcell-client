"use client"

import { notFound } from "next/navigation"
import { PageWrapper } from "@/components/layout/page-wrapper"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ExternalLink, Calendar, Users, CheckCircle, Quote } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { RevealAnimation } from "@/components/animations/reveal-animation"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container"
import { CallToActionButtons } from "@/components/ui/call-to-action-buttons"
import { motion } from "framer-motion"
import caseStudiesData from "@/data/portfolio-case-studies.json"

interface CaseStudy {
  id: string
  title: string
  category: string
  description: string
  image: string
  technologies: string[]
  liveUrl?: string
  client: string
  duration: string
  teamSize: string
  overview: string
  challenge: string
  solution: string
  results: string[]
  features: string[]
  testimonial: {
    quote: string
    author: string
    position: string
  }
}

interface CaseStudyPageProps {
  params: {
    slug: string
  }
}

export default function CaseStudyPageClient({ params }: CaseStudyPageProps) {
  const caseStudy = (caseStudiesData as CaseStudy[]).find((cs) => cs.id === params.slug)

  if (!caseStudy) {
    notFound()
  }

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              Back to Portfolio
            </Link>
          </RevealAnimation>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <RevealAnimation delay={0.1}>
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                  {caseStudy.category}
                </span>
                <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight mb-6">
                  {caseStudy.title}
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">{caseStudy.description}</p>
              </RevealAnimation>

              <RevealAnimation delay={0.2}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                  <div className="text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                      <Users size={16} className="text-[#D4AF37]" />
                      <span className="text-sm text-muted-foreground">Client</span>
                    </div>
                    <p className="font-semibold text-foreground">{caseStudy.client}</p>
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                      <Calendar size={16} className="text-[#D4AF37]" />
                      <span className="text-sm text-muted-foreground">Duration</span>
                    </div>
                    <p className="font-semibold text-foreground">{caseStudy.duration}</p>
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                      <Users size={16} className="text-[#D4AF37]" />
                      <span className="text-sm text-muted-foreground">Team Size</span>
                    </div>
                    <p className="font-semibold text-foreground">{caseStudy.teamSize}</p>
                  </div>
                </div>
              </RevealAnimation>

              <RevealAnimation delay={0.3}>
                <div className="flex flex-col sm:flex-row gap-4">
                  {caseStudy.liveUrl && (
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                        <a
                          href={caseStudy.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          <ExternalLink size={16} />
                          View Live Project
                        </a>
                      </Button>
                    </motion.div>
                  )}
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline" asChild>
                      <Link href="/contact">Discuss Your Project</Link>
                    </Button>
                  </motion.div>
                </div>
              </RevealAnimation>
            </div>

            <RevealAnimation delay={0.4}>
              <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={caseStudy.image || "/placeholder.svg"}
                  alt={caseStudy.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation className="text-center mb-12">
            <h2 className="font-heading font-bold text-2xl text-foreground mb-4">Technologies Used</h2>
          </RevealAnimation>
          <StaggerContainer className="flex flex-wrap justify-center gap-4">
            {caseStudy.technologies.map((tech, index) => (
              <StaggerItem key={tech} delay={index * 0.1}>
                <motion.span
                  className="px-4 py-2 bg-background text-foreground rounded-full font-medium shadow-sm border border-border"
                  whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }}
                >
                  {tech}
                </motion.span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <h2 className="font-heading font-bold text-3xl text-foreground mb-8">Project Overview</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{caseStudy.overview}</p>
          </RevealAnimation>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <RevealAnimation>
              <div className="bg-background p-8 rounded-lg shadow-sm">
                <h3 className="font-heading font-bold text-2xl text-foreground mb-6">The Challenge</h3>
                <p className="text-muted-foreground leading-relaxed">{caseStudy.challenge}</p>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <div className="bg-background p-8 rounded-lg shadow-sm">
                <h3 className="font-heading font-bold text-2xl text-foreground mb-6">Our Solution</h3>
                <p className="text-muted-foreground leading-relaxed">{caseStudy.solution}</p>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Results Achieved</h2>
            <p className="text-lg text-muted-foreground">
              Measurable outcomes that demonstrate the success of our solution
            </p>
          </RevealAnimation>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudy.results.map((result, index) => (
              <StaggerItem key={index} delay={index * 0.1}>
                <motion.div
                  className="flex items-start gap-3 p-6 bg-muted rounded-lg"
                  whileHover={{ scale: 1.02, boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }}
                >
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <p className="text-foreground font-medium">{result}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Key Features</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive functionality designed to meet all project requirements
            </p>
          </RevealAnimation>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {caseStudy.features.map((feature, index) => (
              <StaggerItem key={index} delay={index * 0.05}>
                <motion.div
                  className="flex items-center gap-3 p-4 bg-background rounded-lg"
                  whileHover={{ x: 5, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
                >
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full flex-shrink-0" />
                  <p className="text-foreground">{feature}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <div className="bg-muted p-8 lg:p-12 rounded-lg text-center relative">
              <Quote className="h-12 w-12 text-[#D4AF37] mx-auto mb-6 opacity-50" />
              <blockquote className="text-xl lg:text-2xl text-foreground font-medium leading-relaxed mb-8 italic">
                "{caseStudy.testimonial.quote}"
              </blockquote>
              <div>
                <p className="font-semibold text-foreground text-lg">{caseStudy.testimonial.author}</p>
                <p className="text-muted-foreground">{caseStudy.testimonial.position}</p>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealAnimation>
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Ready to Start Your Project?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how we can help bring your vision to life with our premium digital solutions.
            </p>
            <CallToActionButtons />
          </RevealAnimation>
        </div>
      </section>
    </PageWrapper>
  )
}
