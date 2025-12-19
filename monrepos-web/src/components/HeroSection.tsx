import { ChevronRight, MessageCircle } from 'lucide-react';

interface HeroSectionProps {
  language: 'en' | 'es';
}

export function HeroSection({ language }: HeroSectionProps) {
  const content = {
    en: {
      title: 'Peruvian Alpaca & Cotton Apparel',
      claim: 'Desde 1962, abrigando al Mundo',
      cta1: 'View Collections',
      cta2: 'Contact for Export'
    },
    es: {
      title: 'Prendas Peruanas de Alpaca y Algodón',
      claim: 'Desde 1962, abrigando al Mundo',
      cta1: 'Ver Colecciones',
      cta2: 'Contactar para Exportar'
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1597954222003-0ce9cfa08494?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHBhY2ElMjB3b29sJTIwc3dlYXRlcnxlbnwxfHx8fDE3NjU4NTU1Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Alpaca wool apparel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/70 via-dark/50 to-dark/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="mb-6">
          <h1 className="text-white mb-4">
            Artesanías Mon Repos
          </h1>
          <p className="text-xl md:text-2xl text-cream/90 max-w-3xl mx-auto">
            {content[language].title}
          </p>
        </div>

        <div className="mb-12">
          <p className="text-gold italic" style={{ fontSize: '1.25rem' }}>
            {content[language].claim}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollToSection('collections')}
            className="group px-8 py-4 bg-burgundy hover:bg-brown text-white rounded-sm transition-all duration-300 flex items-center gap-2 min-w-[200px] justify-center"
          >
            {content[language].cta1}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-dark rounded-sm transition-all duration-300 min-w-[200px]"
          >
            {content[language].cta2}
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-cream/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-cream/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
