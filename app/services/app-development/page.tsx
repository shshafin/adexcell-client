import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSteps } from "@/components/sections/process-steps";
import { PricingSection } from "@/components/sections/pricing-section";
import { Smartphone, Tablet, Monitor, Zap } from "lucide-react";

export default function AppDevelopmentPage() {
  const processSteps = [
    {
      title: "Concept & Strategy",
      description:
        "We work with you to define your app concept, target audience, and key features for maximum impact.",
    },
    {
      title: "UI/UX Design",
      description:
        "Our designers create intuitive and engaging user interfaces that provide exceptional user experiences.",
    },
    {
      title: "Development & Testing",
      description:
        "We build your app using native or cross-platform technologies with rigorous testing throughout.",
    },
    {
      title: "App Store Launch",
      description:
        "We handle the app store submission process and help you launch successfully on iOS and Android.",
    },
  ];

  const pricingTiers = [
    {
      name: "Simple App",
      price: "$1,299",
      description: "Basic functionality mobile app",
      features: [
        "Single platform (iOS or Android)",
        "Up to 5 screens",
        "Basic functionality",
        "App store submission",
        "3 months support",
      ],
    },
    {
      name: "Advanced App",
      price: "$4,999",
      description: "Feature-rich mobile application",
      features: [
        "Cross-platform (iOS & Android)",
        "Up to 15 screens",
        "Advanced features",
        "Backend integration",
        "Push notifications",
        "6 months support",
      ],
      popular: true,
    },
    {
      name: "Enterprise App",
      price: "Custom",
      description: "Complex enterprise mobile solution",
      features: [
        "Custom architecture",
        "Advanced integrations",
        "Enterprise security",
        "Offline functionality",
        "Analytics integration",
        "12 months support",
      ],
    },
  ];

  return (
    <PageWrapper>
      <HeroSection
        title="App Development"
        subtitle="Native & Cross-Platform Mobile Applications"
        description="We create powerful mobile applications that engage users and drive business growth. From iOS to Android, our apps are built with performance, usability, and scalability in mind."
      />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Mobile App Development Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We develop apps that work seamlessly across all devices and
              platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Smartphone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Native iOS & Android
              </h3>
              <p className="text-muted-foreground">
                Platform-specific apps for optimal performance
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Monitor className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Cross-Platform
              </h3>
              <p className="text-muted-foreground">
                One codebase for multiple platforms
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Tablet className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Tablet Optimization
              </h3>
              <p className="text-muted-foreground">
                Optimized for tablets and larger screens
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                High Performance
              </h3>
              <p className="text-muted-foreground">
                Fast, responsive, and battery-efficient
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps
        title="Our App Development Process"
        subtitle="From concept to app store, we guide you through every step of the development journey."
        steps={processSteps}
      />

      <PricingSection
        title="App Development Packages"
        subtitle="Choose the right package for your mobile app project."
        tiers={pricingTiers}
      />

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Ready to Launch Your App?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's turn your app idea into reality with our expert development
            team and proven process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors">
              Start Your App
            </a>
            <a
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-3 border border-border bg-background text-foreground hover:bg-muted rounded-md font-medium transition-colors">
              View App Portfolio
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
