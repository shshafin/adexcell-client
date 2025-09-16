"use client";

import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { ServiceCard } from "@/components/sections/service-card";
import { AboutPreview } from "@/components/sections/about-preview";
import { StatsSection } from "@/components/sections/stats-section";
import { PortfolioPreview } from "@/components/sections/portfolio-preview";
import { TestimonialSection } from "@/components/sections/testimonial-section";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { RevealAnimation } from "@/components/animations/reveal-animation";
import { ParallaxSection } from "@/components/animations/parallax-section";
import { FloatingElements } from "@/components/animations/floating-elements";
import { CallToActionButtons } from "@/components/ui/call-to-action-buttons";
import { servicesData } from "@/data/services";

export default function HomePage() {
  return (
    <PageWrapper>
      {/* Hero Section with Floating Elements */}
      <div className="relative">
        <FloatingElements />
        <HeroSection
          title="Premium Digital Excellence"
          subtitle="Welcome to Adexcell"
          description="We are Adexcell, a premium digital agency specializing in cutting-edge web development, innovative software solutions, mobile applications, and strategic digital marketing. Transform your business vision into digital reality with our expert team."
        />
      </div>

      {/* About Preview Section with Parallax */}
      {/* <ParallaxSection speed={0.3}> */}
      <AboutPreview />
      {/* </ParallaxSection> */}

      {/* Stats Section with Enhanced Reveal */}
      {/* <RevealAnimation
        direction="up"
        delay={0.2}> */}
      <StatsSection />
      {/* </RevealAnimation> */}

      {/* Services Section with Enhanced Animations */}
      <section className="py-10 bg-muted relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-primary rounded-full blur-2xl animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <RevealAnimation className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer comprehensive digital solutions to help your business
              thrive in the modern world.
            </p>
          </RevealAnimation>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <StaggerItem key={service.id}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  features={service.features}
                  icon={service.icon}
                  href={service.href}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Portfolio Preview with Parallax */}
      {/* <ParallaxSection speed={0.4}> */}
      <PortfolioPreview />
      {/* </ParallaxSection> */}

      {/* Testimonials with Enhanced Animation */}
      <RevealAnimation
        direction="up"
        delay={0.3}>
        <TestimonialSection />
      </RevealAnimation>

      {/* Final CTA Section with Premium Animation */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-background">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(212,175,55,0.1)_0%,transparent_50%)] animate-pulse" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <RevealAnimation>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Ready to Excel with Adexcell?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how Adexcell can help bring your vision to life with
              our premium digital solutions and expert team.
            </p>
            <CallToActionButtons />
          </RevealAnimation>
        </div>
      </section>
    </PageWrapper>
  );
}
