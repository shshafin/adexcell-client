import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSteps } from "@/components/sections/process-steps";
import { PricingSection } from "@/components/sections/pricing-section";
import { Globe, Smartphone, Zap, Shield } from "lucide-react";

export default function WebDevelopmentPage() {
  const processSteps = [
    {
      title: "Discovery & Planning",
      description:
        "We analyze your requirements, target audience, and business goals to create a comprehensive project plan.",
    },
    {
      title: "Design & Prototyping",
      description:
        "Our designers create wireframes and prototypes to visualize your website before development begins.",
    },
    {
      title: "Development & Testing",
      description:
        "We build your website using modern technologies and conduct thorough testing across all devices.",
    },
    {
      title: "Launch & Optimization",
      description:
        "We deploy your website and provide ongoing optimization to ensure peak performance.",
    },
  ];

  const pricingTiers = [
    {
      name: "Starter",
      price: "$7,99",
      description: "Perfect for small businesses and startups",
      features: [
        "Up to 5 pages",
        "Responsive design",
        "Basic SEO optimization",
        "Contact form integration",
        "3 months support",
      ],
    },
    {
      name: "Professional",
      price: "$3,999",
      description: "Ideal for growing businesses",
      features: [
        "Up to 15 pages",
        "Custom design",
        "Advanced SEO optimization",
        "CMS integration",
        "E-commerce functionality",
        "6 months support",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large-scale projects",
      features: [
        "Unlimited pages",
        "Custom functionality",
        "Advanced integrations",
        "Performance optimization",
        "Security hardening",
        "12 months support",
      ],
    },
  ];

  return (
    <PageWrapper>
      <HeroSection
        title="Web Development"
        subtitle="Modern, Responsive, High-Performance Websites"
        description="We create stunning websites that not only look great but also perform exceptionally. Our web development services combine cutting-edge technology with beautiful design to deliver results that exceed expectations."
      />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Why Choose Our Web Development?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver websites that are fast, secure, and built to convert
              visitors into customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Responsive Design
              </h3>
              <p className="text-muted-foreground">
                Perfect on all devices and screen sizes
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Lightning Fast
              </h3>
              <p className="text-muted-foreground">
                Optimized for speed and performance
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Secure & Reliable
              </h3>
              <p className="text-muted-foreground">
                Built with security best practices
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Smartphone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                SEO Optimized
              </h3>
              <p className="text-muted-foreground">
                Built to rank well in search engines
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps
        title="Our Development Process"
        subtitle="A proven methodology that ensures your project's success from concept to launch."
        steps={processSteps}
      />

      <PricingSection
        title="Web Development Packages"
        subtitle="Choose the package that best fits your needs and budget."
        tiers={pricingTiers}
      />

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Ready to Build Your Website?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss your project and create a website that drives results
            for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors">
              Start Your Project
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
