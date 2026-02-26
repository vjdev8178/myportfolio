import { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const headlineWords = ['Python', 'Backend', 'Developer'];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: 60,
      opacity: 0,
      rotateX: 45,
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    },
  };

  const fadeUpVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  };

  const scrollToWork = () => {
    const element = document.querySelector('#work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={ref}
      className="relative w-full h-screen overflow-hidden bg-bg-primary"
    >
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <img
          src="/images/hero-city.jpg"
          alt="Night city"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/90 via-bg-primary/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-bg-primary/30" />
      </motion.div>

      {/* Lime Bar */}
      <motion.div
        className="absolute left-1/2 top-[18vh] h-[22vh] w-[3px] z-10"
        style={{
          background: 'linear-gradient(180deg, #B6FF2E 0%, #7EE8FA 100%)',
        }}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
      />

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-center px-8 lg:px-[8vw]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="max-w-[52vw]"
        >
          {/* Name */}
          <motion.p
            variants={fadeUpVariants}
            className="font-mono text-sm text-neon-lime tracking-[0.12em] uppercase mb-4"
          >
            Vijay Choudhary
          </motion.p>

          {/* Headline */}
          <h1 className="font-display font-bold text-text-primary perspective-1000">
            {headlineWords.map((word, index) => (
              <motion.span
                key={index}
                variants={wordVariants}
                className="inline-block mr-[0.3em] text-hero"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUpVariants}
            className="font-mono text-sm lg:text-base text-text-secondary mt-6 tracking-[0.12em] uppercase"
          >
            Python • Flask • MongoDB • REST APIs
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUpVariants}
            className="flex items-center gap-8 mt-10"
          >
            <button
              onClick={scrollToWork}
              className="group flex items-center gap-3 font-medium text-text-primary hover:text-neon-lime transition-colors duration-300"
            >
              <span className="relative">
                View my work
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-neon-lime transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
            </button>
            
            <button
              onClick={scrollToContact}
              className="font-medium text-text-secondary hover:text-text-primary transition-colors duration-300"
            >
              Get in touch
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent z-10" />
    </section>
  );
}
