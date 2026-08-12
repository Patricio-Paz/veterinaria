import React from 'react';
import { Heart, Brain, ShieldCheck, Award } from 'lucide-react';

export const Manifesto: React.FC = () => {
  return (
    <section id="filosofia" className="py-28 px-4 md:px-12 bg-[#012d1d] text-white relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#a5d0b9] to-transparent bg-[length:30px_30px]"></div>

      <div className="max-w-[1280px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-16">
        {/* Left Column: Orbital Image */}
        <div className="lg:w-1/2 flex justify-center">
          <div className="relative w-full aspect-square max-w-md">
            {/* Inner Circle Image */}
            <div className="absolute inset-0 rounded-full overflow-hidden border-8 border-[#1b4332] shadow-2xl">
              <img
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80"
                alt="Momento de empatía entre veterinario y perro"
              />
            </div>
            {/* Spinning Decorative Rings */}
            <div className="absolute -inset-5 rounded-full border border-[#a5d0b9]/30 animate-spin-slow pointer-events-none"></div>
            <div className="absolute -inset-10 rounded-full border border-[#a5d0b9]/15 animate-reverse-spin pointer-events-none"></div>
          </div>
        </div>

        {/* Right Column: Manifesto Text */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-[#1b4332] px-4 py-1.5 rounded-full border border-[#86af99]/30 mb-6">
            <Award size={16} className="text-[#ffb780]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#c1ecd4]">
              Nuestra Filosofía de Atención
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
            "Ellos no pueden decirnos qué les pasa. Nosotros estamos para{' '}
            <span className="italic font-serif text-[#ffb780]">escucharlos</span>."
          </h2>

          <p className="text-base sm:text-lg text-[#d9dad7] mb-10 max-w-xl leading-relaxed">
            Detrás de cada comportamiento o síntoma hay una historia. Nuestro enfoque combina tecnología de vanguardia con observación compasiva y escucha atenta. No solo tratamos cuadros médicos; cuidamos vidas que llenan de amor tu hogar.
          </p>

          {/* Pillars List */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <div className="bg-[#1b4332] px-6 py-3 rounded-full border border-[#274e3d] flex items-center gap-2.5 shadow-md hover:bg-[#274e3d] transition-colors">
              <Heart size={18} className="text-[#ffb780]" />
              <span className="text-sm font-semibold text-white">Empatía Profunda</span>
            </div>

            <div className="bg-[#1b4332] px-6 py-3 rounded-full border border-[#274e3d] flex items-center gap-2.5 shadow-md hover:bg-[#274e3d] transition-colors">
              <Brain size={18} className="text-[#c1ecd4]" />
              <span className="text-sm font-semibold text-white">Precisión Diagnóstica</span>
            </div>

            <div className="bg-[#1b4332] px-6 py-3 rounded-full border border-[#274e3d] flex items-center gap-2.5 shadow-md hover:bg-[#274e3d] transition-colors">
              <ShieldCheck size={18} className="text-[#a5d0b9]" />
              <span className="text-sm font-semibold text-white">Transparencia Total</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
