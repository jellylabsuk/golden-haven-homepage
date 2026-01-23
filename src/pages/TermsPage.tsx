import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { ArabicDivider } from "@/components/icons/IslamicPatterns";

const TermsPage = () => {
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
                Terms of Service
              </h1>
              <ArabicDivider className="w-40 mx-auto text-gold mb-4" />
              <p className="font-body text-muted-foreground">
                Last updated: January 2026
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 md:p-10 shadow-soft border border-border/50">
              <div className="prose prose-lg max-w-none font-body text-muted-foreground">
                <h2 className="font-heading text-2xl text-foreground mb-4">Agreement to Terms</h2>
                <p>
                  By accessing and using Hidhayah Haven's website and services, you agree to 
                  be bound by these Terms of Service. If you do not agree with any part of 
                  these terms, please do not use our services.
                </p>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Use of Our Services</h2>
                <p>
                  You agree to use our website and services only for lawful purposes and in 
                  accordance with these Terms. You agree not to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Use our services in any way that violates applicable laws</li>
                  <li>Attempt to interfere with the proper functioning of our website</li>
                  <li>Reproduce, distribute, or share our content without permission</li>
                  <li>Use our services to transmit harmful or malicious content</li>
                </ul>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Digital Products</h2>
                <p>
                  When you purchase an e-book or digital product from Hidhayah Haven:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You receive a personal, non-transferable license to use the product</li>
                  <li>You may not redistribute, resell, or share the product publicly</li>
                  <li>Digital products are non-refundable due to their nature</li>
                  <li>You may use the product for personal and family use only</li>
                </ul>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Intellectual Property</h2>
                <p>
                  All content on our website, including text, graphics, logos, images, and 
                  digital products, is the property of Hidhayah Haven and is protected by 
                  copyright and other intellectual property laws.
                </p>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Disclaimer</h2>
                <p>
                  Our content is provided for general information and spiritual guidance 
                  purposes. While we strive to provide accurate Islamic content, we encourage 
                  you to consult with qualified scholars for specific religious rulings.
                </p>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Limitation of Liability</h2>
                <p>
                  Hidhayah Haven shall not be liable for any indirect, incidental, special, 
                  or consequential damages arising from your use of our services or products.
                </p>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Changes to Terms</h2>
                <p>
                  We reserve the right to modify these terms at any time. Changes will be 
                  effective immediately upon posting to our website. Your continued use of 
                  our services constitutes acceptance of the modified terms.
                </p>

                <h2 className="font-heading text-2xl text-foreground mt-8 mb-4">Contact Us</h2>
                <p>
                  For any questions about these Terms of Service, please contact us at{" "}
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

export default TermsPage;
