import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, Star } from "lucide-react";
import { ArabicDivider } from "@/components/icons/IslamicPatterns";

const testimonials = [
  {
    id: 1,
    content: "The Pregnancy e-book was exactly what I needed during my first trimester. The daily reminders helped me stay connected to my faith during such a transformative time.",
    author: "Amina S.",
    role: "First-time Mother",
  },
  {
    id: 2,
    content: "Finally, Islamic content that feels genuine and beautiful. Hidhayah Haven understands what Muslim women truly need — practical guidance with a warm heart.",
    author: "Fatima K.",
    role: "Mother of Three",
  },
  {
    id: 3,
    content: "I've shared these resources with my entire family. The designs are stunning, and the content is deeply rooted in authentic Islamic teachings. JazakAllah khair!",
    author: "Maryam R.",
    role: "Community Leader",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pattern-geometric" />

      <div className="container relative" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-arabic text-xl text-gold/70 mb-3">شهادات</p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            From Our Community
          </h2>
          <ArabicDivider className="w-40 mx-auto text-gold" />
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-8 shadow-soft border border-border/50 h-full flex flex-col relative overflow-hidden">
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-gold/20 absolute top-6 right-6" />
                
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Content */}
                <p className="font-body text-muted-foreground leading-relaxed flex-1 mb-6">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="pt-4 border-t border-border">
                  <p className="font-heading text-foreground">{testimonial.author}</p>
                  <p className="font-body text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
