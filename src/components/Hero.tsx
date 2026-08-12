import React from 'react';
import { Calendar, ArrowRight, ShieldCheck, Star, HeartPulse } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-4 md:px-12 min-h-[90vh] flex items-center overflow-hidden bg-[#f9faf6]">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-[#cde6cc]/30 rounded-full blur-3xl -translate-y-1/4 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[450px] md:w-[600px] h-[450px] md:h-[600px] bg-[#a5d0b9]/20 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4"></div>
      </div>

      <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 bg-[#e7e9e5] px-4 py-2 rounded-full w-fit">
            <span className="material-symbols-outlined text-[#012d1d] text-base">verified</span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#414844]">
              Clínica Veterinaria Premium
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#012d1d] leading-tight">
            El cuidado que tu <span className="italic font-serif text-[#4e644f] font-normal">mascota</span> merece
          </h1>

          <p className="text-lg text-[#414844] leading-relaxed max-w-lg">
            Entendemos que son parte esencial de tu familia. Brindamos atención médica de excelencia clínica con la calidez, respeto y empatía que requieren para su bienestar integral.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <button
              onClick={onOpenBooking}
              className="bg-[#1b4332] text-white hover:bg-[#012d1d] transition-all duration-300 font-semibold text-base px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 group"
            >
              <span>Agendar Hora</span>
              <Calendar size={18} className="group-hover:rotate-12 transition-transform" />
            </button>

            <a
              href="#servicios"
              className="bg-[#e2e3df] text-[#012d1d] hover:bg-[#cde6cc] transition-all duration-300 font-semibold text-base px-8 py-4 rounded-full border border-[#cde6cc] flex items-center justify-center gap-2 group"
            >
              <span>Ver Servicios</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center gap-6 mt-6 pt-6 border-t border-[#c1c8c2]/30">
            <div className="flex -space-x-3">
              <img
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=150&q=80"
                alt="Golden Retriever feliz"
              />
              <img
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=150&q=80"
                alt="Gato en consulta"
              />
              <img
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=150&q=80"
                alt="Pug en revisión"
              />
              <div className="w-12 h-12 rounded-full bg-[#cde6cc] border-2 border-white flex items-center justify-center text-[#012d1d] font-bold text-xs shadow-sm">
                +2k
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex text-[#ffb780]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#ffb780" className="text-[#ffb780]" />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#414844] mt-0.5">
                Familias felices y acompañadas
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Showcase */}
        <div className="lg:col-span-7 relative">
          <div className="rounded-[2rem] overflow-hidden card-elevation relative aspect-[4/3] w-full group">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
              alt="Veterinaria examinando afectosamente a un perro"
            />
            {/* Dark overlay gradient for contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

            {/* Floating Emergency Badge */}
            <div className="absolute bottom-6 left-6 glass rounded-2xl p-4 flex items-center gap-4 shadow-xl border border-white/40 backdrop-blur-md animate-bounce-slow">
              <div className="w-12 h-12 bg-[#1b4332] rounded-full flex items-center justify-center text-white shadow-md">
                <HeartPulse size={24} className="text-[#c1ecd4]" />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-[#012d1d] leading-tight">Urgencias</p>
                <p className="text-xs font-semibold text-[#414844]">Atención Médica 24/7</p>
              </div>
            </div>

            {/* Top Right Certified Quality Pill */}
            <div className="absolute top-6 right-6 glass rounded-full px-4 py-2 flex items-center gap-2 text-xs font-bold text-[#012d1d] shadow-md border border-white/50">
              <ShieldCheck size={16} className="text-[#1b4332]" />
              <span>Acreditación Médica Nivel 1</span>
            </div>
          </div>

          {/* Decorative Pattern Background element */}
          <div className="absolute -bottom-6 -right-6 w-36 h-36 bg-[#cde6cc]/40 rounded-full blur-xl -z-10"></div>
        </div>
      </div>
    </section>
  );
};
