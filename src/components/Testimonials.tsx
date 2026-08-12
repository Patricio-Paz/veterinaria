import React from 'react';
import { Star, Quote, Heart } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  petName: string;
  petSpecies: string;
  comment: string;
  rating: number;
  date: string;
  avatar: string;
}

export const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    {
      id: 't1',
      name: 'Constanza Silva',
      petName: 'Bruno',
      petSpecies: 'Golden Retriever (4 años)',
      comment:
        'Excelente atención en la cirugía de articulación de Bruno. La Dra. Camila nos explicó cada detalle con paciencia infinita y el seguimiento posquirúrgico fue impecable.',
      rating: 5,
      date: 'Hace 2 semanas',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    {
      id: 't2',
      name: 'Matías Fernández',
      petName: 'Mimi',
      petSpecies: 'Gata Persa (7 años)',
      comment:
        'Llegamos de madrugada por una urgencia digestiva. El equipo nocturno actuó de inmediato y salvaron a Mimi. Estaré eternamente agradecido por su profesionalismo.',
      rating: 5,
      date: 'Hace 1 mes',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    {
      id: 't3',
      name: 'Sofía & Andrés',
      petName: 'Copito',
      petSpecies: 'Conejo Holandés (2 años)',
      comment:
        'Encontrar especialistas en animales exóticos que realmente sepan tratar a un conejo con tanta delicadeza fue un alivio. VetCare es por lejos la mejor clínica.',
      rating: 5,
      date: 'Hace 3 semanas',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    },
  ];

  return (
    <section className="py-24 px-4 md:px-12 bg-[#f3f4f0]">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#cde6cc] px-3.5 py-1.5 rounded-full mb-3">
            <Heart size={16} className="text-[#012d1d]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#012d1d]">
              Testimonios Reales
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#012d1d] mb-4">
            Historias de Confianza
          </h2>
          <p className="text-base sm:text-lg text-[#414844] leading-relaxed">
            La tranquilidad de las familias que confían la salud de sus seres más queridos en nuestras manos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-8 rounded-[1.5rem] border border-[#cde6cc] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative"
            >
              <Quote className="absolute top-6 right-6 text-[#cde6cc]/60" size={40} />

              <div>
                <div className="flex text-[#ffb780] mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#ffb780" className="text-[#ffb780]" />
                  ))}
                </div>

                <p className="text-sm text-[#414844] leading-relaxed italic mb-6">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-[#e7e9e5]">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-12 h-12 rounded-full object-cover border border-[#cde6cc]"
                />
                <div>
                  <h4 className="font-bold text-sm text-[#012d1d]">{rev.name}</h4>
                  <p className="text-xs text-[#4e644f] font-semibold">
                    Tutor(a) de <span className="text-[#012d1d] font-bold">{rev.petName}</span> ({rev.petSpecies})
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
