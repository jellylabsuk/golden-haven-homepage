import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { Crescent, Star8Point } from "@/components/icons/IslamicPatterns";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background texture-paper flex items-center justify-center relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 pattern-arabesque" />
      
      {/* Decorative stars */}
      <motion.div 
        className="absolute top-20 left-20 text-gold/30"
        animate={{ opacity: [0.3, 0.6, 0.3], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Star8Point className="w-8 h-8" />
      </motion.div>
      <motion.div 
        className="absolute bottom-32 right-24 text-gold/20"
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Star8Point className="w-12 h-12" />
      </motion.div>

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md mx-auto"
        >
          {/* Crescent icon */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mb-8"
          >
            <Crescent className="w-20 h-20 text-gold mx-auto" opacity={0.7} />
          </motion.div>

          <h1 className="font-heading text-6xl text-foreground mb-4">404</h1>
          
          <p className="font-arabic text-xl text-gold/70 mb-4">
            الطريق المفقود
          </p>
          
          <h2 className="font-heading text-2xl text-foreground mb-4">
            Page Not Found
          </h2>
          
          <p className="font-body text-muted-foreground mb-8 leading-relaxed">
            It seems you've wandered off the path. Don't worry — let's guide you back 
            to where you need to be.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="btn-primary flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="btn-outline flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
