import React from 'react';
import { Calendar, Award, Star, CheckCircle } from 'lucide-react';

interface VeterinariansProps {
  onOpenBooking: (serviceName?: string, doctorName?: string) => void;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
  badge: string;
  rating: number;
  reviewsCount: number;
}

export const doctors: Doctor[] = [
  {
    id: 'dr-camila',
    name: 'Dra. Camila Morales',
    role: 'Directora Médica',
    specialty: 'Cirugía de Alta Complejidad y Tejidos Blandos',
    experience: '12+ años de experiencia',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    badge: 'Máster Universidad de Madrid',
    rating: 4.9,
    reviewsCount: 340,
  },
  {
    id: 'dr-felipe',
    name: 'Dr. Felipe Silva',
    role: 'Jefe de Medicina Interna',
    specialty: 'Cardiología Veterinaria & Ecocardiografía',
    experience: '10+ años de experiencia',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    badge: 'Diplomado en Cardiología',
    rating: 5.0,
    reviewsCount: 290,
  },
  {
    id: 'dra-valentina',
    name: 'Dra. Valentina Ramos',
    role: 'Especialista en Dermatología',
    specialty: 'Tratamiento de Alergias Complejas & Inmunología',
    experience: '8+ años de experiencia',
    image: '/images/dra_valentina_ramos.png',
    badge: 'Miembro Sociedad Dermatología',
    rating: 4.9,
    reviewsCount: 215,
  },
  {
    id: 'dr-tomas',
    name: 'Dr. Tomás Reyes',
    role: 'Especialista Odontológico',
    specialty: 'Cirugía Maxilofacial y Profilaxis Avanzada',
    experience: '9+ años de experiencia',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    badge: 'Especialista Acreditado',
    rating: 4.8,
    reviewsCount: 180,
  },
];

export const Veterinarians: React.FC<VeterinariansProps> = ({ onOpenBooking }) => {
  return (
    <section id="especialidades" className="py-24 px-4 md:px-12 bg-[#f9faf6]">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#cde6cc]/50 px-3.5 py-1.5 rounded-full mb-3">
            <Award size={16} className="text-[#012d1d]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#012d1d]">
              Cuerpo Médico Certificado
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#012d1d] mb-4">
            Nuestros Especialistas
          </h2>
          <p className="text-base sm:text-lg text-[#414844] leading-relaxed">
            Un equipo multidisciplinario de médicos veterinarios con vocación de servicio, postgrados internacionales y pasión incondicional por los animales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-[1.5rem] overflow-hidden border border-[#cde6cc] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Doctor Portrait */}
                <div className="h-64 relative overflow-hidden bg-[#e7e9e5]">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#012d1d]/90 text-white text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                    {doc.badge}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="flex items-center gap-1 text-[#ffb780] mb-2 text-xs font-bold">
                    <Star size={14} fill="#ffb780" />
                    <span>{doc.rating}</span>
                    <span className="text-[#717973] font-normal">({doc.reviewsCount} opiniones)</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#012d1d] group-hover:text-[#1b4332] transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-bold text-[#4e644f] uppercase tracking-wider mb-2">
                    {doc.role}
                  </p>
                  <p className="text-xs text-[#414844] leading-relaxed mb-4">
                    {doc.specialty}
                  </p>

                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#717973] border-t border-[#e7e9e5] pt-3">
                    <CheckCircle size={13} className="text-[#1b4332]" />
                    <span>{doc.experience}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onOpenBooking(doc.specialty, doc.name)}
                  className="w-full bg-[#f3f4f0] hover:bg-[#1b4332] text-[#012d1d] hover:text-white font-semibold text-xs py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 group/btn"
                >
                  <Calendar size={14} className="group-hover/btn:rotate-12 transition-transform" />
                  <span>Agendar con {doc.name.split(' ')[1]}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
