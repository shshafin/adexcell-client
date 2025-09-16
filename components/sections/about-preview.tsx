"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

export function AboutPreview() {
  const features = [
    "Expert team of developers and designers",
    "Cutting-edge technologies and frameworks",
    "Agile development methodology",
    "24/7 support and maintenance",
  ];

  return (
    <section className="py-10 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-6">
              Why Choose Luxury Agency?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We are a team of passionate professionals dedicated to creating
              exceptional digital experiences. With years of expertise and a
              commitment to excellence, we transform your ideas into powerful
              digital solutions that drive results.
            </p>

            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              asChild>
              <a href="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
              <img
                src="/poster.png"
                alt="Our professional team at work"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
