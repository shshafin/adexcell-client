import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { StatsSection } from "@/components/sections/stats-section";
import { TeamSection } from "@/components/sections/team-section";
import { ValuesSection } from "@/components/sections/values-section";
import { TestimonialSection } from "@/components/sections/testimonial-section";

export default function AboutPage() {
  return (
    <PageWrapper>
      <HeroSection
        title="About Adexcell"
        subtitle="Crafting Digital Excellence Since 2019"
        description="We are a passionate team of digital professionals dedicated to creating exceptional online experiences. Our mission is to help businesses thrive in the digital world through innovative solutions and strategic thinking."
      />

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2019, Adexcell began as a small team of passionate
                  developers and designers who believed that every business
                  deserves a premium digital presence. What started as a vision
                  to bridge the gap between creativity and technology has
                  evolved into a full-service digital agency.
                </p>
                <p>
                  Today, we've helped over 500 businesses transform their
                  digital presence, from startups to Fortune 500 companies. Our
                  approach combines strategic thinking with cutting-edge
                  technology to deliver solutions that not only look exceptional
                  but also drive real business results.
                </p>
                <p>
                  We believe in the power of collaboration, innovation, and
                  attention to detail. Every project we undertake is an
                  opportunity to push boundaries and create something truly
                  remarkable.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                <img
                  src="/poster.png"
                  alt="Our team collaborating in a modern office"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsSection />
      <ValuesSection />
      <TeamSection />
      <TestimonialSection />

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss how we can help bring your vision to life and achieve
            your digital goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors">
              Start a Project
            </a>
            <a
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-3 border border-border bg-background text-foreground hover:bg-muted rounded-md font-medium transition-colors">
              View Our Work
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
