import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useAnalytics } from '../hooks/useAnalytics';

interface ContactSectionProps {
  language: 'en' | 'es';
}

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface FormStatus {
  type: 'success' | 'error' | '';
  message: string;
}

export function ContactSection({ language }: ContactSectionProps) {
  const { trackEvent } = useAnalytics();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [status, setStatus] = useState<FormStatus>({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const content = {
    en: {
      title: 'Contact Us',
      subtitle: "Let's start a partnership",
      intro: 'Ready to bring premium Peruvian textiles to your market? Contact us for product catalogs, pricing, and bulk order information.',
      formTitle: 'Send us a message',
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'Your Email',
      companyPlaceholder: 'Company Name',
      messagePlaceholder: 'Tell us about your requirements...',
      sendButton: 'Send Message',
      sending: 'Sending...',
      contactInfo: 'Contact Information',
      email: 'sales@monrepos-peru.com',
      phone: '+51 900 085 075',
      addressLabel: 'Location',
      address: 'Av. Los Tucanes Mz T2 Lt 1,2\nCPM Santa Maria de Huachipa\nLurigancho, Peru',
      whatsappNote: 'For immediate inquiries, use our WhatsApp button',
      successMessage: 'Message sent successfully! We will contact you soon.',
      errorMessage: 'There was an error sending the message. Please try again.'
    },
    es: {
      title: 'Contáctenos',
      subtitle: 'Comencemos una alianza',
      intro: '¿Listo para llevar textiles peruanos premium a su mercado? Contáctenos para catálogos de productos, precios e información de pedidos grandes.',
      formTitle: 'Envíenos un mensaje',
      namePlaceholder: 'Su Nombre',
      emailPlaceholder: 'Su Email',
      companyPlaceholder: 'Nombre de la Empresa',
      messagePlaceholder: 'Cuéntenos sobre sus requerimientos...',
      sendButton: 'Enviar Mensaje',
      sending: 'Enviando...',
      contactInfo: 'Información de Contacto',
      email: 'sales@monrepos-peru.com',
      phone: '+51 900 085 075',
      addressLabel: 'Ubicación',
      address: 'Av. Los Tucanes Mz T2 Lt 1,2\nCPM Santa Maria de Huachipa\nLurigancho, Perú',
      whatsappNote: 'Para consultas inmediatas, use nuestro botón de WhatsApp',
      successMessage: '¡Mensaje enviado con éxito! Te contactaremos pronto.',
      errorMessage: 'Hubo un error al enviar el mensaje. Por favor intenta de nuevo.'
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'ca20d849-ba66-4282-93db-3ee2b01affe4',
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message,
          subject: `Nuevo mensaje de ${formData.name} - Alpaca Mon Repos Export`,
          from_name: 'Contacto Web - Alpaca Mon Repos',
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: content[language].successMessage
        });
        setFormData({ name: '', email: '', company: '', message: '' });

        // Track successful form submission
        trackEvent('form_submit', {
          form_name: 'contact_form',
          form_location: 'contact_section'
        });
      } else {
        throw new Error('Error al enviar el mensaje');
      }
    } catch {
      setStatus({
        type: 'error',
        message: content[language].errorMessage
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-burgundy mb-4">{content[language].title}</h2>
          <p className="text-gold text-xl mb-4">{content[language].subtitle}</p>
          <p className="text-dark/80 max-w-2xl mx-auto">
            {content[language].intro}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: Contact Form */}
          <div className="bg-white p-8 rounded-sm shadow-md">
            <h4 className="text-brown mb-6">{content[language].formTitle}</h4>

            {status.message && (
              <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${status.type === 'success'
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                {status.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                )}
                <p className="text-sm">{status.message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={content[language].namePlaceholder}
                  className="w-full px-4 py-3 border border-beige rounded-sm focus:outline-none focus:border-burgundy transition-colors"
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={content[language].emailPlaceholder}
                  className="w-full px-4 py-3 border border-beige rounded-sm focus:outline-none focus:border-burgundy transition-colors"
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder={content[language].companyPlaceholder}
                  className="w-full px-4 py-3 border border-beige rounded-sm focus:outline-none focus:border-burgundy transition-colors"
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder={content[language].messagePlaceholder}
                  className="w-full px-4 py-3 border border-beige rounded-sm focus:outline-none focus:border-burgundy transition-colors resize-none"
                  required
                  disabled={isSubmitting}
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-burgundy hover:bg-brown text-white py-3 px-6 rounded-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? content[language].sending : content[language].sendButton}
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Right: Contact Info */}
          <div>
            <h4 className="text-brown mb-6">{content[language].contactInfo}</h4>
            <div className="space-y-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <div className="text-dark/60 mb-1">Email</div>
                  <a href={`mailto:${content[language].email}`} className="text-burgundy hover:text-brown transition-colors">
                    {content[language].email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <div className="text-dark/60 mb-1">Phone</div>
                  <a href={`tel:${content[language].phone}`} className="text-burgundy hover:text-brown transition-colors">
                    {content[language].phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <div className="text-dark/60 mb-1">{content[language].addressLabel}</div>
                  <div className="text-dark/80 whitespace-pre-line">{content[language].address}</div>
                </div>
              </div>
            </div>

            {/* Compact Map */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-beige/30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d451.2603549187727!2d-76.94732477263886!3d-12.013323566620702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c440cb686045%3A0xa5ce8edf5ff6aecb!2sArtesanias%20Mon%20Repos!5e0!3m2!1ses!2spe!4v1764268740903!5m2!1ses!2spe"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Artesanias Mon Repos - Ubicación"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
