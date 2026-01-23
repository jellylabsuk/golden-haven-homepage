import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Gift, Download } from "lucide-react";
import { ArabicDivider, Star8Point } from "@/components/icons/IslamicPatterns";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

const FreeResourcesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast({
        title: "Please enter a valid email",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Placeholder for API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Check your inbox! 📧",
      description: "Your free pregnancy reminders are on the way.",
    });
    
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <section id="free-resources" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-olive" />
      <div className="absolute inset-0 pattern-arabesque opacity-10" />
      
      {/* Decorative stars */}
      <motion.div 
        className="absolute top-16 left-16 text-gold/30"
        animate={{ opacity: [0.3, 0.6, 0.3], rotate: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Star8Point className="w-8 h-8" />
      </motion.div>
      <motion.div 
        className="absolute bottom-20 right-20 text-gold/20"
        animate={{ opacity: [0.2, 0.5, 0.2], rotate: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Star8Point className="w-12 h-12" />
      </motion.div>

      <div className="container relative" ref={ref}>
        <div className="max-w-2xl mx-auto text-center">
          {/* Gift icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/20 mb-6"
          >
            <Gift className="w-8 h-8 text-gold" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-secondary-foreground mb-4">
              Free: 5-Page Pregnancy Reminders
            </h2>
            <ArabicDivider className="w-40 mx-auto text-gold/50 mb-6" opacity={0.5} />
            <p className="font-body text-lg text-secondary-foreground/80 mb-8 leading-relaxed">
              Download our beautifully designed pregnancy reminder cards — daily duas, 
              gratitude prompts, and spiritual self-care tips for expecting mothers.
            </p>
          </motion.div>

          {/* Email form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 focus:border-gold"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-gold hover:bg-gold-light text-primary-foreground px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-60"
            >
              {isSubmitting ? (
                <span className="animate-pulse">Sending...</span>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Send Me the Freebie
                </>
              )}
            </button>
          </motion.form>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-body text-sm text-secondary-foreground/60 mt-4"
          >
            No spam, ever. We respect your privacy.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default FreeResourcesSection;
