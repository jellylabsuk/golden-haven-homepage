import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, BookOpen } from "lucide-react";
import { BRAND } from "@/config/brand";
import { Crescent } from "@/components/icons/IslamicPatterns";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-sand-light/95 backdrop-blur-sm shadow-soft py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <Crescent className="w-7 h-7 text-gold transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-heading text-xl md:text-2xl text-foreground tracking-wide">
            Hidhayah <span className="text-gold">Haven</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {BRAND.navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`relative font-body text-sm tracking-wide transition-colors duration-200 ${
                location.pathname === item.href
                  ? "text-gold"
                  : "text-foreground/80 hover:text-gold"
              }`}
            >
              {item.name}
              {location.pathname === item.href && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold"
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#free-resources"
            className="font-body text-sm text-foreground/80 hover:text-gold transition-colors"
          >
            Free Resources
          </a>
          <Link to="/books" className="btn-primary flex items-center gap-2 text-sm py-2.5 px-5">
            <BookOpen className="w-4 h-4" />
            Explore Books
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-foreground"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-sand-light/98 backdrop-blur-sm border-t border-border"
          >
            <div className="container py-6 flex flex-col gap-4">
              {BRAND.navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`font-body text-lg py-2 transition-colors ${
                    location.pathname === item.href
                      ? "text-gold"
                      : "text-foreground/80"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-border flex flex-col gap-3">
                <a
                  href="#free-resources"
                  className="font-body text-foreground/80"
                >
                  Free Resources
                </a>
                <Link to="/books" className="btn-primary text-center">
                  Explore Books
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
