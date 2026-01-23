import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { ArabicDivider, MosqueSilhouette, NiqabSilhouette, Star8Point } from "@/components/icons/IslamicPatterns";
import { Heart, BookOpen, Users, Target } from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "Rooted in Qur'an & Sunnah",
    description: "Every piece of content we create is grounded in authentic Islamic sources, ensuring you receive guidance that is true to our beautiful deen.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "We pour our hearts into every book, every design, and every word — because we believe beneficial knowledge should also be beautifully presented.",
  },
  {
    icon: Users,
    title: "For the Ummah",
    description: "Our mission extends to all Muslims — sisters, brothers, children, elders, new Muslims — everyone seeking to strengthen their connection with Allah.",
  },
  {
    icon: Target,
    title: "Practical & Applicable",
    description: "We focus on creating content that you can apply in your daily life, not just theoretical knowledge but actionable guidance for real situations.",
  },
];

const AboutPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 pattern-arabesque" />
        
        {/* Decorative elements */}
        <motion.div 
          className="absolute top-40 right-10 text-gold/10 hidden lg:block"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <MosqueSilhouette className="w-48 h-32" opacity={0.15} />
        </motion.div>

        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <p className="font-arabic text-2xl text-gold/70 mb-4">من نحن</p>
            <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
              About Hidhayah Haven
            </h1>
            <ArabicDivider className="w-48 mx-auto text-gold mb-8" />
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 relative">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block bg-gold/10 text-gold px-4 py-1.5 rounded-full font-body text-sm mb-6">
                Our Story
              </span>
              
              <h2 className="font-heading text-3xl text-foreground mb-6">
                A Haven for Hearts Seeking Guidance
              </h2>
              
              <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
                <p>
                  Hidhayah Haven began with a simple observation: so many Muslims are seeking 
                  genuine, practical Islamic guidance, but often find content that feels either 
                  too academic or too watered down.
                </p>
                <p>
                  We wanted to create something different — resources that feel like they're 
                  coming from a caring friend who understands your struggles, while still being 
                  firmly rooted in the Qur'an and Sunnah.
                </p>
                <p>
                  Our name reflects our mission: <span className="text-foreground font-medium">Hidhayah</span> (guidance) 
                  and <span className="text-foreground font-medium">Haven</span> (a safe place). We strive to be 
                  that safe space where Muslims of all backgrounds can find the spiritual 
                  nourishment they need.
                </p>
                <p className="italic text-gold">
                  "And whoever relies upon Allah — then He is sufficient for him." 
                  <span className="text-muted-foreground not-italic"> — Qur'an 65:3</span>
                </p>
              </div>
            </motion.div>

            {/* Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                {/* Background circle */}
                <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-sand-dark/30 flex items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <NiqabSilhouette className="w-40 h-56 text-desert" opacity={0.8} />
                  </motion.div>
                </div>
                
                {/* Decorative stars */}
                <motion.div
                  className="absolute top-8 right-8 text-gold"
                  animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Star8Point className="w-6 h-6" />
                </motion.div>
                <motion.div
                  className="absolute bottom-16 left-4 text-gold/60"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                >
                  <Star8Point className="w-4 h-4" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-olive relative overflow-hidden">
        <div className="absolute inset-0 pattern-arabesque opacity-10" />
        
        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block bg-gold/20 text-gold px-4 py-1.5 rounded-full font-body text-sm mb-6">
              Our Mission
            </span>
            
            <h2 className="font-heading text-3xl md:text-4xl text-secondary-foreground mb-6">
              To bring hearts closer to Allah through beautiful, authentic Islamic content
            </h2>
            
            <p className="font-body text-lg text-secondary-foreground/80 leading-relaxed">
              We believe that learning about Islam should be a joyful experience. Our goal is to 
              create resources that inspire, educate, and guide Muslims on their spiritual journey — 
              one beautifully crafted page at a time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 relative">
        <div className="absolute inset-0 pattern-geometric" />
        
        <div className="container relative">
          <div className="text-center mb-16">
            <span className="inline-block bg-gold/10 text-gold px-4 py-1.5 rounded-full font-body text-sm mb-4">
              What We Stand For
            </span>
            <h2 className="font-heading text-3xl text-foreground mb-4">
              Our Values
            </h2>
            <ArabicDivider className="w-40 mx-auto text-gold" />
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-card rounded-2xl p-8 shadow-soft border border-border/50 h-full">
                  <div className="flex items-start gap-5">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
                      <value.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl text-foreground mb-3">
                        {value.title}
                      </h3>
                      <p className="font-body text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
