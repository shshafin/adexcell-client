"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

interface PricingTierProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

function PricingCard({
  name,
  price,
  description,
  features,
  popular,
}: PricingTierProps) {
  return (
    <Card
      className={`relative bg-card border-border ${
        popular ? "ring-2 ring-primary" : ""
      }`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
            Most Popular
          </span>
        </div>
      )}
      <CardHeader className="text-center pb-4">
        <CardTitle className="font-heading font-semibold text-xl text-card-foreground">
          {name}
        </CardTitle>
        <div className="mt-4">
          <span className="font-heading font-bold text-3xl text-card-foreground">
            {price}
          </span>
        </div>
        <p className="text-muted-foreground mt-2">{description}</p>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center">
              <Check className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
              <span className="text-card-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Link href="/contact">
          <Button
            className={`w-full cursor-pointer ${
              popular
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-transparent text-black border border-border hover:text-white"
            }`}>
            Get Started
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

interface PricingSectionProps {
  title: string;
  subtitle: string;
  tiers: PricingTierProps[];
}

export function PricingSection({
  title,
  subtitle,
  tiers,
}: PricingSectionProps) {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <PricingCard
              key={index}
              {...tier}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
