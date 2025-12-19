import { Leaf, Heart, Users, MapPin } from 'lucide-react';

interface SustainabilitySectionProps {
  language: 'en' | 'es';
}

export function SustainabilitySection({ language }: SustainabilitySectionProps) {
  const content = {
    en: {
      title: 'Sustainability & Origin',
      subtitle: 'Committed to ethical practices and Peruvian heritage',
      intro: 'At Artesanías Mon Repos, we believe in responsible production that honors our land, our people, and our traditions. Our commitment goes beyond creating beautiful garments—we\'re dedicated to sustainable practices that benefit communities and preserve Peru\'s textile heritage for future generations.',
      values: [
        {
          icon: Leaf,
          title: 'Eco-Friendly Materials',
          description: 'Alpaca and cotton are natural, biodegradable fibers with minimal environmental impact. We prioritize sustainable sourcing and production methods.'
        },
        {
          icon: Heart,
          title: 'Ethical Production',
          description: 'Fair wages, safe working conditions, and respect for artisan traditions. We support local communities and ensure ethical labor practices.'
        },
        {
          icon: Users,
          title: 'Community Support',
          description: 'We work directly with Peruvian cooperatives and families, preserving ancestral techniques while providing stable employment.'
        },
        {
          icon: MapPin,
          title: 'Peruvian Pride',
          description: 'Every garment carries the essence of Peru—from the Andean highlands where alpacas roam to the coastal valleys of premium cotton.'
        }
      ]
    },
    es: {
      title: 'Sostenibilidad y Origen',
      subtitle: 'Comprometidos con prácticas éticas y el patrimonio peruano',
      intro: 'En Artesanías Mon Repos, creemos en una producción responsable que honra nuestra tierra, nuestra gente y nuestras tradiciones. Nuestro compromiso va más allá de crear hermosas prendas: estamos dedicados a prácticas sostenibles que benefician a las comunidades y preservan el patrimonio textil del Perú para futuras generaciones.',
      values: [
        {
          icon: Leaf,
          title: 'Materiales Eco-Amigables',
          description: 'La alpaca y el algodón son fibras naturales y biodegradables con mínimo impacto ambiental. Priorizamos métodos sostenibles de abastecimiento y producción.'
        },
        {
          icon: Heart,
          title: 'Producción Ética',
          description: 'Salarios justos, condiciones de trabajo seguras y respeto por las tradiciones artesanales. Apoyamos a las comunidades locales y aseguramos prácticas laborales éticas.'
        },
        {
          icon: Users,
          title: 'Apoyo Comunitario',
          description: 'Trabajamos directamente con cooperativas y familias peruanas, preservando técnicas ancestrales mientras brindamos empleo estable.'
        },
        {
          icon: MapPin,
          title: 'Orgullo Peruano',
          description: 'Cada prenda lleva la esencia del Perú: desde las tierras altas andinas donde viven las alpacas hasta los valles costeros de algodón premium.'
        }
      ]
    }
  };

  return (
    <section id="sustainability" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-burgundy mb-4">{content[language].title}</h2>
          <p className="text-gold text-xl mb-8">{content[language].subtitle}</p>
          <p className="text-dark/80 max-w-4xl mx-auto leading-relaxed">
            {content[language].intro}
          </p>
        </div>

        {/* Image Banner */}
        <div className="relative h-[400px] rounded-sm overflow-hidden shadow-lg mb-16">
          <img
            src="https://images.unsplash.com/photo-1589682449071-d13c27d1c298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJ1dmlhbiUyMHRleHRpbGUlMjBjcmFmdHN8ZW58MXx8fHwxNzY1ODU1NTM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Peruvian textile crafts"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent"></div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content[language].values.map((value, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-burgundy/10 rounded-full mb-6">
                <value.icon className="w-10 h-10 text-burgundy" />
              </div>
              <h4 className="text-brown mb-3">{value.title}</h4>
              <p className="text-dark/70">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
