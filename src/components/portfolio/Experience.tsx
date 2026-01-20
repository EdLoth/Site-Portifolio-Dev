import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ScrollReveal from './ScrollReveal';

const experiences = [
  {
    role: 'Senior Full Stack Developer',
    company: 'Tech Innovators',
    period: '2022 - Presente',
    description: 'Liderança técnica de uma equipe de 8 desenvolvedores. Arquitetura de microserviços e implementação de CI/CD.',
    highlights: ['React', 'Node.js', 'AWS', 'Kubernetes'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Digital Solutions',
    period: '2020 - 2022',
    description: 'Desenvolvimento de aplicações web escaláveis para clientes enterprise. Migração de sistemas legados.',
    highlights: ['TypeScript', 'GraphQL', 'PostgreSQL', 'Docker'],
  },
  {
    role: 'Frontend Developer',
    company: 'StartupXYZ',
    period: '2019 - 2020',
    description: 'Criação de interfaces responsivas e acessíveis. Implementação de design systems e componentização.',
    highlights: ['React', 'Redux', 'Styled Components', 'Jest'],
  },
  {
    role: 'Junior Developer',
    company: 'Agency Creative',
    period: '2018 - 2019',
    description: 'Desenvolvimento de sites e landing pages para diversos clientes. Primeira experiência profissional.',
    highlights: ['HTML/CSS', 'JavaScript', 'WordPress', 'PHP'],
  },
];

const revealTypes = ['fade-right', 'fade-left', 'fade-right', 'fade-left'] as const;

const ExperienceCard = ({ experience, index }: { experience: typeof experiences[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <ScrollReveal type={revealTypes[index % 4]} delay={index * 0.15}>
      <div
        ref={cardRef}
        className="relative pl-8 pb-10 last:pb-0"
      >
        {/* Timeline Line */}
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-border">
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: '100%' } : {}}
            transition={{ duration: 1, delay: index * 0.15 }}
            className="w-full bg-gradient-to-b from-primary to-transparent"
          />
        </div>

        {/* Timeline Dot */}
        <div className="absolute left-0 top-0 w-[2px] h-4 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
            className="absolute -left-[5px] w-3 h-3 rounded-full bg-primary glow-effect"
          />
        </div>

        {/* Content */}
        <div className="glass-card rounded-xl p-6 lg:p-8 hover:border-primary/30 transition-colors duration-300">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl font-bold mb-1">{experience.role}</h3>
              <p className="text-primary font-medium">{experience.company}</p>
            </div>
            <span className="text-mono text-sm text-muted-foreground px-3 py-1 rounded-full bg-secondary">
              {experience.period}
            </span>
          </div>

          <p className="text-muted-foreground mb-4 leading-relaxed">
            {experience.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {experience.highlights.map((highlight) => (
              <span
                key={highlight}
                className="px-3 py-1 rounded-full text-xs text-mono border border-border text-muted-foreground"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="experiencia" ref={sectionRef} className="py-20 md:py-28 relative bg-card/30">
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      
      <div className="container-custom">
        {/* Section Header */}
        <ScrollReveal type="flip">
          <div className="flex items-center gap-4 mb-12">
            <span className="text-mono text-primary text-sm">04</span>
            <h2 className="heading-md">Experiência</h2>
            <span className="flex-1 h-[1px] bg-border" />
          </div>
        </ScrollReveal>

        {/* Experience Timeline */}
        <div className="max-w-3xl mx-auto">
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} experience={experience} index={index} />
          ))}
        </div>

        {/* Download CV */}
        <ScrollReveal type="scale" delay={0.5}>
          <div className="text-center mt-12">
            <motion.a
              href="#"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Download CV
            </motion.a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Experience;
