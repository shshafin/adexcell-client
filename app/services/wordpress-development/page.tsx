import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSteps } from "@/components/sections/process-steps";
import { PricingSection } from "@/components/sections/pricing-section";
import { Compass, Palette, ShoppingCart, Shield } from "lucide-react";

export default function WordPressDevelopmentPage() {
  const processSteps = [
    {
      title: "Planning & Setup",
      description:
        "We plan your WordPress site architecture and set up a secure, optimized hosting environment.",
    },
    {
      title: "Custom Design",
      description:
        "Our designers create custom themes that perfectly match your brand and business requirements.",
    },
    {
      title: "Development & Integration",
      description:
        "We develop custom functionality and integrate necessary plugins and third-party services.",
    },
    {
      title: "Testing & Launch",
      description:
        "Thorough testing across devices and browsers before launching your WordPress site.",
    },
  ];

  const pricingTiers = [
    {
      name: "Business Site",
      price: "$6,99",
      description: "Professional WordPress website",
      features: [
        "Custom WordPress theme",
        "Up to 10 pages",
        "Contact form integration",
        "SEO optimization",
        "Mobile responsive",
        "3 months support",
      ],
    },
    {
      name: "E-commerce Site",
      price: "$1,099",
      description: "WordPress with WooCommerce",
      features: [
        "Custom WooCommerce setup",
        "Product catalog management",
        "Payment gateway integration",
        "Inventory management",
        "Order management system",
        "6 months support",
      ],
      popular: true,
    },
    {
      name: "Enterprise Solution",
      price: "Custom",
      description: "Large-scale WordPress development",
      features: [
        "Multi-site management",
        "Custom plugin development",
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
        title="WordPress Development"
        subtitle="Professional WordPress Websites & Custom Solutions"
        description="We create powerful WordPress websites that are easy to manage and built to perform. From simple business sites to complex e-commerce platforms, our WordPress solutions are tailored to your needs."
      />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              WordPress Development Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive WordPress solutions from custom themes to e-commerce
              platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Palette className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Custom Themes
              </h3>
              <p className="text-muted-foreground">
                Unique designs tailored to your brand
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Compass className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Plugin Development
              </h3>
              <p className="text-muted-foreground">
                Custom functionality for your specific needs
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <ShoppingCart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                E-commerce Integration
              </h3>
              <p className="text-muted-foreground">
                WooCommerce and custom shopping solutions
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Security & Performance
              </h3>
              <p className="text-muted-foreground">
                Optimized for speed and security
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps
        title="Our WordPress Development Process"
        subtitle="A structured approach to creating WordPress sites that perform and convert."
        steps={processSteps}
      />

      <PricingSection
        title="WordPress Development Packages"
        subtitle="Professional WordPress solutions for every budget and requirement."
        tiers={pricingTiers}
      />

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Ready to Build Your WordPress Site?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's create a WordPress website that's powerful, secure, and easy
            to manage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors">
              Start Your WordPress Project
            </a>
            <a
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-3 border border-border bg-background text-foreground hover:bg-muted rounded-md font-medium transition-colors">
              View WordPress Sites
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
