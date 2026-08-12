import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';

interface ServicesBentoProps {
  onOpenBooking: (serviceName?: string) => void;
}

interface ServiceItem {
  id: string;
  title: string;
  category: 'preventiva' | 'cirugia' | 'diagnostico' | 'especial';
  species: ('dog' | 'cat' | 'exotic')[];
  description: string;
  iconName: string;
  image?: string;
  featured?: boolean;
}

export const ServicesBento: React.FC<ServicesBentoProps> = ({ onOpenBooking }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'dog' | 'cat' | 'exotic'>('all');

  const services: ServiceItem[] = [
    {
      id: 'consulta',
      title: 'Medicina Preventiva y Consulta General',
      category: 'preventiva',
      species: ['dog', 'cat', 'exotic'],
      description:
        'Evaluación médica integral, planes de nutrición clínica, chequeos geriátricos y diagnóstico oportuno adaptado a cada etapa del desarrollo.',
      iconName: 'stethoscope',
      image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80',
      featured: true,
    },
    {
      id: 'vacunacion',
      title: 'Vacunación y Desparasitación',
      category: 'preventiva',
      species: ['dog', 'cat', 'exotic'],
      description:
        'Esquemas completos e inmunización con biológicos de alta pureza para prevenir infecciones virales y bacterianas.',
      iconName: 'vaccines',
    },
    {
      id: 'cirugia',
      title: 'Cirugía General y Pabellón de Complejidad',
      category: 'cirugia',
      species: ['dog', 'cat', 'exotic'],
      description:
        'Pabellones quirúgicos de esterilidad absoluta, anestesia inhalatoria monitorizada e intervenciones especializadas.',
      iconName: 'medical_services',
    },
    {
      id: 'diagnostico',
      title: 'Exámenes y Diagnóstico por Imagen',
      category: 'diagnostico',
      species: ['dog', 'cat', 'exotic'],
      description:
        'Laboratorio clínico in-house con entrega rápida de resultados, ecografía doppler y radiografía digitalizada alta resolución.',
      iconName: 'vital_signs',
    },
    {
      id: 'odontologia',
      title: 'Odontología Veterinaria',
      category: 'especial',
      species: ['dog', 'cat'],
      description:
        'Profilaxis ultrasónica (destartraje), endodoncia preventiva y profilaxis bucal para evitar enfermedades cardíacas y renales.',
      iconName: 'dentistry',
    },
    {
      id: 'hospitalizacion',
      title: 'Hospitalización y Cuidados Intensivos',
      category: 'especial',
      species: ['dog', 'cat', 'exotic'],
      description:
        'Salas diferenciadas para especies con aislamiento acústico, fluidoterapia automatizada y monitoreo continuo 24 horas.',
      iconName: 'local_hospital',
    },
  ];

  const filteredServices = services.filter((service) => {
    if (activeFilter === 'all') return true;
    return service.species.includes(activeFilter);
  });

  return (
    <section id="servicios" className="py-24 px-4 md:px-12 bg-[#f3f4f0] relative">
      <div className="max-w-[1280px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#e7e9e5] px-3.5 py-1.5 rounded-full mb-3">
            <Sparkles size={16} className="text-[#1b4332]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#414844]">
              Excelencia Médica
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#012d1d] mb-4">
            Servicios Clínicos Integrales
          </h2>
          <p className="text-base sm:text-lg text-[#414844] leading-relaxed">
            Tecnología médica de punta y empatía profesional combinadas para ofrecer diagnósticos certeros y cuidados compasivos.
          </p>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 bg-white/80 p-1.5 rounded-full border border-[#cde6cc] shadow-sm">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                activeFilter === 'all'
                  ? 'bg-[#1b4332] text-white shadow-md'
                  : 'text-[#414844] hover:bg-[#e7e9e5]'
              }`}
            >
              Todos los Servicios
            </button>
            <button
              onClick={() => setActiveFilter('dog')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeFilter === 'dog'
                  ? 'bg-[#1b4332] text-white shadow-md'
                  : 'text-[#414844] hover:bg-[#e7e9e5]'
              }`}
            >
              <span>🐶 Perros</span>
            </button>
            <button
              onClick={() => setActiveFilter('cat')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeFilter === 'cat'
                  ? 'bg-[#1b4332] text-white shadow-md'
                  : 'text-[#414844] hover:bg-[#e7e9e5]'
              }`}
            >
              <span>🐱 Gatos</span>
            </button>
            <button
              onClick={() => setActiveFilter('exotic')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeFilter === 'exotic'
                  ? 'bg-[#1b4332] text-white shadow-md'
                  : 'text-[#414844] hover:bg-[#e7e9e5]'
              }`}
            >
              <span>🐰 Exóticos</span>
            </button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            if (service.featured && activeFilter === 'all') {
              return (
                <div
                  key={service.id}
                  className="card-elevation rounded-[1.5rem] overflow-hidden group hover:shadow-xl transition-all duration-300 md:col-span-2 lg:col-span-2 flex flex-col md:flex-row bg-white border border-[#cde6cc]"
                >
                  <div className="h-64 md:h-auto md:w-1/2 relative overflow-hidden">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      src={service.image}
                      alt={service.title}
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3.5 py-1 rounded-full text-xs font-bold text-[#012d1d] shadow-sm">
                      Servicio Destacado
                    </div>
                  </div>

                  <div className="p-8 md:w-1/2 flex flex-col justify-between">
                    <div>
                      <div className="w-14 h-14 bg-[#cde6cc] rounded-2xl flex items-center justify-center mb-6 text-[#012d1d] shadow-sm">
                        <span className="material-symbols-outlined text-3xl">
                          {service.iconName}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#012d1d] mb-3">
                        {service.title}
                      </h3>
                      <p className="text-[#414844] text-sm leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    <button
                      onClick={() => onOpenBooking(service.title)}
                      className="inline-flex items-center gap-2 text-[#012d1d] font-semibold text-sm hover:text-[#4e644f] transition-colors group/btn mt-auto"
                    >
                      <span>Agendar esta consulta</span>
                      <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={service.id}
                className="card-elevation rounded-[1.5rem] p-8 group hover:shadow-xl transition-all duration-300 bg-white border border-[#cde6cc] flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-[#c1ecd4] rounded-xl flex items-center justify-center mb-6 text-[#012d1d] shadow-sm group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-2xl">
                      {service.iconName}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#012d1d] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[#414844] text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking(service.title)}
                  className="inline-flex items-center gap-1.5 text-[#4e644f] font-semibold text-sm hover:text-[#012d1d] transition-colors mt-auto group/link"
                >
                  <span>Reservar cupo</span>
                  <ArrowUpRight size={16} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
