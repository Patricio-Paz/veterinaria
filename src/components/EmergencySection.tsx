import React, { useState } from 'react';
import { PhoneCall, AlertTriangle, MapPin, ChevronDown, ChevronUp, ShieldAlert } from 'lucide-react';

export const EmergencySection: React.FC = () => {
  const [triageOpen, setTriageOpen] = useState(false);

  const emergencySignals = [
    { title: 'Dificultad Respiratoria', desc: 'Respiración agitada, boca abierta en gatos o encías azuladas/pálidas.' },
    { title: 'Traumatismos o Caídas', desc: 'Golpes de vehículos, caídas de altura o heridas sangrantes profundas.' },
    { title: 'Ingesta de Tóxicos', desc: 'Consumo accidental de chocolates, medicamentos, venenos o plantas nocivas.' },
    { title: 'Convulsiones o Colapso', desc: 'Pérdida del conocimiento, temblores incontrolables o desorientación súbita.' },
    { title: 'Dilatación Abdominal', desc: 'Abdomen hinchado o duro con intentos fallidos de vomitar (urgencia canina grave).' },
  ];

  return (
    <section id="urgencias" className="py-20 px-4 md:px-12 bg-gradient-to-br from-[#1b4332] to-[#012d1d] text-white relative">
      <div className="max-w-[1280px] mx-auto">
        <div className="bg-white/10 backdrop-blur-md rounded-[2rem] border border-white/20 p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* Main Info */}
            <div className="max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-[#ba1a1a] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 animate-pulse">
                <AlertTriangle size={16} />
                <span>Servicio de Urgencias Médicas 24h</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                ¿Tu mascota requiere atención inmediata?
              </h2>

              <p className="text-base sm:text-lg text-[#c1ecd4] leading-relaxed mb-6">
                Nuestro pabellón y equipo de cuidados intensivos están operativos las 24 horas del día, los 365 días del año. Sin necesidad de cita previa para emergencias vitales.
              </p>

              {/* Triage Accordion Toggle */}
              <button
                onClick={() => setTriageOpen(!triageOpen)}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ffb780] hover:underline focus:outline-none"
              >
                <ShieldAlert size={16} />
                <span>{triageOpen ? 'Ocultar Guía de Triaje de Emergencia' : 'Ver Guía de Triaje Rápido (¿Cuándo es Urgencia?)'}</span>
                {triageOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>

            {/* Emergency Hotline Buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 w-full lg:w-auto min-w-[260px]">
              <a
                href="tel:+56912345678"
                className="bg-[#ba1a1a] hover:bg-[#93000a] text-white font-bold text-base py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 text-center"
              >
                <PhoneCall size={22} className="animate-bounce" />
                <span>Llamar a Urgencias (24h)</span>
              </a>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#012d1d] hover:bg-[#cde6cc] font-semibold text-base py-4 px-8 rounded-full shadow-md transition-all duration-300 flex items-center justify-center gap-2 text-center"
              >
                <MapPin size={20} />
                <span>Cómo Llegar Rápidamente</span>
              </a>
            </div>
          </div>

          {/* Triage Expansion Content */}
          {triageOpen && (
            <div className="mt-8 pt-8 border-t border-white/20 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 animate-in fade-in duration-300">
              {emergencySignals.map((signal, idx) => (
                <div key={idx} className="bg-white/10 p-4 rounded-xl border border-white/10">
                  <span className="text-[10px] font-extrabold uppercase text-[#ffb780] block mb-1">
                    Señal #{idx + 1}
                  </span>
                  <h4 className="font-bold text-sm text-white mb-1">{signal.title}</h4>
                  <p className="text-xs text-[#c1ecd4] leading-normal">{signal.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
