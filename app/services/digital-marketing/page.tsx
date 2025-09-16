import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSteps } from "@/components/sections/process-steps";
import { PricingSection } from "@/components/sections/pricing-section";
import { TrendingUp, Search, Share2, BarChart } from "lucide-react";

export default function DigitalMarketingPage() {
  const processSteps = [
    {
      title: "Strategy Development",
      description:
        "We analyze your market, competitors, and audience to create a comprehensive digital marketing strategy.",
    },
    {
      title: "Campaign Setup",
      description:
        "Our team sets up and optimizes your marketing campaigns across multiple channels and platforms.",
    },
    {
      title: "Content Creation",
      description:
        "We create engaging content that resonates with your audience and drives meaningful interactions.",
    },
    {
      title: "Performance Monitoring",
      description:
        "Continuous monitoring and optimization to ensure maximum ROI from your marketing investments.",
    },
  ];

  const pricingTiers = [
    {
      name: "Starter",
      price: "$4,99/mo",
      description: "Perfect for small businesses",
      features: [
        "SEO optimization",
        "Social media management",
        "Content creation (5 posts/week)",
        "Monthly reporting",
        "Email support",
      ],
    },
    {
      name: "Growth",
      price: "$1,999/mo",
      description: "Ideal for growing businesses",
      features: [
        "Advanced SEO & PPC",
        "Multi-platform social media",
        "Content creation (10 posts/week)",
        "Lead generation campaigns",
        "Bi-weekly strategy calls",
        "Priority support",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large-scale marketing needs",
      features: [
        "Full-service marketing",
        "Custom campaign development",
        "Advanced analytics & reporting",
        "Dedicated account manager",
        "Weekly strategy sessions",
        "24/7 support",
      ],
    },
  ];

  return (
    <PageWrapper>
      <HeroSection
        title="Digital Marketing"
        subtitle="Strategic Marketing That Drives Results"
        description="We help businesses grow their online presence and reach their target audience through data-driven digital marketing strategies. From SEO to social media, we deliver campaigns that convert."
      />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Our Digital Marketing Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive marketing solutions to boost your online visibility
              and drive growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                SEO & PPC
              </h3>
              <p className="text-muted-foreground">
                Improve search rankings and drive targeted traffic
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Share2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Social Media
              </h3>
              <p className="text-muted-foreground">
                Engage your audience across all platforms
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Growth Marketing
              </h3>
              <p className="text-muted-foreground">
                Data-driven strategies for sustainable growth
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <BarChart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Analytics & Reporting
              </h3>
              <p className="text-muted-foreground">
                Detailed insights and performance tracking
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps
        title="Our Marketing Process"
        subtitle="A strategic approach to digital marketing that delivers measurable results."
        steps={processSteps}
      />

      <PricingSection
        title="Digital Marketing Packages"
        subtitle="Choose the marketing package that aligns with your business goals."
        tiers={pricingTiers}
      />

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Ready to Grow Your Business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's create a digital marketing strategy that drives real results
            for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors">
              Get Marketing Strategy
            </a>
            <a
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-3 border border-border bg-background text-foreground hover:bg-muted rounded-md font-medium transition-colors">
              View Success Stories
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
