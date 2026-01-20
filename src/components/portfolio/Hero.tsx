import { motion } from 'framer-motion';
import { useRef } from 'react';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'var(--gradient-glow)' }}
      />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 2, delay: 0.8 }}
        className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'var(--gradient-glow)' }}
      />

      <div className="container-custom relative z-10 pt-32">
        <div className="max-w-5xl">
          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: 'easeOut' }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-12 h-[2px] bg-primary" />
            <span className="text-mono text-primary text-sm tracking-wider">
              Desenvolvedor Full Stack
            </span>
          </motion.div>

          {/* Main Title */}
          <h1 className="heading-xl mb-8">
            <div className="overflow-hidden">
              <motion.span 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
                className="block"
              >
                Criando
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.55, ease: 'easeOut' }}
                className="block text-gradient"
              >
                experiências
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.7, ease: 'easeOut' }}
                className="block"
              >
                digitais
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.85, ease: 'easeOut' }}
                className="block text-muted-foreground"
              >
                memoráveis.
              </motion.span>
            </div>
          </h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 1.1, ease: 'easeOut' }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed"
          >
            Desenvolvedor apaixonado por transformar ideias complexas em soluções 
            elegantes e performáticas. Especializado em React, Node.js e arquiteturas modernas.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 1.4, ease: 'easeOut' }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="#projetos"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:glow-effect transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Ver Projetos
              <svg
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
            <motion.a
              href="#contato"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-border text-foreground font-semibold hover:bg-secondary transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Entrar em Contato
            </motion.a>
          </motion.div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.8, ease: 'easeOut' }}
        className="absolute bottom-8 left-8 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground text-mono tracking-wider">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>

      {/* Floating Code Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1.5, delay: 2 }}
        className="absolute right-12 top-1/3 text-mono text-xs text-muted-foreground hidden lg:block"
      >
        <pre className="leading-relaxed">
{`const developer = {
  name: "Eduardo Ramos",
  skills: ["React", "Node", 
  "TypeScript", "GraphQL", "Docker"],
  passion: "∞"
};`}
        </pre>
      </motion.div>
    </section>
  );
};

export default Hero;
