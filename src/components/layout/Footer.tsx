import { Link } from "react-router-dom";
import { Instagram, Mail, Heart } from "lucide-react";
import { BRAND } from "@/config/brand";
import { Crescent, ArabicDivider } from "@/components/icons/IslamicPatterns";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
      
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Crescent className="w-8 h-8 text-gold" />
              <span className="font-heading text-2xl text-secondary-foreground">
                Hidhayah <span className="text-gold">Haven</span>
              </span>
            </Link>
            <p className="font-body text-secondary-foreground/70 mb-6 max-w-md leading-relaxed">
              A small team dedicated to sharing beneficial Islamic content that brings hearts 
              closer to Allah. All our work is rooted in the Qur'an and Sunnah.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={BRAND.urls.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-secondary-foreground/10 rounded-full hover:bg-gold hover:text-primary-foreground transition-all duration-300"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${BRAND.urls.email}`}
                className="p-3 bg-secondary-foreground/10 rounded-full hover:bg-gold hover:text-primary-foreground transition-all duration-300"
                aria-label="Email us"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-secondary-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {BRAND.footerLinks.quick.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="font-body text-secondary-foreground/70 hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-secondary-foreground">Legal</h4>
            <ul className="space-y-3">
              {BRAND.footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="font-body text-secondary-foreground/70 hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10">
          <ArabicDivider className="w-48 mx-auto text-gold" opacity={0.4} />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="font-body text-sm text-secondary-foreground/60">
            © {new Date().getFullYear()} Hidhayah Haven. All Rights Reserved.
          </p>
          <p className="font-body text-sm text-secondary-foreground/60 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-gold" /> for the Ummah
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
