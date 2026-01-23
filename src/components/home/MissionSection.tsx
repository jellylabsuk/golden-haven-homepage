import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Heart, Sun } from "lucide-react";
import { ArabicDivider, GeometricDiamond } from "@/components/icons/IslamicPatterns";

const credibilityTiles = [
  {
    icon: BookOpen,
    title: "Qur'an & Sunnah Centered",
    description: "All our content is rooted in authentic Islamic sources",
  },
  {
    icon: Heart,
    title: "Warm, Modest Visuals",
    description: "Beautiful designs that respect Islamic values",
  },
  {
    icon: Sun,
    title: "Practical Daily Guidance",
    description: "Actionable reminders for everyday life",
  },
];

const MissionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="what-we-offer" className="py-24 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 pattern-geometric" />
      
      {/* Decorative diamond */}
      <div className="absolute top-20 right-10 text-gold/10 hidden lg:block">
        <GeometricDiamond className="w-32 h-32" opacity={0.15} />
      </div>
      <div className="absolute bottom-20 left-10 text-gold/10 hidden lg:block">
        <GeometricDiamond className="w-24 h-24" opacity={0.1} />
      </div>

      <div className="container relative" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-arabic text-xl text-gold/70 mb-3">من نحن</p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-6">
            Who We Are
          </h2>
          <ArabicDivider className="w-40 mx-auto text-gold mb-8" />
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We are <span className="text-foreground font-medium">Hidhayah Haven</span> — a small 
            team dedicated to sharing beneficial Islamic content that brings hearts closer to Allah. 
            Our mission is to provide gentle, authentic guidance for Muslims seeking to strengthen 
            their connection with their Creator.
          </p>
        </motion.div>

        {/* Credibility tiles */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {credibilityTiles.map((tile, index) => (
            <motion.div
              key={tile.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-8 shadow-soft card-hover border border-border/50 text-center h-full">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gold/10 text-gold mb-5 group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-300">
                  <tile.icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading text-lg text-foreground mb-3">
                  {tile.title}
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {tile.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
