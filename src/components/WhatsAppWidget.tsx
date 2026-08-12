import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const handleWhatsAppClick = () => {
    const text = 'Hola VetCare, quisiera realizar una consulta o solicitar una hora médica para mi mascota.';
    const url = `https://wa.me/56912345678?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-[90] flex items-center gap-3 bg-[#1b4332] text-white hover:bg-[#012d1d] px-5 py-3.5 rounded-full shadow-2xl border border-[#cde6cc]/40 transition-all duration-300 hover:scale-105 active:scale-95 group"
    >
      <div className="w-8 h-8 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-inner">
        <MessageCircle size={20} className="fill-current" />
      </div>
      <span className="font-bold text-xs tracking-wide pr-1">
        Contactar por WhatsApp
      </span>
    </button>
  );
};
