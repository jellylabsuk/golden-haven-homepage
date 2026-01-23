import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { ArabicDivider } from "@/components/icons/IslamicPatterns";

const PrivacyPage = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 pattern-geometric" />
        
        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <div className="text-center mb-12">
              <h1 className="font-heading text-4xl text-foreground mb-4">
                Privacy Policy
              </h1>
              <ArabicDivider className="w-40 mx-auto text-gold mb-4" />
              <p className="font-body text-muted-foreground">
                Last updated: January 2026
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 md:p-10 shadow-soft border border-border/50">
              <div className="prose prose-lg max-w-none font-body text-muted-foreground">
                <h2 className="font-heading text-2xl text-foreground mb-4">Introduction</h2>
                <p>
                  At Hidhayah Haven, we respect your privacy and are committed to protecting 
                  your personal data. This privacy policy explains how we collect, use, and 
                  safeguard your information when you visit our website or use our services.
                </p>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Information We Collect</h2>
                <p>We may collect the following types of information:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Contact Information:</strong> Name and email address when you subscribe to our newsletter or contact us.</li>
                  <li><strong>Usage Data:</strong> Information about how you use our website, collected through cookies and analytics tools.</li>
                  <li><strong>Purchase Information:</strong> When you purchase our e-books, we collect necessary payment and delivery information.</li>
                </ul>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">How We Use Your Information</h2>
                <p>We use your personal information to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Send you newsletters and updates (only if you've subscribed)</li>
                  <li>Process your purchases and deliver digital products</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Improve our website and services</li>
                </ul>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Data Protection</h2>
                <p>
                  We implement appropriate security measures to protect your personal data 
                  against unauthorized access, alteration, disclosure, or destruction. Your 
                  data is stored securely and is only accessible to authorized personnel.
                </p>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access your personal data</li>
                  <li>Request correction of your personal data</li>
                  <li>Request deletion of your personal data</li>
                  <li>Unsubscribe from our mailing list at any time</li>
                </ul>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at{" "}
                  <a href="mailto:contact@hidhayahhaven.com" className="text-gold hover:underline">
                    contact@hidhayahhaven.com
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPage;
