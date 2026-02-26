import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
  { name: 'Python', level: 90, category: 'Backend' },
  { name: 'Flask', level: 85, category: 'Backend' },
  { name: 'REST APIs', level: 88, category: 'Backend' },
  { name: 'MongoDB', level: 80, category: 'Database' },
  { name: 'HTML/CSS', level: 75, category: 'Frontend' },
  { name: 'AI/ML Basics', level: 70, category: 'AI' },
  { name: 'Git', level: 82, category: 'Tools' },
  { name: 'Debugging', level: 85, category: 'Tools' },
];

const categories = ['Backend', 'Database', 'Frontend', 'AI', 'Tools'];

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-text-primary group-hover:text-neon-lime transition-colors">
          {skill.name}
        </span>
        <span className="font-mono text-sm text-text-secondary">{skill.level}%</span>
      </div>
      <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{
            duration: 1,
            delay: index * 0.05 + 0.2,
            ease: [0.215, 0.61, 0.355, 1] as const,
          }}
          className="absolute top-0 left-0 h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #B6FF2E 0%, #7EE8FA 100%)',
          }}
        />
      </div>
    </motion.div>
  );
}

function CircularSkill({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (skill.level / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex flex-col items-center"
    >
      <div className="relative w-24 h-24 mb-3">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="6"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset } : {}}
            transition={{
              duration: 1.2,
              delay: index * 0.08 + 0.2,
              ease: [0.215, 0.61, 0.355, 1] as const,
            }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B6FF2E" />
              <stop offset="100%" stopColor="#7EE8FA" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-sm font-medium text-text-primary">
            {skill.level}%
          </span>
        </div>
      </div>
      <span className="text-sm text-text-secondary text-center">{skill.name}</span>
    </motion.div>
  );
}

export function SkillsSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  const topSkills = skills.slice(0, 4);
  const otherSkills = skills.slice(4);

  return (
    <section id="about" className="relative w-full bg-bg-secondary py-20 lg:py-32">
      {/* Section Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="px-8 lg:px-[8vw] mb-16"
      >
        <p className="font-mono text-xs text-neon-lime tracking-[0.12em] uppercase mb-4">
          EXPERTISE
        </p>
        <h2 className="font-display font-bold text-section text-text-primary mb-4">
          Skills & Technologies
        </h2>
        <p className="text-body text-text-secondary max-w-xl">
          My technical toolkit as a Python Backend Developer, focused on building
          robust APIs and efficient backend systems.
        </p>
      </motion.div>

      {/* Skills Grid */}
      <div className="px-8 lg:px-[8vw]">
        {/* Category Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {categories.map((cat) => (
            <span
              key={cat}
              className="font-mono text-xs px-4 py-2 rounded-full bg-white/5 text-text-secondary border border-white/10 hover:border-neon-lime/50 hover:text-neon-lime transition-colors cursor-pointer"
            >
              {cat}
            </span>
          ))}
        </motion.div>

        {/* Main Skills with Progress Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-6 mb-16">
          {topSkills.map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Other Skills with Circular Indicators */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display font-semibold text-xl text-text-primary mb-8"
        >
          Additional Skills
        </motion.h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {otherSkills.map((skill, index) => (
            <CircularSkill key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
