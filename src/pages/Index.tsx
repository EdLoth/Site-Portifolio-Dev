import { useEffect } from 'react';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import Navbar from '@/components/portfolio/Navbar';
import Hero from '@/components/portfolio/Hero';
import About from '@/components/portfolio/About';
import Projects from '@/components/portfolio/Projects';
import Technologies from '@/components/portfolio/Technologies';
import Experience from '@/components/portfolio/Experience';
import Footer from '@/components/portfolio/Footer';
import BackToTop from '@/components/portfolio/BackToTop';

const Index = () => {
  useSmoothScroll();

  useEffect(() => {
    document.title = 'Eduardo Ramos | Desenvolvedor Full Stack';
  }, []);

  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Technologies />
      <Experience />
      <Footer />
      <BackToTop />
    </main>
  );
};

export default Index;
