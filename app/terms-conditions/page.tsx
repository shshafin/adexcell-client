import { PageWrapper } from "@/components/layout/page-wrapper"
import { HeroSection } from "@/components/sections/hero-section"
import { RevealAnimation } from "@/components/animations/reveal-animation"
import { CallToActionButtons } from "@/components/ui/call-to-action-buttons"

export default function TermsConditionsPage() {
  return (
    <PageWrapper>
      <HeroSection
        title="Terms & Conditions"
        subtitle="Legal Terms and Service Agreement"
        description="Please read these terms and conditions carefully before using our services. By engaging with Adexcell, you agree to be bound by these terms."
      />

      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <div className="prose prose-lg max-w-none">
              <div className="mb-8 p-6 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">Last updated: December 2024</p>
                <p className="text-foreground">
                  These Terms and Conditions govern your use of Adexcell's services and website. Please read them
                  carefully.
                </p>
              </div>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">1. Acceptance of Terms</h2>
              <p className="text-foreground leading-relaxed mb-6">
                By accessing and using Adexcell's services, you accept and agree to be bound by the terms and provision
                of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">2. Services Description</h2>
              <p className="text-foreground leading-relaxed mb-6">
                Adexcell provides premium digital solutions including web development, software development, mobile app
                development, digital marketing, and WordPress development services. We reserve the right to modify or
                discontinue any service at any time without notice.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">3. Client Responsibilities</h2>
              <ul className="list-disc pl-6 text-foreground leading-relaxed mb-6 space-y-2">
                <li>Provide accurate and complete information required for project completion</li>
                <li>Respond to requests for feedback and approvals in a timely manner</li>
                <li>Make payments according to agreed terms and schedules</li>
                <li>Respect intellectual property rights and licensing agreements</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">4. Payment Terms</h2>
              <p className="text-foreground leading-relaxed mb-6">
                Payment terms are specified in individual project agreements. Generally, we require a deposit before
                work begins, with remaining payments due according to project milestones. Late payments may incur
                additional fees and may result in project suspension.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">5. Intellectual Property</h2>
              <p className="text-foreground leading-relaxed mb-6">
                Upon full payment, clients receive ownership of custom-developed code and content created specifically
                for their project. However, Adexcell retains rights to general methodologies, techniques, and any
                pre-existing intellectual property used in the development process.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">6. Confidentiality</h2>
              <p className="text-foreground leading-relaxed mb-6">
                We respect the confidentiality of client information and will not disclose sensitive business
                information to third parties without explicit consent, except as required by law or as necessary to
                complete the agreed services.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">7. Limitation of Liability</h2>
              <p className="text-foreground leading-relaxed mb-6">
                Adexcell's liability is limited to the amount paid for services. We are not liable for indirect,
                incidental, or consequential damages. Our services are provided "as is" without warranties of any kind,
                express or implied.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">8. Project Timelines</h2>
              <p className="text-foreground leading-relaxed mb-6">
                Project timelines are estimates based on the information available at the time of agreement. Delays
                caused by client feedback, content provision, or scope changes may affect delivery dates. We will
                communicate any timeline changes promptly.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">9. Termination</h2>
              <p className="text-foreground leading-relaxed mb-6">
                Either party may terminate the agreement with written notice. In case of termination, payment is due for
                all work completed up to the termination date. Clients will receive all completed deliverables upon full
                payment.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">10. Governing Law</h2>
              <p className="text-foreground leading-relaxed mb-6">
                These terms are governed by the laws of Bangladesh. Any disputes will be resolved through arbitration or
                in the courts of Dhaka, Bangladesh.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">11. Changes to Terms</h2>
              <p className="text-foreground leading-relaxed mb-6">
                We reserve the right to modify these terms at any time. Changes will be posted on our website and take
                effect immediately. Continued use of our services constitutes acceptance of modified terms.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">12. Contact Information</h2>
              <p className="text-foreground leading-relaxed mb-6">
                If you have questions about these Terms and Conditions, please contact us at:
              </p>
              <div className="bg-muted p-6 rounded-lg">
                <p className="text-foreground mb-2">
                  <strong>Adexcell</strong>
                </p>
                <p className="text-foreground mb-2">Priyo Prangan (Level 2), House 47, Road 15, Sector 3</p>
                <p className="text-foreground mb-2">Azampur, Uttara, Dhaka</p>
                <p className="text-foreground mb-2">Phone: +880 1827 460000</p>
                <p className="text-foreground">Email: info.adexcell@gmail.com</p>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealAnimation>
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Ready to Start Your Project?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contact us to discuss your project requirements and get started with our premium digital solutions.
            </p>
            <CallToActionButtons />
          </RevealAnimation>
        </div>
      </section>
    </PageWrapper>
  )
}
