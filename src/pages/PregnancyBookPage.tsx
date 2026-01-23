import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, Heart, Moon, Sparkles, Star, Check, Gift } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { ArabicDivider, GeometricDiamond, NiqabSilhouette, Star8Point } from "@/components/icons/IslamicPatterns";

const features = [
  "100+ pages of Islamic guidance for expecting mothers",
  "Daily duas and adhkar for each trimester",
  "Spiritual self-care reminders and gratitude prompts",
  "Beautiful, calming illustrations throughout",
  "Practical tips rooted in Qur'an and Sunnah",
  "Digital format - instant download",
];

const PregnancyBookPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 pattern-arabesque" />
        
        {/* Decorative */}
        <motion.div 
          className="absolute top-40 right-16 text-gold/10 hidden lg:block"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <GeometricDiamond className="w-40 h-40" opacity={0.1} />
        </motion.div>

        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-gold/20 text-gold px-3 py-1 rounded-full text-xs font-medium">
                  E-Book
                </span>
                <span className="bg-olive/10 text-olive px-3 py-1 rounded-full text-xs font-medium">
                  For Sisters
                </span>
                <span className="bg-clay/30 text-desert px-3 py-1 rounded-full text-xs font-medium">
                  Instant Download
                </span>
              </div>

              <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-4 leading-tight">
                Pregnancy — <span className="text-gradient-gold">A New Life</span>
              </h1>

              <p className="font-body text-lg text-muted-foreground leading-relaxed mb-6">
                A gentle Islamic companion for your pregnancy journey. Filled with daily duas, 
                adhkar, gratitude prompts, and spiritual reminders to nurture both your body 
                and soul during this blessed time.
              </p>

              <div className="bg-card rounded-xl p-5 shadow-soft border border-border/50 mb-8">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-heading text-3xl text-gold">$19</span>
                  <span className="font-body text-muted-foreground line-through">$29</span>
                  <span className="bg-gold/20 text-gold px-2 py-0.5 rounded text-xs font-medium">
                    35% OFF
                  </span>
                </div>
                <p className="font-body text-sm text-muted-foreground">
                  Launch price • Digital PDF download
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary flex items-center justify-center gap-2 text-lg py-4 px-8">
                  <BookOpen className="w-5 h-5" />
                  Get the Book
                </button>
                <a 
                  href="#preview" 
                  className="btn-outline flex items-center justify-center gap-2"
                >
                  Preview Pages
                </a>
              </div>
            </motion.div>

            {/* Book Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                {/* Book */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="w-64 h-80 md:w-80 md:h-96 bg-sand-light rounded-xl shadow-2xl relative overflow-hidden">
                    {/* Spine */}
                    <div className="absolute left-0 top-0 bottom-0 w-5 bg-sand-dark/30 rounded-l-xl" />
                    
                    {/* Cover content */}
                    <div className="p-8 h-full flex flex-col justify-between relative">
                      {/* Pattern overlay */}
                      <div className="absolute inset-0 pattern-arabesque opacity-10" />
                      
                      <div className="relative">
                        <Moon className="w-12 h-12 text-gold mb-4" />
                        <h3 className="font-heading text-2xl text-olive leading-tight">
                          Pregnancy
                        </h3>
                        <p className="font-heading text-4xl text-gold mt-1">
                          A New Life
                        </p>
                        <p className="font-body text-sm text-muted-foreground mt-4">
                          An Islamic companion for expecting mothers
                        </p>
                      </div>
                      
                      <div className="relative">
                        <NiqabSilhouette className="w-20 h-28 text-desert/60 ml-auto" opacity={0.5} />
                      </div>
                      
                      <p className="font-body text-xs text-muted-foreground relative">
                        Hidhayah Haven
                      </p>
                    </div>
                    
                    {/* Corner ribbon */}
                    <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                      <div className="absolute -top-10 -right-10 w-20 h-20 bg-gold/40 rotate-45" />
                    </div>
                  </div>
                  
                  <Sparkles className="absolute -top-4 -right-4 w-10 h-10 text-gold animate-glow" />
                  <Star8Point className="absolute -bottom-2 -left-2 w-6 h-6 text-gold/50" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-sand-dark/20 relative">
        <div className="absolute inset-0 pattern-overlay" />
        
        <div className="container relative">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl text-foreground mb-4">
              What's Inside
            </h2>
            <ArabicDivider className="w-40 mx-auto text-gold" />
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="grid gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-4 bg-card rounded-xl p-4 shadow-soft border border-border/50"
                >
                  <div className="shrink-0 w-8 h-8 rounded-full bg-gold/20 text-gold flex items-center justify-center">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="font-body text-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 relative">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-gold text-gold" />
              ))}
            </div>
            
            <blockquote className="font-body text-xl text-foreground leading-relaxed mb-6">
              "This e-book was my constant companion during pregnancy. The daily duas helped me 
              stay connected to Allah, and the beautiful design made reading it such a peaceful 
              experience. <span className="italic">JazakAllah khair</span> to the Hidhayah Haven team!"
            </blockquote>
            
            <div>
              <p className="font-heading text-foreground">Amina S.</p>
              <p className="font-body text-sm text-muted-foreground">First-time Mother</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-olive relative overflow-hidden">
        <div className="absolute inset-0 pattern-arabesque opacity-10" />
        
        <div className="container relative">
          <div className="max-w-2xl mx-auto text-center">
            <Gift className="w-12 h-12 text-gold mx-auto mb-4" />
            
            <h2 className="font-heading text-3xl text-secondary-foreground mb-4">
              Begin Your Blessed Journey
            </h2>
            
            <p className="font-body text-lg text-secondary-foreground/80 mb-8">
              Download your copy today and nurture your faith throughout this beautiful 
              chapter of your life.
            </p>
            
            <button className="bg-gold hover:bg-gold-light text-primary-foreground px-8 py-4 rounded-lg font-medium text-lg flex items-center gap-2 mx-auto transition-all duration-300">
              <BookOpen className="w-5 h-5" />
              Get the Book — $19
              <ArrowRight className="w-5 h-5" />
            </button>
            
            <p className="font-body text-sm text-secondary-foreground/60 mt-4">
              Instant PDF download • 30-day satisfaction guarantee
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PregnancyBookPage;
