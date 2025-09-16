import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSteps } from "@/components/sections/process-steps";
import { PricingSection } from "@/components/sections/pricing-section";
import { Code, Database, Cloud, Cog } from "lucide-react";

export default function SoftwareDevelopmentPage() {
  const processSteps = [
    {
      title: "Requirements Analysis",
      description:
        "We thoroughly analyze your business requirements and technical specifications to create a detailed project roadmap.",
    },
    {
      title: "Architecture Design",
      description:
        "Our architects design scalable and maintainable software architecture tailored to your specific needs.",
    },
    {
      title: "Agile Development",
      description:
        "We use agile methodologies to develop your software with regular updates and feedback cycles.",
    },
    {
      title: "Testing & Deployment",
      description:
        "Comprehensive testing and smooth deployment ensure your software is ready for production use.",
    },
    {
      title: "Maintenance & Support",
      description:
        "Ongoing maintenance and support to keep your software running smoothly and up-to-date.",
    },
  ];

  const pricingTiers = [
    {
      name: "MVP Development",
      price: "$4,000",
      description: "Perfect for startups and proof of concepts",
      features: [
        "Core functionality development",
        "Basic user interface",
        "Database design",
        "API development",
        "3 months support",
      ],
    },
    {
      name: "Full Application",
      price: "$7,000",
      description: "Complete software solution",
      features: [
        "Full feature development",
        "Advanced UI/UX design",
        "Third-party integrations",
        "Performance optimization",
        "Security implementation",
        "6 months support",
      ],
      popular: true,
    },
    {
      name: "Enterprise Solution",
      price: "Custom",
      description: "Large-scale enterprise applications",
      features: [
        "Custom architecture",
        "Scalable infrastructure",
        "Advanced security",
        "Multi-platform support",
        "Training & documentation",
        "12 months support",
      ],
    },
  ];

  return (
    <PageWrapper>
      <HeroSection
        title="Software Development"
        subtitle="Custom Software Solutions That Scale"
        description="We build robust, scalable software applications tailored to your business needs. From simple tools to complex enterprise systems, our development team delivers solutions that drive efficiency and growth."
      />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Our Software Development Expertise
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We leverage cutting-edge technologies to build software that meets
              your exact requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Code className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Custom Development
              </h3>
              <p className="text-muted-foreground">
                Tailored solutions for your unique needs
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Database className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Database Design
              </h3>
              <p className="text-muted-foreground">
                Efficient and scalable data architecture
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Cloud className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Cloud Integration
              </h3>
              <p className="text-muted-foreground">
                Modern cloud-based solutions
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Cog className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                API Development
              </h3>
              <p className="text-muted-foreground">
                Robust APIs for seamless integration
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps
        title="Our Development Process"
        subtitle="A systematic approach to building software that meets your business objectives."
        steps={processSteps}
      />

      <PricingSection
        title="Software Development Packages"
        subtitle="Flexible pricing options to match your project scope and budget."
        tiers={pricingTiers}
      />

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Ready to Build Your Software?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss your software requirements and create a solution that
            transforms your business operations.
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
              View Case Studies
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
