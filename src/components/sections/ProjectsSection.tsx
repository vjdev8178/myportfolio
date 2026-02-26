import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Calendar, MapPin } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  company?: string;
  duration?: string;
  location?: string;
}

const experienceProjects: Project[] = [
  {
    id: 1,
    title: 'REST API Development',
    description: 'Developed and maintained REST APIs used in internal and client-facing applications at IRA Technologies. Implemented endpoints for data retrieval, user authentication, and business logic processing.',
    tags: ['Python', 'Flask', 'REST API', 'JSON'],
    image: '/images/project-rest-api.jpg',
    company: 'IRA Technologies India Pvt. Ltd.',
    duration: '3 Months',
    location: 'New Delhi',
  },
  {
    id: 2,
    title: 'Backend System Optimization',
    description: 'Fixed bugs and improved existing features to enhance application performance and stability. Collaborated with the development team to implement new functionalities and optimize backend logic.',
    tags: ['Python', 'MongoDB', 'Debugging', 'Code Review'],
    image: '/images/project-python-backend.jpg',
    company: 'IRA Technologies India Pvt. Ltd.',
    duration: '3 Months',
    location: 'New Delhi',
  },
  {
    id: 3,
    title: 'Database Management',
    description: 'Worked with MongoDB for data storage and retrieval. Designed efficient database schemas and queries to support application requirements and ensure data integrity.',
    tags: ['MongoDB', 'NoSQL', 'Database Design', 'Python'],
    image: '/images/project-mongodb.jpg',
    company: 'IRA Technologies India Pvt. Ltd.',
    duration: '3 Months',
    location: 'New Delhi',
  },
];

const academicProjects: Project[] = [
  {
    id: 4,
    title: 'AI Development Projects',
    description: 'Explored AI development concepts and built projects using Python libraries for machine learning and data processing.',
    tags: ['Python', 'AI/ML', 'Data Processing'],
    image: '/images/project-python-backend.jpg',
  },
  {
    id: 5,
    title: 'Web Development with Flask',
    description: 'Built web applications using Flask framework, implementing routing, templates, and database integration.',
    tags: ['Flask', 'HTML', 'CSS', 'Python'],
    image: '/images/project-rest-api.jpg',
  },
];

function ExperienceCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      className={`flex flex-col ${
        isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
      } gap-8 lg:gap-12 items-center`}
    >
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: index * 0.1 + 0.1 }}
        className="relative w-full lg:w-[58%] group"
      >
        <div className="relative overflow-hidden rounded-2xl">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full aspect-video object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
        className="w-full lg:w-[42%]"
      >
        {/* Company Info */}
        {project.company && (
          <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-text-secondary">
            <span className="flex items-center gap-1">
              <Building2 className="w-4 h-4" />
              {project.company}
            </span>
            {project.duration && (
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {project.duration}
              </span>
            )}
            {project.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {project.location}
              </span>
            )}
          </div>
        )}

        <h3 className="font-display font-bold text-2xl lg:text-3xl text-text-primary mb-3">
          {project.title}
        </h3>
        <p className="text-text-secondary mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-3 py-1 rounded-full bg-white/5 text-text-secondary border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-xl mb-4">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full aspect-[16/10] object-cover"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <h4 className="font-display font-semibold text-lg text-text-primary mb-1 group-hover:text-neon-lime transition-colors">
        {project.title}
      </h4>
      <p className="text-sm text-text-secondary mb-3">{project.description}</p>
      <div className="flex gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-text-secondary"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  return (
    <section id="work" className="relative w-full bg-bg-primary py-20 lg:py-32">
      {/* Section Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="px-8 lg:px-[8vw] mb-16 lg:mb-24"
      >
        <p className="font-mono text-xs text-neon-lime tracking-[0.12em] uppercase mb-4">
          EXPERIENCE
        </p>
        <h2 className="font-display font-bold text-section text-text-primary max-w-[52vw] mb-4">
          Professional Work
        </h2>
        <p className="text-body text-text-secondary max-w-xl">
          My experience as a Python Backend Developer at IRA Technologies India Pvt. Ltd.,
          where I developed REST APIs and optimized backend systems.
        </p>
      </motion.div>

      {/* Experience Projects */}
      <div className="px-8 lg:px-[8vw] space-y-20 lg:space-y-32 mb-24 lg:mb-32">
        {experienceProjects.map((project, index) => (
          <ExperienceCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>

      {/* Academic Projects */}
      <div className="px-8 lg:px-[8vw]">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display font-bold text-2xl text-text-primary mb-8"
        >
          Academic & Personal Projects
        </motion.h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {academicProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
