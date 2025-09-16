import { PageWrapper } from "@/components/layout/page-wrapper"
import { HeroSection } from "@/components/sections/hero-section"
import { PortfolioGrid } from "@/components/sections/portfolio-grid"
import { TestimonialSection } from "@/components/sections/testimonial-section"
import { portfolioProjects } from "@/data/portfolio"

export default function PortfolioPage() {
  return (
    <PageWrapper>
      <HeroSection
        title="Our Portfolio"
        subtitle="Showcasing Our Best Work"
        description="Explore our collection of successful projects across web development, mobile apps, software solutions, and digital marketing campaigns. Each project represents our commitment to excellence and innovation."
      />

      <PortfolioGrid projects={portfolioProjects} />

      <TestimonialSection />

      {/* Results Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">Results That Matter</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our projects don't just look great – they deliver measurable business results for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="font-heading font-bold text-4xl text-foreground mb-2">300%</div>
              <div className="text-muted-foreground">Average increase in conversions</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-4xl text-foreground mb-2">50%</div>
              <div className="text-muted-foreground">Reduction in page load times</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-4xl text-foreground mb-2">98%</div>
              <div className="text-muted-foreground">Client satisfaction rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Ready to Create Something Amazing?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss your project and create a solution that exceeds your expectations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors"
            >
              Start Your Project
            </a>
            <a
              href="/services"
              className="inline-flex items-center justify-center px-8 py-3 border border-border bg-background text-foreground hover:bg-muted rounded-md font-medium transition-colors"
            >
              View Our Services
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
