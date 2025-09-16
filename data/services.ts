"use client";

import {
  Code,
  Smartphone,
  Globe,
  TrendingUp,
  Compass as Wordpress,
  LucideIcon,
} from "lucide-react";

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: LucideIcon; // component reference
  href?: string;
}

export const servicesData: ServiceData[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern technologies.",
    features: [
      "Responsive Design",
      "Modern Frameworks",
      "Performance Optimization",
      "SEO Friendly",
      "Cross-browser Compatibility",
    ],
    icon: Globe,
    href: "/services/web-development",
  },
  {
    id: "software-development",
    title: "Software Development",
    description: "Scalable software solutions tailored to your business needs.",
    features: [
      "Custom Applications",
      "API Development",
      "Database Design",
      "Cloud Integration",
      "Maintenance & Support",
    ],
    icon: Code,
    href: "/services/software-development",
  },
  {
    id: "app-development",
    title: "App Development",
    description: "Native and cross-platform mobile applications.",
    features: [
      "iOS & Android",
      "Cross-platform Solutions",
      "UI/UX Design",
      "App Store Optimization",
      "Push Notifications",
    ],
    icon: Smartphone,
    href: "/services/app-development",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "Strategic marketing solutions to grow your online presence.",
    features: [
      "SEO Optimization",
      "Social Media Marketing",
      "Content Strategy",
      "PPC Campaigns",
      "Analytics & Reporting",
    ],
    icon: TrendingUp,
    href: "/services/digital-marketing",
  },
  {
    id: "wordpress-development",
    title: "WordPress Development",
    description: "Professional WordPress websites and custom themes.",
    features: [
      "Custom Themes",
      "Plugin Development",
      "E-commerce Integration",
      "Performance Optimization",
      "Security Hardening",
    ],
    icon: Wordpress,
    href: "/services/wordpress-development",
  },
];
