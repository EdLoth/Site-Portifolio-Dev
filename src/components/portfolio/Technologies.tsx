import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ScrollReveal from './ScrollReveal';

const techCategories = [
  {
    title: 'Frontend',
    techs: [
      { name: 'React', experience: '5 anos' },
      { name: 'TypeScript', experience: '4 anos' },
      { name: 'Next.js', experience: '3 anos' },
      { name: 'Tailwind CSS', experience: '3 anos' },
      { name: 'Framer Motion', experience: '2 anos' },
      { name: 'Vue.js', experience: '2 anos' },
    ],
  },
  {
    title: 'Backend',
    techs: [
      { name: 'Node.js', experience: '5 anos' },
      { name: 'Python', experience: '3 anos' },
      { name: 'GraphQL', experience: '3 anos' },
      { name: 'PostgreSQL', experience: '4 anos' },
      { name: 'MongoDB', experience: '3 anos' },
      { name: 'Prisma', experience: '2 anos' },
    ],
  },
  {
    title: 'DevOps & Cloud',
    techs: [
      { name: 'Docker', experience: '4 anos' },
      { name: 'AWS', experience: '3 anos' },
      { name: 'Vercel', experience: '3 anos' },
      { name: 'CI/CD', experience: '3 anos' },
      { name: 'Kubernetes', experience: '2 anos' },
      { name: 'Terraform', experience: '1 ano' },
    ],
  },
];

const recentTechs = [
  'React 19', 'Next.js 15', 'Bun', 'Drizzle ORM', 'tRPC', 'Turborepo',
  'Shadcn/ui', 'Zustand', 'TanStack Query', 'Supabase', 'Cloudflare Workers', 'OpenAI API',
];

const marqueeLogos = [
  'React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker',
  'GraphQL', 'AWS', 'Tailwind', 'Python', 'MongoDB', 'Prisma',
];

const TechBadge = ({ name, experience, delay }: { name: string; experience: string; delay: number }) => {
  const badgeRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(badgeRef, { once: true });

  return (
    <motion.div
      ref={badgeRef}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/30 transition-colors"
    >
      <span className="font-medium">{name}</span>
      <span className="text-xs text-mono text-primary">{experience}</span>
    </motion.div>
  );
};

const categoryRevealTypes = ['rotate', 'scale', 'flip'] as const;

const Technologies = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="tecnologias" ref={sectionRef} className="py-20 md:py-28 relative">
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      
      <div className="container-custom">
        {/* Tech Marquee */}
        <ScrollReveal type="blur" delay={0.1}>
          <div className="relative overflow-hidden py-6 mb-12">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...marqueeLogos, ...marqueeLogos].map((tech, i) => (
                <span
                  key={i}
                  className="mx-8 text-4xl md:text-5xl font-bold text-muted/30 hover:text-primary transition-colors duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Section Header */}
        <ScrollReveal type="slide-up">
          <div className="flex items-center gap-4 mb-12">
            <span className="text-mono text-primary text-sm">03</span>
            <h2 className="heading-md">Tecnologias</h2>
            <span className="flex-1 h-[1px] bg-border" />
          </div>
        </ScrollReveal>

        {/* Tech Categories */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {techCategories.map((category, categoryIndex) => (
            <ScrollReveal 
              key={category.title} 
              type={categoryRevealTypes[categoryIndex]} 
              delay={categoryIndex * 0.15}
            >
              <div className="glass-card rounded-2xl p-6 lg:p-8 h-full">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-primary text-sm">
                      {categoryIndex === 0 ? '🎨' : categoryIndex === 1 ? '⚙️' : '☁️'}
                    </span>
                  </span>
                  {category.title}
                </h3>

                <div className="space-y-3">
                  {category.techs.map((tech, techIndex) => (
                    <TechBadge
                      key={tech.name}
                      name={tech.name}
                      experience={tech.experience}
                      delay={categoryIndex * 0.1 + techIndex * 0.05}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Recent Technologies */}
        <ScrollReveal type="fade-up" delay={0.3}>
          <div className="mt-16">
            <h3 className="text-lg font-semibold mb-6 text-center">
              Tecnologias <span className="text-gradient">recentes</span> que estou usando
            </h3>
            
            <div className="flex flex-wrap justify-center gap-3">
              {recentTechs.map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.05, duration: 0.4 }}
                  className="px-4 py-2 rounded-full text-sm bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Additional Info */}
        <ScrollReveal type="fade-up" delay={0.5}>
          <div className="mt-12 text-center">
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Sempre em busca de aprender novas tecnologias e metodologias. 
              Atualmente explorando <span className="text-primary">IA/ML</span>, <span className="text-primary">Web3</span> e <span className="text-primary">Edge Computing</span>.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Technologies;
