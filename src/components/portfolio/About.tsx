import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import aboutPhoto1 from '@/assets/about-photo-1.jpg';
import aboutPhoto2 from '@/assets/about-photo-2.jpg';
import aboutPhoto3 from '@/assets/about-photo-3.jpeg';
import aboutPhoto4 from '@/assets/about-photo-3.jpeg';

gsap.registerPlugin(ScrollTrigger);

const photos = [
  { src: aboutPhoto1, alt: 'Eduardo sorrindo', caption: 'Sempre de bom humor ☀️' },
  { src: aboutPhoto2, alt: 'Eduardo trabalhando', caption: 'Focado no que amo 💻' },
  { src: aboutPhoto3, alt: 'Eduardo na natureza', caption: 'Meu principal hobby🏃🏾‍➡️' },
  { src: aboutPhoto4, alt: 'Eduardo tocando violão', caption: 'Adicione algum outro hobby' },
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [currentPhoto, setCurrentPhoto] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-stat', {
        scrollTrigger: {
          trigger: '.about-stats',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <section id="sobre" ref={sectionRef} className="py-20 md:py-28 relative">
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="text-mono text-primary text-sm">01</span>
          <h2 className="heading-md">Quem sou eu</h2>
          <span className="flex-1 h-[1px] bg-border" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Photo Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhoto}
                  src={photos[currentPhoto].src}
                  alt={photos[currentPhoto].alt}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              {/* Photo Caption */}
              <motion.div 
                key={`caption-${currentPhoto}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-6"
              >
                <p className="text-lg font-medium">{photos[currentPhoto].caption}</p>
              </motion.div>

              {/* Navigation Arrows */}
              <button
                onClick={prevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border border-primary/30 rounded-full pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/10 rounded-full pointer-events-none" />
            </div>

            {/* Photo Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {photos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPhoto(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentPhoto 
                      ? 'w-8 bg-primary' 
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold mb-6">
              Oi, eu sou o <span className="text-gradient">Eduardo</span>! 👋
            </h3>
            
            <p className="text-lg text-muted-foreground mb-5 leading-relaxed">
              Tenho 24 anos, sou de Salvador e sou apaixonado por criar coisas que vivem na internet. 
              Mas calma, eu não sou <span className="text-foreground italic">só</span> código — tem muito mais por trás da tela!
            </p>
            
            <p className="text-lg text-muted-foreground mb-5 leading-relaxed">
              Quando não estou programando, você provavelmente vai me encontrar 
              <span className="text-primary">correndo pela orla de salvador</span>, jogando um vava ou lolzin,
               ou simplesmente visitando um lugar novo para experimentar uma comida diferente.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Acredito que as melhores soluções nascem quando a gente equilibra 
              <span className="text-foreground font-medium"> criatividade</span> com 
              <span className="text-foreground font-medium"> lógica</span>. Por isso, levo pra vida 
              profissional tudo que aprendo nos meus hobbies — paciência, atenção aos detalhes e a 
              vontade de sempre melhorar.
            </p>

            {/* Stats */}
            <div className="about-stats grid grid-cols-3 gap-4">
              {[
                { number: '50+', label: 'Projetos' },
                { number: '5+', label: 'Anos Exp.' },
                { number: '20+', label: 'Clientes' },
              ].map((stat) => (
                <div key={stat.label} className="about-stat text-center p-4 rounded-xl bg-card/50 border border-border/50">
                  <div className="text-3xl font-bold text-gradient mb-1">{stat.number}</div>
                  <div className="text-xs text-muted-foreground text-mono">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
