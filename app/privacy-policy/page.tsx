import { PageWrapper } from "@/components/layout/page-wrapper"
import { HeroSection } from "@/components/sections/hero-section"
import { RevealAnimation } from "@/components/animations/reveal-animation"
import { CallToActionButtons } from "@/components/ui/call-to-action-buttons"

export default function PrivacyPolicyPage() {
  return (
    <PageWrapper>
      <HeroSection
        title="Privacy Policy"
        subtitle="Your Privacy Matters to Us"
        description="This Privacy Policy explains how Adexcell collects, uses, and protects your personal information when you use our services or visit our website."
      />

      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <div className="prose prose-lg max-w-none">
              <div className="mb-8 p-6 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">Last updated: December 2024</p>
                <p className="text-foreground">
                  This Privacy Policy describes how we collect, use, and handle your personal information when you use
                  our services.
                </p>
              </div>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">1. Information We Collect</h2>
              <p className="text-foreground leading-relaxed mb-4">
                We collect information you provide directly to us, such as:
              </p>
              <ul className="list-disc pl-6 text-foreground leading-relaxed mb-6 space-y-2">
                <li>Contact information (name, email address, phone number)</li>
                <li>Business information (company name, industry, project requirements)</li>
                <li>Communication records (emails, messages, meeting notes)</li>
                <li>Payment information (processed securely through third-party providers)</li>
                <li>Website usage data (analytics, cookies, IP addresses)</li>
              </ul>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">
                2. How We Use Your Information
              </h2>
              <p className="text-foreground leading-relaxed mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 text-foreground leading-relaxed mb-6 space-y-2">
                <li>Provide and improve our services</li>
                <li>Communicate with you about projects and services</li>
                <li>Process payments and manage accounts</li>
                <li>Send marketing communications (with your consent)</li>
                <li>Analyze website usage and improve user experience</li>
                <li>Comply with legal obligations</li>
              </ul>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">3. Information Sharing</h2>
              <p className="text-foreground leading-relaxed mb-6">
                We do not sell, trade, or rent your personal information to third parties. We may share your information
                only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-foreground leading-relaxed mb-6 space-y-2">
                <li>With your explicit consent</li>
                <li>With trusted service providers who assist in our operations</li>
                <li>When required by law or to protect our rights</li>
                <li>In connection with a business transfer or merger</li>
              </ul>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">4. Data Security</h2>
              <p className="text-foreground leading-relaxed mb-6">
                We implement appropriate technical and organizational measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure
                servers, and regular security assessments.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">5. Cookies and Tracking</h2>
              <p className="text-foreground leading-relaxed mb-6">
                Our website uses cookies and similar technologies to enhance your browsing experience, analyze site
                traffic, and understand user preferences. You can control cookie settings through your browser
                preferences.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">6. Data Retention</h2>
              <p className="text-foreground leading-relaxed mb-6">
                We retain your personal information for as long as necessary to provide our services and fulfill the
                purposes outlined in this policy. We will delete or anonymize your information when it is no longer
                needed, unless required to retain it by law.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">7. Your Rights</h2>
              <p className="text-foreground leading-relaxed mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 text-foreground leading-relaxed mb-6 space-y-2">
                <li>Access and review your personal information</li>
                <li>Correct inaccurate or incomplete information</li>
                <li>Request deletion of your personal information</li>
                <li>Object to or restrict processing of your information</li>
                <li>Withdraw consent for marketing communications</li>
                <li>Request data portability</li>
              </ul>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">8. Third-Party Services</h2>
              <p className="text-foreground leading-relaxed mb-6">
                Our website may contain links to third-party services. We are not responsible for the privacy practices
                of these external sites. We encourage you to review their privacy policies before providing any personal
                information.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">
                9. International Data Transfers
              </h2>
              <p className="text-foreground leading-relaxed mb-6">
                Your information may be transferred to and processed in countries other than your own. We ensure
                appropriate safeguards are in place to protect your information in accordance with this privacy policy.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">10. Children's Privacy</h2>
              <p className="text-foreground leading-relaxed mb-6">
                Our services are not intended for children under 13 years of age. We do not knowingly collect personal
                information from children under 13. If we become aware of such collection, we will delete the
                information immediately.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">11. Changes to This Policy</h2>
              <p className="text-foreground leading-relaxed mb-6">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the
                new policy on our website and updating the "Last updated" date. Your continued use of our services
                constitutes acceptance of the updated policy.
              </p>

              <h2 className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">12. Contact Us</h2>
              <p className="text-foreground leading-relaxed mb-6">
                If you have questions about this Privacy Policy or how we handle your personal information, please
                contact us:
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
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Questions About Your Privacy?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contact us if you have any questions about how we protect and use your personal information.
            </p>
            <CallToActionButtons />
          </RevealAnimation>
        </div>
      </section>
    </PageWrapper>
  )
}
