"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { RevealAnimation } from "@/components/animations/reveal-animation";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import faqsData from "@/data/faqs.json";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface FAQItemProps {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function FAQItem({ faq, isOpen, onToggle, index }: FAQItemProps) {
  return (
    <StaggerItem>
      <motion.div
        className="border border-border rounded-xl overflow-hidden bg-card shadow-sm"
        whileHover={{ boxShadow: "0 8px 25px rgba(0,0,0,0.1)" }}
        transition={{ duration: 0.3 }}>
        <motion.button
          onClick={onToggle}
          className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none"
          whileHover={{ backgroundColor: "rgba(212, 175, 55, 0.05)" }}>
          <h3 className="font-semibold text-lg text-card-foreground">
            {faq.question}
          </h3>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}>
            {isOpen ? (
              <Minus className="h-5 w-5 text-[#D4AF37]" />
            ) : (
              <Plus className="h-5 w-5 text-[#D4AF37]" />
            )}
          </motion.div>
        </motion.button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="overflow-hidden">
              <motion.div
                initial={{ y: -10 }}
                animate={{ y: 0 }}
                exit={{ y: -10 }}
                transition={{ duration: 0.3 }}
                className="px-6 pb-4 border-t border-border/50">
                <p className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </StaggerItem>
  );
}

export function FAQSection() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const faqs = faqsData as FAQ[];
  const categories = [
    "All",
    ...Array.from(new Set(faqs.map((faq) => faq.category))),
  ];

  const filteredFAQs =
    selectedCategory === "All"
      ? faqs
      : faqs.filter((faq) => faq.category === selectedCategory);

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) newOpenItems.delete(id);
    else newOpenItems.add(id);
    setOpenItems(newOpenItems);
  };

  const expandAll = () =>
    setOpenItems(new Set(filteredFAQs.map((faq) => faq.id)));
  const collapseAll = () => setOpenItems(new Set());

  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <RevealAnimation className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our services, process, and
            how we can help your business succeed.
          </p>
        </RevealAnimation>

        {/* Category Filters */}
        <RevealAnimation delay={0.2}>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>
                {category}
              </motion.button>
            ))}
          </div>
        </RevealAnimation>

        {/* Expand / Collapse Controls */}
        <RevealAnimation delay={0.3}>
          <div className="flex justify-center gap-6 mb-8">
            <motion.button
              onClick={expandAll}
              className="text-sm text-primary font-medium hover:text-primary/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}>
              Expand All
            </motion.button>
            <span className="text-muted-foreground">|</span>
            <motion.button
              onClick={collapseAll}
              className="text-sm text-primary font-medium hover:text-primary/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}>
              Collapse All
            </motion.button>
          </div>
        </RevealAnimation>

        {/* FAQ Items */}
        <StaggerContainer className="space-y-4">
          {filteredFAQs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openItems.has(faq.id)}
              onToggle={() => toggleItem(faq.id)}
              index={index}
            />
          ))}
        </StaggerContainer>

        {/* No FAQs message */}
        {filteredFAQs.length === 0 && (
          <RevealAnimation className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No FAQs found for the selected category.
            </p>
          </RevealAnimation>
        )}
      </div>
    </section>
  );
}
