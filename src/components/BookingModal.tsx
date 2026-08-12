import React, { useState, useEffect } from 'react';
import { X, Calendar, CheckCircle2, Send, Stethoscope } from 'lucide-react';
import { doctors } from './Veterinarians';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialDoctor?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialService = '',
  initialDoctor = '',
}) => {
  const [step, setStep] = useState(1);
  const [petName, setPetName] = useState('');
  const [species, setSpecies] = useState<'perro' | 'gato' | 'exotico'>('perro');
  const [service, setService] = useState(initialService || 'Medicina Preventiva y Consulta General');
  const [doctor, setDoctor] = useState(initialDoctor || 'Cualquier Especialista Disponible');
  const [selectedDate, setSelectedDate] = useState('2026-08-15');
  const [selectedTime, setSelectedTime] = useState('10:30');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setService(initialService);
    if (initialDoctor) setDoctor(initialDoctor);
  }, [initialService, initialDoctor]);

  if (!isOpen) return null;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handleWhatsAppSend = () => {
    const text = `Hola VetCare! Quisiera confirmar la reserva para mi mascota ${petName} (${species}). 
Service: ${service}
Doctor: ${doctor}
Fecha: ${selectedDate} a las ${selectedTime} hrs.
Tutor: ${ownerName} (${ownerPhone})`;
    const url = `https://wa.me/56912345678?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[2rem] max-w-lg w-full overflow-hidden shadow-2xl border border-[#cde6cc] flex flex-col relative max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-[#012d1d] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1b4332] flex items-center justify-center text-[#c1ecd4]">
              <Calendar size={20} />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold">Reserva de Cita Médica</h3>
              <p className="text-xs text-[#a5d0b9]">VetCare Clínica Veterinaria</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Progress Bar */}
        {!submitted && (
          <div className="bg-[#e7e9e5] h-1.5 w-full flex">
            <div
              className="bg-[#1b4332] h-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1">
          {submitted ? (
            /* Confirmation Screen */
            <div className="text-center py-6 flex flex-col items-center animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-[#cde6cc] text-[#012d1d] rounded-full flex items-center justify-center mb-4 shadow-md">
                <CheckCircle2 size={36} />
              </div>

              <h4 className="font-serif text-2xl font-bold text-[#012d1d] mb-2">
                ¡Reserva Solicitada con Éxito!
              </h4>

              <p className="text-sm text-[#414844] mb-6 max-w-xs">
                Hemos registrado la hora para <strong className="text-[#012d1d]">{petName}</strong> el día{' '}
                <strong className="text-[#012d1d]">{selectedDate}</strong> a las{' '}
                <strong className="text-[#012d1d]">{selectedTime} hrs</strong>.
              </p>

              {/* Summary Card */}
              <div className="bg-[#f3f4f0] p-4 rounded-xl text-left w-full border border-[#cde6cc] mb-6 text-xs text-[#414844] space-y-2">
                <div>
                  <span className="font-bold text-[#012d1d]">Servicio:</span> {service}
                </div>
                <div>
                  <span className="font-bold text-[#012d1d]">Especialista:</span> {doctor}
                </div>
                <div>
                  <span className="font-bold text-[#012d1d]">Tutor:</span> {ownerName} ({ownerPhone})
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full">
                <button
                  onClick={handleWhatsAppSend}
                  className="w-full bg-[#25d366] hover:bg-[#20bd5a] text-white font-bold text-sm py-3.5 px-6 rounded-full shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  <span>Enviar Confirmación por WhatsApp</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full bg-[#e2e3df] hover:bg-[#cde6cc] text-[#012d1d] font-semibold text-sm py-3 px-6 rounded-full transition-colors"
                >
                  Cerrar Ventana
                </button>
              </div>
            </div>
          ) : (
            /* Multi-Step Form */
            <form onSubmit={handleNextStep} className="space-y-6">
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="font-serif text-lg font-bold text-[#012d1d]">
                    Paso 1: Datos de la Mascota
                  </h4>

                  <div>
                    <label className="block text-xs font-bold text-[#012d1d] mb-1">
                      Nombre de tu mascota *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Bruno, Mimi, Copito"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      className="w-full p-3 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-sm focus:outline-none focus:border-[#012d1d] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#012d1d] mb-1">
                      Especie de la mascota
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['perro', 'gato', 'exotico'] as const).map((sp) => (
                        <button
                          key={sp}
                          type="button"
                          onClick={() => setSpecies(sp)}
                          className={`p-3 rounded-xl border text-xs font-bold capitalize transition-all ${
                            species === sp
                              ? 'bg-[#1b4332] text-white border-[#1b4332] shadow-sm'
                              : 'bg-[#f9faf6] text-[#414844] border-[#cde6cc] hover:bg-[#e7e9e5]'
                          }`}
                        >
                          {sp === 'perro' && '🐶 Perro'}
                          {sp === 'gato' && '🐱 Gato'}
                          {sp === 'exotico' && '🐰 Exótico'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#012d1d] mb-1">
                      Servicio o motivo de consulta
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full p-3 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-sm focus:outline-none focus:border-[#012d1d]"
                    >
                      <option value="Medicina Preventiva y Consulta General">
                        Medicina Preventiva y Consulta General
                      </option>
                      <option value="Vacunación y Desparasitación">
                        Vacunación y Desparasitación
                      </option>
                      <option value="Cirugía General y Pabellón">
                        Cirugía General y Pabellón
                      </option>
                      <option value="Exámenes y Diagnóstico por Imagen">
                        Exámenes y Diagnóstico por Imagen
                      </option>
                      <option value="Odontología Veterinaria">
                        Odontología Veterinaria
                      </option>
                    </select>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="font-serif text-lg font-bold text-[#012d1d]">
                    Paso 2: Profesional & Especialista
                  </h4>

                  <div>
                    <label className="block text-xs font-bold text-[#012d1d] mb-2">
                      Selecciona al Médico Veterinario
                    </label>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      <div
                        onClick={() => setDoctor('Cualquier Especialista Disponible')}
                        className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center justify-between ${
                          doctor === 'Cualquier Especialista Disponible'
                            ? 'bg-[#1b4332] text-white border-[#1b4332]'
                            : 'bg-[#f9faf6] text-[#012d1d] border-[#cde6cc] hover:bg-[#e7e9e5]'
                        }`}
                      >
                        <span className="font-bold">Primer cupo disponible (Recomendado)</span>
                        <Stethoscope size={16} />
                      </div>

                      {doctors.map((doc) => (
                        <div
                          key={doc.id}
                          onClick={() => setDoctor(doc.name)}
                          className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center gap-3 ${
                            doctor === doc.name
                              ? 'bg-[#1b4332] text-white border-[#1b4332]'
                              : 'bg-[#f9faf6] text-[#012d1d] border-[#cde6cc] hover:bg-[#e7e9e5]'
                          }`}
                        >
                          <img
                            src={doc.image}
                            alt={doc.name}
                            className="w-9 h-9 rounded-full object-cover"
                          />
                          <div>
                            <p className="font-bold">{doc.name}</p>
                            <p className="text-[10px] opacity-80">{doc.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="font-serif text-lg font-bold text-[#012d1d]">
                    Paso 3: Fecha, Hora y Datos del Tutor
                  </h4>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#012d1d] mb-1">
                        Fecha deseada *
                      </label>
                      <input
                        type="date"
                        required
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full p-2.5 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#012d1d] mb-1">
                        Hora disponble *
                      </label>
                      <select
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        className="w-full p-2.5 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-xs"
                      >
                        <option value="09:00">09:00 hrs</option>
                        <option value="10:30">10:30 hrs</option>
                        <option value="12:00">12:00 hrs</option>
                        <option value="15:30">15:30 hrs</option>
                        <option value="17:00">17:00 hrs</option>
                        <option value="18:30">18:30 hrs</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#012d1d] mb-1">
                      Nombre completo del Tutor *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Tu nombre y apellido"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full p-3 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#012d1d] mb-1">
                      Teléfono de contacto *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+56 9 8765 4321"
                      value={ownerPhone}
                      onChange={(e) => setOwnerPhone(e.target.value)}
                      className="w-full p-3 bg-[#f9faf6] border border-[#cde6cc] rounded-xl text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Form Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-[#e7e9e5]">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="text-xs font-bold text-[#414844] hover:text-[#012d1d]"
                  >
                    ← Atrás
                  </button>
                ) : (
                  <div></div>
                )}

                <button
                  type="submit"
                  className="bg-[#1b4332] hover:bg-[#012d1d] text-white font-bold text-sm px-6 py-3 rounded-full shadow-md transition-all"
                >
                  {step === 3 ? 'Confirmar Reserva' : 'Siguiente →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
