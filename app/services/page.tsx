"use client";

import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { ServiceCard } from "@/components/sections/service-card";
import { servicesData } from "@/data/services";

export default function ServicesPage() {
  return (
    <PageWrapper>
      <HeroSection
        title="Our Services"
        subtitle="Comprehensive Digital Solutions"
        description="We offer a full range of professional services to help your business succeed in the digital world. From web development to digital marketing, we have the expertise to bring your vision to life."
      />

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                features={service.features}
                icon={service.icon} // ✅ correct
                href={service.href}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Every business is unique. Let's discuss your specific requirements
            and create a tailored solution that fits your needs perfectly.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors">
            Get Custom Quote
          </a>
        </div>
      </section>
    </PageWrapper>
  );
}
