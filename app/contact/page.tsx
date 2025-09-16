import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/components/sections/hero-section";
import { ContactForm } from "@/components/sections/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Office Location",
      details: [
        "Priyo Prangan (Level 2)",
        "House 47, Road 15, Sector 3",
        "Azampur, Uttara, Dhaka",
      ],
    },
    {
      icon: Phone,
      title: "Phone Number",
      details: ["+880 1827 460000", "Mon-Fri: 9AM-6PM EST"],
    },
    {
      icon: Mail,
      title: "Email Address",
      details: ["info.adexcell@gmail.com", "contact@adexcell.com"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: [
        "Monday - Friday: 9AM - 6PM",
        "Saturday: 10AM - 4PM",
        "Sunday: Closed",
      ],
    },
  ];

  const faqs = [
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary depending on scope and complexity. Simple websites typically take 2-4 weeks, while complex applications can take 3-6 months. We'll provide a detailed timeline during our initial consultation.",
    },
    {
      question: "Do you offer ongoing support and maintenance?",
      answer:
        "Yes, we offer comprehensive support and maintenance packages for all our projects. This includes security updates, performance monitoring, content updates, and technical support.",
    },
    {
      question: "What is your development process?",
      answer:
        "We follow an agile development methodology with regular client check-ins, milestone reviews, and iterative improvements. You'll be involved throughout the entire process with full transparency.",
    },
    {
      question: "Can you work with our existing team?",
      answer:
        "We're experienced in collaborating with in-house teams, other agencies, and stakeholders. We adapt our workflow to complement your existing processes and team structure.",
    },
  ];

  return (
    <PageWrapper>
      <HeroSection
        title="Contact Us"
        subtitle="Let's Start Your Next Project"
        description="Ready to transform your digital presence? Get in touch with our team to discuss your project requirements and discover how we can help bring your vision to life."
      />

      {/* Contact Information */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="bg-card border-border text-center">
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-card-foreground mb-3">
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p
                        key={idx}
                        className="text-muted-foreground text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactForm />

            {/* Map Placeholder */}
            <div className="bg-muted rounded-lg overflow-hidden">
              <div className="bg-muted">
                <img
                  src="/contact.png"
                  alt="Office location map"
                  className="w-full h-[620px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our services and process.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg text-card-foreground mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Other Ways to Reach Us
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Prefer a different communication method? We're available through
            multiple channels.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/8801827460000"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors">
              Call Us Now
            </a>
            <a
              href="mailto:info.adexcell@gmail.com"
              className="inline-flex items-center justify-center px-8 py-3 border border-border bg-background text-foreground hover:bg-muted rounded-md font-medium transition-colors">
              Send Email
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
