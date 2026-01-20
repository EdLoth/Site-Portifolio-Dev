import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import ProjectModal from './ProjectModal';
import ScrollReveal from './ScrollReveal';

// Import project images
import projectEcommerce from '@/assets/project-ecommerce.jpg';
import projectAnalytics from '@/assets/project-analytics.jpg';
import projectFintech from '@/assets/project-fintech.jpg';
import projectCms from '@/assets/project-cms.jpg';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Plataforma completa de e-commerce com pagamentos integrados, gestão de inventário e dashboard administrativo.',
    longDescription: 'Uma plataforma de e-commerce robusta e escalável, desenvolvida do zero com foco em performance e experiência do usuário. O sistema inclui gestão completa de produtos, carrinho de compras inteligente, integração com múltiplos gateways de pagamento (Stripe, PayPal), sistema de cupons e promoções, e um dashboard administrativo completo para gerenciamento de pedidos e análise de vendas.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis', 'Docker'],
    image: projectEcommerce,
    screenshots: [projectAnalytics, projectCms],
    demoLink: 'https://demo.example.com',
    codeLink: 'https://github.com/example/ecommerce',
    featured: true,
    year: '2024',
    role: 'Full Stack Developer',
  },
  {
    id: 2,
    title: 'Dashboard Analytics',
    description: 'Sistema de analytics em tempo real com visualizações interativas e relatórios customizáveis.',
    longDescription: 'Dashboard de analytics empresarial que processa milhões de eventos em tempo real. Desenvolvido com arquitetura orientada a eventos, permite visualizações personalizadas, alertas automatizados, e exportação de relatórios. A interface foi otimizada para grandes volumes de dados com virtualização e lazy loading.',
    tags: ['TypeScript', 'Next.js', 'D3.js', 'Redis', 'WebSocket', 'AWS'],
    image: projectAnalytics,
    screenshots: [projectEcommerce, projectFintech],
    demoLink: 'https://demo.example.com',
    codeLink: 'https://github.com/example/analytics',
    featured: true,
    year: '2024',
    role: 'Frontend Lead',
  },
  {
    id: 3,
    title: 'App Fintech',
    description: 'Aplicativo de gestão financeira pessoal com IA para análise de gastos e sugestões de economia.',
    longDescription: 'Aplicativo mobile de gestão financeira que utiliza machine learning para categorizar transações automaticamente, identificar padrões de gastos e fornecer insights personalizados para economia. Integrado com Open Banking para sincronização automática com contas bancárias.',
    tags: ['React Native', 'Python', 'TensorFlow', 'AWS', 'FastAPI'],
    image: projectFintech,
    screenshots: [projectAnalytics, projectCms],
    demoLink: 'https://demo.example.com',
    codeLink: 'https://github.com/example/fintech',
    featured: false,
    year: '2023',
    role: 'Mobile Developer',
  },
  {
    id: 4,
    title: 'CMS Headless',
    description: 'Sistema de gerenciamento de conteúdo modular e extensível para grandes corporações.',
    longDescription: 'CMS headless enterprise-grade com suporte a multi-tenancy, workflows de aprovação, versionamento de conteúdo e API GraphQL. Projetado para alta disponibilidade e escalabilidade, com cache distribuído e CDN integrado para entrega de conteúdo global.',
    tags: ['GraphQL', 'Prisma', 'Docker', 'Kubernetes', 'TypeScript'],
    image: projectCms,
    screenshots: [projectEcommerce, projectAnalytics],
    demoLink: 'https://demo.example.com',
    codeLink: 'https://github.com/example/cms',
    featured: false,
    year: '2023',
    role: 'Backend Developer',
  },
];

const revealTypes = ['fade-up', 'scale', 'fade-left', 'fade-right'] as const;

const ProjectCard = ({ 
  project, 
  index, 
  onOpenModal 
}: { 
  project: typeof projects[0]; 
  index: number;
  onOpenModal: (project: typeof projects[0]) => void;
}) => {
  return (
    <ScrollReveal type={revealTypes[index % 4]} delay={index * 0.1}>
      <div className="group relative">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Image Container */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />

            {/* Featured Badge */}
            {project.featured && (
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                Destaque
              </div>
            )}

            {/* Year Badge */}
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-background/50 backdrop-blur-sm text-xs font-mono text-foreground">
              {project.year}
            </div>
            
            {/* Hover Overlay */}
            <motion.div 
              className="absolute inset-0 bg-background/90 backdrop-blur-sm flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <motion.button
                onClick={() => onOpenModal(project)}
                className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Ver Detalhes
              </motion.button>
              <motion.a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary border border-border hover:border-primary transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="w-5 h-5" />
              </motion.a>
              <motion.a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary border border-border hover:border-primary transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Github className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-6 lg:p-8 relative">
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className="text-xs text-muted-foreground mb-1 block">{project.role}</span>
                <h3 className="text-xl lg:text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
              </div>
              <motion.button
                onClick={() => onOpenModal(project)}
                className="p-2.5 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: -45 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </motion.button>
            </div>

            <p className="text-muted-foreground mb-5 leading-relaxed line-clamp-2">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg text-xs text-mono bg-secondary/80 text-muted-foreground border border-border/30 hover:border-primary/50 hover:text-primary transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 4 && (
                <span className="px-3 py-1.5 rounded-lg text-xs text-mono bg-secondary/80 text-muted-foreground">
                  +{project.tags.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <>
      <section id="projetos" ref={sectionRef} className="py-20 md:py-28 relative bg-card/30">
        <div className="absolute inset-0 noise-overlay pointer-events-none" />
        
        <div className="container-custom relative">
          {/* Section Header */}
          <ScrollReveal type="blur">
            <div className="flex items-center gap-4 mb-12">
              <span className="text-mono text-primary text-sm">02</span>
              <h2 className="heading-md">Projetos</h2>
              <span className="flex-1 h-[1px] bg-border" />
            </div>
          </ScrollReveal>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index} 
                onOpenModal={handleOpenModal}
              />
            ))}
          </div>

          {/* View All Link */}
          <ScrollReveal type="fade-up" delay={0.4}>
            <div className="text-center mt-12">
              <a
                href="https://github.com/eduardoramos"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:gap-4 transition-all duration-300 font-medium"
              >
                Ver todos os projetos no GitHub
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default Projects;
