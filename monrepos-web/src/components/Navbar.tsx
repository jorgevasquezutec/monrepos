import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

interface NavbarProps {
  language: 'en' | 'es';
  onLanguageChange: (lang: 'en' | 'es') => void;
}

export function Navbar({ language, onLanguageChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = {
    en: ['About Us', 'Collections', 'Process', 'Sustainability', 'Contact'],
    es: ['Nosotros', 'Colecciones', 'Proceso', 'Sostenibilidad', 'Contacto']
  };

  const scrollToSection = (index: number) => {
    const sectionIds = ['about', 'collections', 'process', 'sustainability', 'contact'];
    const element = document.getElementById(sectionIds[index]);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="flex flex-col">
              <span className="text-burgundy tracking-wide" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                Mon Repos
              </span>
              <span className="text-xs text-brown/70 tracking-wider">SINCE 1962</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems[language].map((item, index) => (
              <button
                key={item}
                onClick={() => scrollToSection(index)}
                className="text-dark/70 hover:text-burgundy transition-colors"
              >
                {item}
              </button>
            ))}
            
            {/* Language Switcher */}
            <button
              onClick={() => onLanguageChange(language === 'en' ? 'es' : 'en')}
              className="flex items-center gap-2 text-gold hover:text-burgundy transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'en' ? 'ES' : 'EN'}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-burgundy"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-beige">
          <div className="px-4 py-4 space-y-3">
            {navItems[language].map((item, index) => (
              <button
                key={item}
                onClick={() => scrollToSection(index)}
                className="block w-full text-left py-2 text-dark/70 hover:text-burgundy transition-colors"
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => {
                onLanguageChange(language === 'en' ? 'es' : 'en');
                setIsMenuOpen(false);
              }}
              className="flex items-center gap-2 py-2 text-gold hover:text-burgundy transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'en' ? 'Español' : 'English'}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
