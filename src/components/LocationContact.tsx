import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Send, Check } from 'lucide-react';

export const LocationContact: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <section id="ubicacion" className="py-24 px-4 md:px-12 bg-[#f9faf6]">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Clinic Contact Info & Map Card */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#cde6cc] px-3.5 py-1.5 rounded-full mb-3">
                <MapPin size={16} className="text-[#012d1d]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#012d1d]">
                  Ubicación & Atención
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#012d1d] mb-4">
                Visita Nuestra Clínica
              </h2>
              <p className="text-base text-[#414844] leading-relaxed">
                Instalaciones de primer nivel diseñadas para minimizar el estrés de las mascotas y brindar comodidad a sus tutores.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-[#cde6cc] shadow-sm">
                <div className="w-10 h-10 bg-[#cde6cc] text-[#012d1d] rounded-xl flex items-center justify-center mb-3">
                  <MapPin size={20} />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#012d1d] mb-1">Dirección</h4>
                <p className="text-xs text-[#414844] leading-relaxed">
                  Av. Las Condes 10240, Las Condes<br />Santiago, Chile
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#cde6cc] shadow-sm">
                <div className="w-10 h-10 bg-[#cde6cc] text-[#012d1d] rounded-xl flex items-center justify-center mb-3">
                  <Clock size={20} />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#012d1d] mb-1">Horarios</h4>
                <p className="text-xs text-[#414844] leading-relaxed">
                  Consultas: Lunes a Sáb 08:30 - 20:30<br />
                  <strong className="text-[#ba1a1a]">Urgencias: 24 Horas / 7 Días</strong>
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#cde6cc] shadow-sm">
                <div className="w-10 h-10 bg-[#cde6cc] text-[#012d1d] rounded-xl flex items-center justify-center mb-3">
                  <Phone size={20} />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#012d1d] mb-1">Teléfonos</h4>
                <p className="text-xs text-[#414844] leading-relaxed">
                  Mesa Central: +56 2 2987 6543<br />
                  Urgencias: +56 9 1234 5678
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#cde6cc] shadow-sm">
                <div className="w-10 h-10 bg-[#cde6cc] text-[#012d1d] rounded-xl flex items-center justify-center mb-3">
                  <Mail size={20} />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#012d1d] mb-1">Correo</h4>
                <p className="text-xs text-[#414844] leading-relaxed">
                  contacto@vetcare.cl<br />
                  urgencias@vetcare.cl
                </p>
              </div>
            </div>

            {/* Simulated Map View */}
            <div className="rounded-[1.5rem] overflow-hidden border border-[#cde6cc] h-64 relative bg-[#e7e9e5] shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1000&q=80"
                alt="Mapa de Ubicación VetCare"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <div className="bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-white flex items-center gap-3 shadow-lg">
                  <div className="w-9 h-9 bg-[#1b4332] text-white rounded-lg flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#012d1d]">VetCare Sede Las Condes</p>
                    <p className="text-[10px] text-[#414844]">Estacionamiento privado gratuito</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Fast Contact Form */}
          <div className="lg:col-span-6 bg-white p-8 md:p-10 rounded-[2rem] border border-[#cde6cc] shadow-md">
            <h3 className="font-serif text-2xl font-bold text-[#012d1d] mb-2">
              Envíanos un Mensaje
            </h3>
            <p className="text-xs text-[#414844] mb-6">
              ¿Tienes alguna duda sobre nuestros procedimientos o necesitas orientación? Escríbenos y te responderemos en breve.
            </p>

            {formSent ? (
              <div className="bg-[#cde6cc] text-[#012d1d] p-6 rounded-2xl text-center space-y-2 animate-in zoom-in-95">
                <Check className="mx-auto text-[#1b4332]" size={36} />
                <h4 className="font-bold text-lg">Mensaje Enviado</h4>
                <p className="text-xs text-[#414844]">
                  Gracias por escribirnos. Nuestro equipo se pondrá en contacto contigo a la brevedad.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#012d1d] mb-1">
                    Tu Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: María José Pérez"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-sm focus:outline-none focus:border-[#012d1d]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#012d1d] mb-1">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="nombre@ejemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-sm focus:outline-none focus:border-[#012d1d]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#012d1d] mb-1">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      placeholder="+56 9 ..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-3 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-sm focus:outline-none focus:border-[#012d1d]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#012d1d] mb-1">
                    Mensaje o Consulta *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-sm focus:outline-none focus:border-[#012d1d]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1b4332] hover:bg-[#012d1d] text-white font-bold text-sm py-4 px-6 rounded-full shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  <span>Enviar Consulta</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
