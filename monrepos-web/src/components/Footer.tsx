import { Facebook, Instagram, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  language: 'en' | 'es';
}

export function Footer({ language }: FooterProps) {
  const content = {
    en: {
      tagline: 'Desde 1962, abrigando al Mundo',
      description: 'Premium Peruvian alpaca and cotton apparel for international markets.',
      quickLinks: 'Quick Links',
      links: ['About Us', 'Collections', 'Process', 'Sustainability', 'Contact'],
      connect: 'Connect With Us',
      rights: 'All rights reserved.',
      madeIn: 'Proudly made in Peru'
    },
    es: {
      tagline: 'Desde 1962, abrigando al Mundo',
      description: 'Prendas peruanas premium de alpaca y algodón para mercados internacionales.',
      quickLinks: 'Enlaces Rápidos',
      links: ['Nosotros', 'Colecciones', 'Proceso', 'Sostenibilidad', 'Contacto'],
      connect: 'Conéctate Con Nosotros',
      rights: 'Todos los derechos reservados.',
      madeIn: 'Orgullosamente hecho en Perú'
    }
  };

  const scrollToSection = (index: number) => {
    const sectionIds = ['about', 'collections', 'process', 'sustainability', 'contact'];
    const element = document.getElementById(sectionIds[index]);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brown text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Left: Brand */}
          <div>
            <div className="mb-4">
              <div className="tracking-wide mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                Mon Repos
              </div>
              <div className="text-gold italic text-sm">{content[language].tagline}</div>
            </div>
            <p className="text-cream/80 mb-6">
              {content[language].description}
            </p>
            <div className="flex items-center gap-2 text-beige text-sm">
              <div className="w-2 h-2 bg-gold rounded-full"></div>
              <span>{content[language].madeIn}</span>
            </div>
          </div>

          {/* Middle: Quick Links */}
          <div>
            <h5 className="text-gold mb-4">{content[language].quickLinks}</h5>
            <ul className="space-y-3">
              {content[language].links.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(index)}
                    className="text-cream/80 hover:text-gold transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Social */}
          <div>
            <h5 className="text-gold mb-4">{content[language].connect}</h5>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="w-10 h-10 bg-cream/10 hover:bg-gold/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cream/10 hover:bg-gold/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cream/10 hover:bg-gold/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:export@monrepos.pe"
                className="w-10 h-10 bg-cream/10 hover:bg-gold/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom: Copyright */}
        <div className="border-t border-cream/20 pt-8 text-center text-cream/60 text-sm">
          <p>© {new Date().getFullYear()} Artesanías Mon Repos. {content[language].rights}</p>
        </div>
      </div>
    </footer>
  );
}
