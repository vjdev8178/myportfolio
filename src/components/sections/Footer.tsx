import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative w-full bg-bg-primary border-t border-white/5">
      <div className="px-8 lg:px-[8vw] py-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          {/* Logo & Copyright */}
          <div>
            <motion.a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="font-display text-2xl font-bold text-text-primary tracking-tight inline-block mb-2"
              whileHover={{ scale: 1.02 }}
            >
              Vijay Choudhary
            </motion.a>
            <p className="text-sm text-text-secondary">
              Python Backend Developer
            </p>
            <p className="text-sm text-text-secondary/60 mt-1">
              © {currentYear} All rights reserved.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-text-secondary hover:text-neon-lime transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-sm text-text-secondary hover:text-neon-lime transition-colors duration-300"
            whileHover={{ y: -2 }}
          >
            <span>Back to top</span>
            <motion.div
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-neon-lime/50 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <ArrowUp className="w-4 h-4" />
            </motion.div>
          </motion.button>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-secondary/60">
            New Delhi, India • vijaydev8178@gmail.com • +91-8178247845
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-text-secondary/60 hover:text-text-secondary transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-text-secondary/60 hover:text-text-secondary transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
