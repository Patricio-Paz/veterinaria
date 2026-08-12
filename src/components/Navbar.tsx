import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (serviceName?: string, doctorName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#f9faf6]/95 border-b border-[#c1c8c2]/40 backdrop-blur-md shadow-md py-3'
          : 'bg-[#f9faf6]/80 border-b border-transparent backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#012d1d] text-white flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
            <span className="material-symbols-outlined text-2xl text-[#c1ecd4]">pets</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold text-[#012d1d] tracking-tight group-hover:text-[#1b4332] transition-colors">
              VetCare
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-[#4e644f] -mt-1">
              Clínica Veterinaria
            </span>
          </div>
        </a>

        {/* Navigation Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-[#414844]">
          <a
            href="#servicios"
            className="hover:text-[#012d1d] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#012d1d] hover:after:w-full after:transition-all"
          >
            Servicios
          </a>
          <a
            href="#especialidades"
            className="hover:text-[#012d1d] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#012d1d] hover:after:w-full after:transition-all"
          >
            Especialistas
          </a>
          <a
            href="#filosofia"
            className="hover:text-[#012d1d] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#012d1d] hover:after:w-full after:transition-all"
          >
            Nuestra Filosofía
          </a>
          <a
            href="#urgencias"
            className="text-[#ba1a1a] flex items-center gap-1 font-bold hover:opacity-80 transition-opacity"
          >
            <span className="material-symbols-outlined text-base animate-pulse">emergency</span>
            Urgencias 24/7
          </a>
          <a
            href="#ubicacion"
            className="hover:text-[#012d1d] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#012d1d] hover:after:w-full after:transition-all"
          >
            Ubicación
          </a>
        </div>

        {/* Trailing Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+56912345678"
            className="text-xs font-semibold text-[#012d1d] flex items-center gap-1 bg-[#cde6cc]/40 px-3 py-2 rounded-full hover:bg-[#cde6cc] transition-colors"
          >
            <PhoneCall size={14} />
            <span>+56 9 1234 5678</span>
          </a>
          <button
            onClick={() => onOpenBooking()}
            className="bg-[#1b4332] text-white hover:bg-[#012d1d] font-semibold text-sm px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
          >
            <Calendar size={16} />
            <span>Reservar Cita</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
          className="lg:hidden text-[#012d1d] p-2 rounded-lg hover:bg-[#e7e9e5] transition-colors focus:outline-none"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#c1c8c2]/30 shadow-xl px-6 py-6 transition-all duration-300 animate-in slide-in-from-top-4">
          <div className="flex flex-col gap-4 text-base font-semibold text-[#414844]">
            <a
              href="#servicios"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#e7e9e5] hover:text-[#012d1d]"
            >
              Servicios Médicos
            </a>
            <a
              href="#especialidades"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#e7e9e5] hover:text-[#012d1d]"
            >
              Equipo Médico
            </a>
            <a
              href="#filosofia"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#e7e9e5] hover:text-[#012d1d]"
            >
              Nuestra Filosofía
            </a>
            <a
              href="#urgencias"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#e7e9e5] text-[#ba1a1a] font-bold flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">emergency</span>
              Urgencias 24/7
            </a>
            <a
              href="#ubicacion"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#e7e9e5] hover:text-[#012d1d]"
            >
              Ubicación y Contacto
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="mt-4 bg-[#1b4332] text-white font-semibold py-3.5 px-6 rounded-full w-full shadow-md flex items-center justify-center gap-2"
            >
              <Calendar size={18} />
              <span>Reservar Cita Online</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
