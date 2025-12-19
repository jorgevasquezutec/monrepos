import { Clock, Award, Globe2, TrendingUp } from 'lucide-react';

interface AboutSectionProps {
  language: 'en' | 'es';
}

export function AboutSection({ language }: AboutSectionProps) {
  const content = {
    en: {
      title: 'About Us',
      subtitle: 'More than 60 years of textile excellence',
      description: 'Since 1962, Artesanías Mon Repos has been crafting premium alpaca and cotton garments for the world. Founded in Peru, we combine traditional artisan techniques with modern quality standards to deliver exceptional products to international markets.',
      description2: 'Our commitment to excellence and sustainable practices has made us a trusted partner for retailers and distributors worldwide.',
      stats: [
        { icon: Clock, label: '60+ Years', sublabel: 'of Experience' },
        { icon: Globe2, label: '30+ Countries', sublabel: 'Export Reach' },
        { icon: Award, label: 'Premium Quality', sublabel: 'Certified' },
        { icon: TrendingUp, label: 'Growing Exports', sublabel: 'Year by Year' }
      ]
    },
    es: {
      title: 'Nosotros',
      subtitle: 'Más de 60 años de excelencia textil',
      description: 'Desde 1962, Artesanías Mon Repos ha confeccionado prendas premium de alpaca y algodón para el mundo. Fundados en Perú, combinamos técnicas artesanales tradicionales con estándares modernos de calidad para entregar productos excepcionales a mercados internacionales.',
      description2: 'Nuestro compromiso con la excelencia y prácticas sostenibles nos ha convertido en un socio confiable para minoristas y distribuidores en todo el mundo.',
      stats: [
        { icon: Clock, label: '+60 Años', sublabel: 'de Experiencia' },
        { icon: Globe2, label: '+30 Países', sublabel: 'Alcance de Exportación' },
        { icon: Award, label: 'Calidad Premium', sublabel: 'Certificada' },
        { icon: TrendingUp, label: 'Exportaciones Crecientes', sublabel: 'Año tras Año' }
      ]
    }
  };

  return (
    <section id="about" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-burgundy mb-4">{content[language].title}</h2>
          <p className="text-gold text-xl">{content[language].subtitle}</p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Left: Image */}
          <div className="relative h-[500px] rounded-sm overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1676154360283-c1c34f5a4fcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHBhY2ElMjBhbmltYWwlMjBwZXJ1fGVufDF8fHx8MTc2NTg1NTU0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Alpaca in Peru"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Text */}
          <div className="flex flex-col justify-center">
            <p className="text-dark/80 mb-6">
              {content[language].description}
            </p>
            <p className="text-dark/80">
              {content[language].description2}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {content[language].stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-burgundy/10 rounded-full mb-4">
                <stat.icon className="w-8 h-8 text-burgundy" />
              </div>
              <div>
                <div className="text-burgundy" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                  {stat.label}
                </div>
                <div className="text-dark/60 text-sm">{stat.sublabel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
