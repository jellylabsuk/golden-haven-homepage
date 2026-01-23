import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Bell, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { BRAND } from "@/config/brand";
import { ArabicDivider } from "@/components/icons/IslamicPatterns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const coverColors = {
  olive: "bg-olive",
  gold: "bg-gold-dark",
  desert: "bg-desert",
};

const UpcomingBooksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [scrollPosition, setScrollPosition] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleNotify = () => {
    if (!email || !email.includes("@")) {
      toast({
        title: "Please enter a valid email",
        variant: "destructive",
      });
      return;
    }
    
    // Placeholder for API call
    toast({
      title: "You're on the list!",
      description: `We'll notify you at ${email} when "${selectedBook}" is ready.`,
    });
    setEmail("");
    setSelectedBook(null);
  };

  const scroll = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const scrollAmount = 320;
    const newPosition = direction === "left" 
      ? Math.max(0, scrollPosition - scrollAmount)
      : scrollPosition + scrollAmount;
    
    carouselRef.current.scrollTo({ left: newPosition, behavior: "smooth" });
    setScrollPosition(newPosition);
  };

  return (
    <section className="py-24 bg-sand-dark/20 relative overflow-hidden">
      <div className="absolute inset-0 pattern-overlay" />

      <div className="container relative" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-olive/10 text-olive px-4 py-1.5 rounded-full font-body text-sm mb-4">
            Coming Soon
          </span>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            Upcoming Books
          </h2>
          <ArabicDivider className="w-40 mx-auto text-gold mb-6" />
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Be the first to know when our new books are released. Join the waitlist and 
            we'll notify you, <span className="italic">In shaa Allah</span>.
          </p>
        </motion.div>

        {/* Carousel navigation */}
        <div className="flex justify-end gap-2 mb-6">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-card border border-border hover:bg-muted transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-card border border-border hover:bg-muted transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Books carousel */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {BRAND.upcomingBooks.map((book, index) => (
            <motion.div
              key={book.title}
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="shrink-0 w-72 snap-start"
            >
              <div className="bg-card rounded-2xl overflow-hidden shadow-soft border border-border/50 card-hover h-full">
                {/* Book cover */}
                <div className={`${coverColors[book.cover as keyof typeof coverColors]} h-48 relative overflow-hidden`}>
                  <div className="absolute inset-0 pattern-arabesque opacity-30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4">
                      <BookOpen className="w-10 h-10 text-secondary-foreground/70 mx-auto mb-2" />
                      <span className="font-heading text-secondary-foreground/80 text-sm">
                        Coming Soon
                      </span>
                    </div>
                  </div>
                </div>

                {/* Book info */}
                <div className="p-5">
                  <h3 className="font-heading text-lg text-foreground mb-2">
                    {book.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mb-4 leading-relaxed">
                    {book.description}
                  </p>
                  <button
                    onClick={() => setSelectedBook(book.title)}
                    className="w-full flex items-center justify-center gap-2 bg-gold/10 hover:bg-gold hover:text-primary-foreground text-gold py-2.5 rounded-lg transition-all duration-300 font-medium text-sm"
                  >
                    <Bell className="w-4 h-4" />
                    Notify Me
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Notification modal */}
      <Dialog open={!!selectedBook} onOpenChange={() => setSelectedBook(null)}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl text-foreground">
              Get Notified
            </DialogTitle>
            <DialogDescription className="font-body text-muted-foreground">
              Enter your email to be notified when <span className="font-medium text-foreground">"{selectedBook}"</span> is ready.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <Input
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background border-border"
            />
            <Button onClick={handleNotify} className="w-full btn-primary">
              <Bell className="w-4 h-4 mr-2" />
              Notify Me
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default UpcomingBooksSection;
