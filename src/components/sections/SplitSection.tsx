import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, GraduationCap, BookOpen, School } from 'lucide-react';

interface SplitSectionProps {
  id?: string;
  microLabel: string;
  headline: string;
  body: string;
  cta?: string;
  ctaAction?: () => void;
  imageSrc: string;
  imageAlt: string;
  layout: 'left-image' | 'right-image';
  limeBarPosition: 'top' | 'bottom';
  showEducation?: boolean;
}

export function SplitSection({
  id,
  microLabel,
  headline,
  body,
  cta,
  ctaAction,
  imageSrc,
  imageAlt,
  layout,
  limeBarPosition,
  showEducation = false,
}: SplitSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const isImageLeft = layout === 'left-image';

  const panelVariants = {
    hidden: (direction: number) => ({
      x: direction * 100,
      opacity: 0,
    }),
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    },
  };

  const textVariants = {
    hidden: { y: 40, opacity: 0, rotateX: 20 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.7,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    },
  };

  const limeBarVariants = {
    hidden: { scaleY: 0, opacity: 0 },
    visible: {
      scaleY: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  };

  const education = [
    {
      icon: GraduationCap,
      title: 'BCA (Bachelor of Computer Applications)',
      institution: 'IGNOU',
      period: '2024 - 2027',
      status: 'Currently 3rd Semester',
    },
    {
      icon: BookOpen,
      title: '12th Standard',
      institution: 'The National Institute of Open Schooling (NIOS)',
      period: '2022 - 2024',
      status: 'Completed',
    },
    {
      icon: School,
      title: '10th Standard',
      institution: 'Brahampuri Public Sr. Sec. School (CBSE)',
      period: '2020 - 2021',
      status: 'Completed',
    },
  ];

  return (
    <section
      id={id}
      ref={ref}
      className="relative w-full min-h-screen overflow-hidden bg-bg-primary"
    >
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Image Panel */}
        <motion.div
          custom={isImageLeft ? -1 : 1}
          variants={panelVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className={`relative w-full lg:w-1/2 h-[50vh] lg:h-screen ${
            isImageLeft ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
          {/* Image overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/50 via-transparent to-transparent lg:hidden" />
        </motion.div>

        {/* Copy Panel */}
        <motion.div
          custom={isImageLeft ? 1 : -1}
          variants={panelVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className={`relative w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen flex items-center bg-bg-secondary ${
            isImageLeft ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          {/* Center Divider Line (visible on lg) */}
          <div
            className={`hidden lg:block absolute top-0 w-[1px] h-full bg-white/10 ${
              isImageLeft ? 'left-0' : 'right-0'
            }`}
          />

          {/* Lime Bar */}
          <motion.div
            variants={limeBarVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className={`absolute w-[3px] hidden lg:block`}
            style={{
              background: 'linear-gradient(180deg, #B6FF2E 0%, #7EE8FA 100%)',
              height: limeBarPosition === 'top' ? '22vh' : '18vh',
              top: limeBarPosition === 'top' ? '18vh' : '62vh',
              [isImageLeft ? 'left' : 'right']: 'calc(50% - 1.5px)',
            }}
          />

          {/* Content */}
          <div
            className={`px-8 lg:px-[4vw] py-16 lg:py-0 max-w-xl ${
              isImageLeft ? 'lg:ml-[4vw]' : 'lg:mr-[4vw] lg:ml-auto'
            }`}
          >
            <motion.div
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
            >
              {/* Micro Label */}
              <motion.p
                variants={textVariants}
                className="font-mono text-xs lg:text-sm text-neon-lime tracking-[0.12em] uppercase mb-6"
              >
                {microLabel}
              </motion.p>

              {/* Headline */}
              <motion.h2
                variants={textVariants}
                className="font-display font-bold text-section text-text-primary mb-6"
              >
                {headline}
              </motion.h2>

              {/* Body */}
              <motion.p
                variants={textVariants}
                className="text-body text-text-secondary leading-relaxed mb-8"
              >
                {body}
              </motion.p>

              {/* Education Section */}
              {showEducation && (
                <motion.div variants={textVariants} className="space-y-4 mb-8">
                  {education.map((edu, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
                    >
                      <div className="w-10 h-10 rounded-full bg-neon-lime/10 flex items-center justify-center flex-shrink-0">
                        <edu.icon className="w-5 h-5 text-neon-lime" />
                      </div>
                      <div>
                        <h4 className="font-medium text-text-primary text-sm">
                          {edu.title}
                        </h4>
                        <p className="text-text-secondary text-xs mt-1">
                          {edu.institution}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-neon-lime">{edu.period}</span>
                          <span className="text-xs text-text-secondary/60">
                            • {edu.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* CTA */}
              {cta && (
                <motion.button
                  variants={textVariants}
                  onClick={ctaAction}
                  className="group flex items-center gap-2 font-medium text-text-primary hover:text-neon-lime transition-colors duration-300"
                >
                  <span className="relative">
                    {cta}
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-neon-lime transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
