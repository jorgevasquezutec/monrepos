import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

interface WhatsAppButtonProps {
  language: 'en' | 'es';
}

export function WhatsAppButton({ language }: WhatsAppButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const content = {
    en: 'Chat on WhatsApp',
    es: 'Chatear en WhatsApp'
  };

  // WhatsApp Business number
  const whatsappNumber = '51900085075'; // Peru country code + number
  const message = 'Hola';

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white px-5 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105">
        <MessageCircle className="w-6 h-6 flex-shrink-0" />
        <span
          className={`overflow-hidden transition-all duration-300 whitespace-nowrap ${isHovered ? 'max-w-xs opacity-100' : 'max-w-0 opacity-0'
            }`}
          style={{ fontWeight: 600 }}
        >
          {content[language]}
        </span>
      </div>

      {/* Pulse animation */}
      <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></div>
    </a>
  );
}
