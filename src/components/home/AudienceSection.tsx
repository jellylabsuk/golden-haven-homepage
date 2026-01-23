import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Heart, Star, Compass, Home, BookOpen, Sunrise, ArrowRight } from "lucide-react";
import { BRAND } from "@/config/brand";
import { ArabicDivider } from "@/components/icons/IslamicPatterns";

const iconMap = {
  heart: Heart,
  star: Star,
  compass: Compass,
  home: Home,
  book: BookOpen,
  sunrise: Sunrise,
};

const AudienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-sand-dark/30 relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 pattern-overlay" />

      <div className="container relative" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-arabic text-xl text-gold/70 mb-3">لمن نخدم</p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-6">
            For Every Heart Seeking Guidance
          </h2>
          <ArabicDivider className="w-40 mx-auto text-gold mb-8" />
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Our resources are carefully crafted for different members of the Ummah, 
            each on their unique journey towards Allah.
          </p>
        </motion.div>

        {/* Audience grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BRAND.audiences.map((audience, index) => {
            const Icon = iconMap[audience.icon as keyof typeof iconMap] || Heart;
            
            return (
              <motion.div
                key={audience.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={`/books?audience=${audience.id}`}
                  className="group block bg-card rounded-xl p-6 shadow-soft card-hover border border-border/50 h-full"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-lg bg-olive/10 text-olive flex items-center justify-center group-hover:bg-olive group-hover:text-secondary-foreground transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-lg text-foreground mb-1 group-hover:text-gold transition-colors">
                        {audience.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {audience.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground/40 group-hover:text-gold group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;
