import { ArrowRight } from 'lucide-react';

interface CollectionsSectionProps {
  language: 'en' | 'es';
}

export function CollectionsSection({ language }: CollectionsSectionProps) {
  const content = {
    en: {
      title: 'Our Collections',
      subtitle: 'Premium textiles for discerning international buyers',
      alpacaTitle: 'Alpaca Collection',
      alpacaDesc: 'Luxurious alpaca wool garments known for their exceptional warmth, softness, and durability. Perfect for premium markets seeking authentic Peruvian quality.',
      alpacaProducts: ['Sweaters & Cardigans', 'Scarves & Shawls', 'Coats & Jackets', 'Blankets & Throws'],
      cottonTitle: 'Cotton Collection',
      cottonDesc: 'High-quality Pima cotton apparel combining comfort and elegance. Ideal for year-round wear with superior breathability and lasting softness.',
      cottonProducts: ['T-shirts & Polos', 'Shirts & Blouses', 'Dresses & Skirts', 'Casual Wear'],
      viewButton: 'View Products'
    },
    es: {
      title: 'Nuestras Colecciones',
      subtitle: 'Textiles premium para compradores internacionales exigentes',
      alpacaTitle: 'Colección Alpaca',
      alpacaDesc: 'Prendas lujosas de lana de alpaca reconocidas por su excepcional calidez, suavidad y durabilidad. Perfectas para mercados premium que buscan auténtica calidad peruana.',
      alpacaProducts: ['Chompas y Cárdigans', 'Bufandas y Chales', 'Abrigos y Chaquetas', 'Mantas y Cobijas'],
      cottonTitle: 'Colección Algodón',
      cottonDesc: 'Prendas de algodón Pima de alta calidad que combinan comodidad y elegancia. Ideales para usar todo el año con transpirabilidad superior y suavidad duradera.',
      cottonProducts: ['Polos y Camisetas', 'Camisas y Blusas', 'Vestidos y Faldas', 'Ropa Casual'],
      viewButton: 'Ver Productos'
    }
  };

  return (
    <section id="collections" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-burgundy mb-4">{content[language].title}</h2>
          <p className="text-dark/70 text-xl max-w-3xl mx-auto">{content[language].subtitle}</p>
        </div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Alpaca Collection */}
          <div className="group relative overflow-hidden rounded-sm shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1597954222003-0ce9cfa08494?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHBhY2ElMjB3b29sJTIwc3dlYXRlcnxlbnwxfHx8fDE3NjU4NTU1Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Alpaca Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-white mb-3">{content[language].alpacaTitle}</h3>
              <p className="text-cream/90 mb-4">{content[language].alpacaDesc}</p>
              <ul className="space-y-2 mb-6">
                {content[language].alpacaProducts.map((product, index) => (
                  <li key={index} className="flex items-center gap-2 text-beige">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
                    <span>{product}</span>
                  </li>
                ))}
              </ul>
              <button className="group/btn flex items-center gap-2 text-gold hover:text-white transition-colors">
                {content[language].viewButton}
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Cotton Collection */}
          <div className="group relative overflow-hidden rounded-sm shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1615486364462-ef6363adbc18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBjbG90aGluZyUyMGZhYnJpY3xlbnwxfHx8fDE3NjU4NTU1Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Cotton Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-white mb-3">{content[language].cottonTitle}</h3>
              <p className="text-cream/90 mb-4">{content[language].cottonDesc}</p>
              <ul className="space-y-2 mb-6">
                {content[language].cottonProducts.map((product, index) => (
                  <li key={index} className="flex items-center gap-2 text-beige">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
                    <span>{product}</span>
                  </li>
                ))}
              </ul>
              <button className="group/btn flex items-center gap-2 text-gold hover:text-white transition-colors">
                {content[language].viewButton}
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
