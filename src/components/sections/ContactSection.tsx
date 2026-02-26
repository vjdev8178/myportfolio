import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const socialLinks = [
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="relative w-full bg-bg-secondary py-20 lg:py-32"
    >
      <div className="px-8 lg:px-[8vw]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-xs text-neon-lime tracking-[0.12em] uppercase mb-4">
            CONTACT
          </p>
          <h2 className="font-display font-bold text-section text-text-primary mb-4">
            Get in Touch
          </h2>
          <p className="text-body text-text-secondary max-w-xl">
            I'm open to new opportunities and collaborations. Feel free to reach out!
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="relative">
                <motion.input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-white/10 focus:border-neon-lime text-text-primary py-3 px-0 outline-none transition-colors duration-300 placeholder-transparent"
                  whileFocus={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                />
                <label className="absolute left-0 top-3 text-text-secondary text-sm transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:top-[-20px] peer-focus:text-xs peer-focus:text-neon-lime peer-[:not(:placeholder-shown)]:top-[-20px] peer-[:not(:placeholder-shown)]:text-xs">
                  Name
                </label>
              </div>

              {/* Email Field */}
              <div className="relative">
                <motion.input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-white/10 focus:border-neon-lime text-text-primary py-3 px-0 outline-none transition-colors duration-300 placeholder-transparent"
                  whileFocus={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                />
                <label className="absolute left-0 top-3 text-text-secondary text-sm transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:top-[-20px] peer-focus:text-xs peer-focus:text-neon-lime peer-[:not(:placeholder-shown)]:top-[-20px] peer-[:not(:placeholder-shown)]:text-xs">
                  Email
                </label>
              </div>

              {/* Message Field */}
              <div className="relative">
                <motion.textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-white/10 focus:border-neon-lime text-text-primary py-3 px-0 outline-none transition-colors duration-300 placeholder-transparent resize-none"
                  whileFocus={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                />
                <label className="absolute left-0 top-3 text-text-secondary text-sm transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:top-[-20px] peer-focus:text-xs peer-focus:text-neon-lime peer-[:not(:placeholder-shown)]:top-[-20px] peer-[:not(:placeholder-shown)]:text-xs">
                  Message
                </label>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-neon-lime text-bg-primary font-semibold rounded-full overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed mt-8"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">
                  {isSubmitting ? 'Sending...' : isSubmitted ? 'Message Sent!' : 'Send Message'}
                </span>
                <Send className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                
                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
              </motion.button>

              {/* Success Message */}
              {isSubmitted && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-neon-lime text-sm"
                >
                  Thank you! I'll get back to you soon.
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-6">
                Let's work together
              </h3>
              <p className="text-text-secondary mb-8 leading-relaxed">
                I'm a Python Backend Developer with experience in building REST APIs
                and working with databases. Currently pursuing BCA at IGNOU, I'm eager
                to take on challenging projects that enhance my technical skills.
              </p>

              {/* Direct Contact Info */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-neon-lime" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Email me at</p>
                    <a
                      href="mailto:vijaydev8178@gmail.com"
                      className="text-text-primary hover:text-neon-lime transition-colors"
                    >
                      vijaydev8178@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-neon-lime" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Call me at</p>
                    <a
                      href="tel:+918178247845"
                      className="text-text-primary hover:text-neon-lime transition-colors"
                    >
                      +91-8178247845
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-neon-lime" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Location</p>
                    <span className="text-text-primary">
                      New Delhi, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="font-mono text-xs text-text-secondary tracking-[0.12em] uppercase mb-4">
                Connect with me
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.08 }}
                    className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-secondary hover:text-neon-lime hover:border-neon-lime/50 transition-colors duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
