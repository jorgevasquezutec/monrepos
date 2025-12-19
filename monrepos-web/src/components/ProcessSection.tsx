import { CheckCircle2 } from 'lucide-react';

interface ProcessSectionProps {
  language: 'en' | 'es';
}

export function ProcessSection({ language }: ProcessSectionProps) {
  const content = {
    en: {
      title: 'Our Crafting Process',
      subtitle: 'Tradition meets modern quality standards',
      steps: [
        {
          number: '01',
          title: 'Material Selection',
          description: 'We carefully source the finest alpaca wool and Pima cotton directly from trusted Peruvian suppliers, ensuring premium quality from the start.'
        },
        {
          number: '02',
          title: 'Artisan Crafting',
          description: 'Our skilled artisans combine traditional techniques passed down through generations with modern equipment to create exceptional garments.'
        },
        {
          number: '03',
          title: 'Quality Control',
          description: 'Every piece undergoes rigorous quality inspection to meet international standards and exceed customer expectations.'
        },
        {
          number: '04',
          title: 'Export Ready',
          description: 'Professionally packaged and prepared for international shipping with full documentation for seamless customs clearance.'
        }
      ],
      advantages: 'Competitive Advantages',
      advantagesList: [
        'Direct access to premium Peruvian materials',
        'Flexible production capacity for bulk orders',
        'Custom designs and private label services',
        'Competitive pricing with quality guarantee',
        'Fast turnaround and reliable delivery',
        'Complete export documentation support'
      ]
    },
    es: {
      title: 'Nuestro Proceso de Confección',
      subtitle: 'La tradición se encuentra con los estándares modernos de calidad',
      steps: [
        {
          number: '01',
          title: 'Selección de Materiales',
          description: 'Obtenemos cuidadosamente la mejor lana de alpaca y algodón Pima directamente de proveedores peruanos confiables, asegurando calidad premium desde el inicio.'
        },
        {
          number: '02',
          title: 'Confección Artesanal',
          description: 'Nuestros artesanos expertos combinan técnicas tradicionales transmitidas por generaciones con equipamiento moderno para crear prendas excepcionales.'
        },
        {
          number: '03',
          title: 'Control de Calidad',
          description: 'Cada pieza pasa por una rigurosa inspección de calidad para cumplir con estándares internacionales y superar las expectativas del cliente.'
        },
        {
          number: '04',
          title: 'Listo para Exportar',
          description: 'Empacado profesionalmente y preparado para envío internacional con documentación completa para despacho aduanero sin contratiempos.'
        }
      ],
      advantages: 'Ventajas Competitivas',
      advantagesList: [
        'Acceso directo a materiales peruanos premium',
        'Capacidad de producción flexible para pedidos grandes',
        'Diseños personalizados y servicios de marca privada',
        'Precios competitivos con garantía de calidad',
        'Entrega rápida y confiable',
        'Soporte completo en documentación de exportación'
      ]
    }
  };

  return (
    <section id="process" className="py-20 bg-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-burgundy mb-4">{content[language].title}</h2>
          <p className="text-dark/70 text-xl">{content[language].subtitle}</p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {content[language].steps.map((step, index) => (
            <div key={index} className="bg-white p-6 rounded-sm shadow-md hover:shadow-lg transition-shadow">
              <div className="text-gold mb-4" style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }}>
                {step.number}
              </div>
              <h4 className="text-burgundy mb-3">{step.title}</h4>
              <p className="text-dark/70">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Advantages & Image */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Advantages */}
          <div>
            <h3 className="text-brown mb-6">{content[language].advantages}</h3>
            <ul className="space-y-4">
              {content[language].advantagesList.map((advantage, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-dark/80">{advantage}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Image */}
          <div className="relative h-[500px] rounded-sm overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1758398332729-e8ff40c22e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGtuaXR0aW5nJTIwcHJvY2Vzc3xlbnwxfHx8fDE3NjU4NTU1NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Handmade crafting process"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
