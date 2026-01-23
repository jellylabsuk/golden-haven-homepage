import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, ChevronDown } from "lucide-react";
import { Lantern, NiqabSilhouette, ArchShape, DesertHorizon, Star8Point } from "@/components/icons/IslamicPatterns";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 pattern-arabesque" />
      
      {/* Decorative elements */}
      <motion.div 
        className="absolute top-32 right-10 md:right-20 text-gold/20"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Lantern className="w-16 h-24 md:w-24 md:h-36" />
      </motion.div>
      
      <motion.div 
        className="absolute bottom-40 left-10 text-gold/15 hidden lg:block"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Lantern className="w-20 h-32" />
      </motion.div>

      <div className="absolute top-40 left-1/4 text-gold/10 hidden md:block">
        <Star8Point className="w-8 h-8" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            {/* Arabic accent */}
            <motion.p 
              className="font-arabic text-2xl text-gold/70 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              بِسْمِ ٱللَّٰهِ
            </motion.p>
            
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
              A gentle path{" "}
              <span className="text-gradient-gold">back to Allah</span>
            </h1>
            
            <p className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Islamic reminders, spiritual motivation, and carefully crafted books for sisters, 
              families, and the Ummah — to grow day by day, <span className="italic">In shaa Allah</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link 
                to="/books" 
                className="btn-primary flex items-center justify-center gap-2 text-base"
              >
                <BookOpen className="w-5 h-5" />
                Browse Books
              </Link>
              <a 
                href="#what-we-offer" 
                className="btn-outline flex items-center justify-center gap-2 text-base"
              >
                What We Offer
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right: Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-72 h-80 md:w-96 md:h-[420px]">
              {/* Arch frame */}
              <ArchShape className="absolute inset-0 w-full h-full text-gold/30" />
              
              {/* Desert horizon */}
              <div className="absolute bottom-0 left-0 right-0 text-desert/40">
                <DesertHorizon className="w-full h-24" />
              </div>
              
              {/* Niqab silhouette with book */}
              <motion.div 
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-desert"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <NiqabSilhouette className="w-28 h-40 md:w-36 md:h-52" opacity={0.85} />
              </motion.div>
              
              {/* Glowing lantern */}
              <motion.div 
                className="absolute top-12 right-8 text-gold"
                animate={{ 
                  y: [0, -6, 0],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Lantern className="w-10 h-16 md:w-14 md:h-22" />
                {/* Glow effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gold/20 rounded-full blur-xl" />
              </motion.div>

              {/* Stars */}
              <motion.div
                className="absolute top-20 left-12 text-gold/40"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Star8Point className="w-3 h-3" />
              </motion.div>
              <motion.div
                className="absolute top-32 right-16 text-gold/30"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
              >
                <Star8Point className="w-4 h-4" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
