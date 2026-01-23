import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, Heart, Moon, Sparkles } from "lucide-react";
import { BRAND } from "@/config/brand";
import { ArabicDivider, GeometricDiamond } from "@/components/icons/IslamicPatterns";

const FeaturedBookSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-warm" />
      <div className="absolute inset-0 pattern-arabesque" />
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 text-gold/10">
        <GeometricDiamond className="w-40 h-40" opacity={0.08} />
      </div>
      <div className="absolute bottom-10 right-10 text-gold/10">
        <GeometricDiamond className="w-32 h-32" opacity={0.06} />
      </div>

      <div className="container relative" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-gold/20 text-gold px-4 py-1.5 rounded-full font-body text-sm mb-4">
            Featured
          </span>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            Our Latest Book
          </h2>
          <ArabicDivider className="w-40 mx-auto text-gold" />
        </motion.div>

        {/* Featured book card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card rounded-3xl shadow-card overflow-hidden border border-border/50">
            <div className="grid md:grid-cols-5 gap-0">
              {/* Book Cover */}
              <div className="md:col-span-2 bg-olive p-8 flex items-center justify-center relative overflow-hidden">
                {/* Pattern overlay */}
                <div className="absolute inset-0 pattern-geometric opacity-20" />
                
                {/* Book visual */}
                <motion.div 
                  className="relative"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-40 h-56 md:w-48 md:h-64 bg-sand-light rounded-lg shadow-xl relative">
                    {/* Book spine shadow */}
                    <div className="absolute left-0 top-0 bottom-0 w-3 bg-sand-dark/20 rounded-l-lg" />
                    
                    {/* Cover content */}
                    <div className="p-5 h-full flex flex-col justify-between">
                      <div>
                        <Moon className="w-8 h-8 text-gold mb-3" />
                        <h4 className="font-heading text-lg text-olive leading-tight">
                          Pregnancy
                        </h4>
                        <p className="font-heading text-2xl text-gold">
                          A New Life
                        </p>
                      </div>
                      <p className="font-body text-xs text-muted-foreground">
                        Hidhayah Haven
                      </p>
                    </div>
                    
                    {/* Decorative corner */}
                    <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
                      <div className="absolute -top-6 -right-6 w-12 h-12 bg-gold/30 rotate-45" />
                    </div>
                  </div>
                  
                  {/* Sparkle effects */}
                  <Sparkles className="absolute -top-3 -right-3 w-6 h-6 text-gold animate-glow" />
                </motion.div>
              </div>

              {/* Book details */}
              <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-gold/10 text-gold px-3 py-1 rounded-full text-xs font-medium">
                    E-Book
                  </span>
                  <span className="bg-olive/10 text-olive px-3 py-1 rounded-full text-xs font-medium">
                    Sisters
                  </span>
                  <span className="bg-clay/30 text-desert px-3 py-1 rounded-full text-xs font-medium">
                    Pregnancy
                  </span>
                </div>

                <h3 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
                  Pregnancy — A New Life
                </h3>

                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  A gentle Islamic companion for pregnancy: worship, dhikr, gratitude, 
                  patience, and hope — with practical daily reminders to nurture both 
                  your body and soul during this blessed journey.
                </p>

                <ul className="space-y-2 mb-8">
                  {[
                    "Daily duas and adhkar for expecting mothers",
                    "Islamic guidance for each trimester",
                    "Spiritual self-care reminders",
                    "Beautifully designed for peaceful reading",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Heart className="w-4 h-4 text-gold shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to={BRAND.urls.pregnancyBook}
                  className="btn-primary inline-flex items-center justify-center gap-2 w-fit"
                >
                  <BookOpen className="w-5 h-5" />
                  View the Book
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedBookSection;
