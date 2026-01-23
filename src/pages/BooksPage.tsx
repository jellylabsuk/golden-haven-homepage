import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, Clock, Heart, Moon, Sparkles, Sun, Users } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { BRAND } from "@/config/brand";
import { ArabicDivider, GeometricDiamond } from "@/components/icons/IslamicPatterns";

const featuredBook = {
  title: "Pregnancy — A New Life",
  description: "A gentle Islamic companion for your pregnancy journey. Filled with daily duas, adhkar, gratitude prompts, and spiritual reminders for expecting mothers.",
  tags: ["E-Book", "Sisters", "Pregnancy"],
  features: [
    "Daily duas and adhkar for expecting mothers",
    "Islamic guidance for each trimester",
    "Spiritual self-care reminders",
    "Beautifully designed pages",
  ],
  link: BRAND.urls.pregnancyBook,
};

const coverColors: Record<string, string> = {
  olive: "bg-olive",
  gold: "bg-gold-dark",
  desert: "bg-desert",
};

const BooksPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 pattern-arabesque" />
        
        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <p className="font-arabic text-2xl text-gold/70 mb-4">كُتُبُنَا</p>
            <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
              Our Books
            </h1>
            <ArabicDivider className="w-48 mx-auto text-gold mb-8" />
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Carefully crafted Islamic resources to nurture your faith, guide your family, 
              and bring you closer to Allah — one page at a time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Book */}
      <section className="py-16 relative">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-gold/20 text-gold px-4 py-1.5 rounded-full font-body text-sm mb-6">
              Featured Release
            </span>
            
            <div className="bg-card rounded-3xl shadow-card overflow-hidden border border-border/50">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Book Cover */}
                <div className="bg-olive p-12 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 pattern-geometric opacity-20" />
                  
                  <motion.div 
                    className="relative"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="w-52 h-72 bg-sand-light rounded-xl shadow-xl relative">
                      <div className="absolute left-0 top-0 bottom-0 w-4 bg-sand-dark/20 rounded-l-xl" />
                      
                      <div className="p-6 h-full flex flex-col justify-between">
                        <div>
                          <Moon className="w-10 h-10 text-gold mb-4" />
                          <h4 className="font-heading text-xl text-olive leading-tight">
                            Pregnancy
                          </h4>
                          <p className="font-heading text-3xl text-gold">
                            A New Life
                          </p>
                        </div>
                        <p className="font-body text-sm text-muted-foreground">
                          Hidhayah Haven
                        </p>
                      </div>
                      
                      <div className="absolute top-0 right-0 w-14 h-14 overflow-hidden">
                        <div className="absolute -top-7 -right-7 w-14 h-14 bg-gold/30 rotate-45" />
                      </div>
                    </div>
                    
                    <Sparkles className="absolute -top-4 -right-4 w-8 h-8 text-gold animate-glow" />
                  </motion.div>
                </div>

                {/* Book Details */}
                <div className="p-10 md:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featuredBook.tags.map((tag) => (
                      <span key={tag} className="bg-gold/10 text-gold px-3 py-1 rounded-full text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-heading text-3xl text-foreground mb-4">
                    {featuredBook.title}
                  </h2>

                  <p className="font-body text-muted-foreground leading-relaxed mb-6">
                    {featuredBook.description}
                  </p>

                  <ul className="space-y-2 mb-8">
                    {featuredBook.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Heart className="w-4 h-4 text-gold shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={featuredBook.link}
                    className="btn-primary inline-flex items-center justify-center gap-2 w-fit"
                  >
                    <BookOpen className="w-5 h-5" />
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Coming Soon Books */}
      <section className="py-16 bg-sand-dark/20 relative">
        <div className="absolute inset-0 pattern-overlay" />
        
        <div className="container relative">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 bg-olive/10 text-olive px-4 py-1.5 rounded-full font-body text-sm mb-4">
              <Clock className="w-4 h-4" />
              Coming Soon
            </span>
            <h2 className="font-heading text-3xl text-foreground mb-4">
              Books in Progress
            </h2>
            <ArabicDivider className="w-40 mx-auto text-gold" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND.upcomingBooks.map((book, index) => (
              <motion.div
                key={book.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-soft border border-border/50"
              >
                <div className={`${coverColors[book.cover]} h-40 relative overflow-hidden`}>
                  <div className="absolute inset-0 pattern-arabesque opacity-30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BookOpen className="w-10 h-10 text-secondary-foreground/60" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg text-foreground mb-2">
                    {book.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground">
                    {book.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 relative">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl text-foreground mb-4">
              Browse by Audience
            </h2>
            <ArabicDivider className="w-40 mx-auto text-gold" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BRAND.audiences.slice(0, 6).map((audience, index) => (
              <motion.div
                key={audience.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={`/books?audience=${audience.id}`}
                  className="block bg-card rounded-xl p-5 shadow-soft border border-border/50 hover:shadow-card hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-gold" />
                    <span className="font-heading text-foreground">{audience.title}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BooksPage;
