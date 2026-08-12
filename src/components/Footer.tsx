import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-[#c1c8c2]/30 w-full mt-24">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-12 py-12 gap-6 max-w-[1280px] mx-auto w-full">
        {/* Brand & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#012d1d] text-white flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl text-[#c1ecd4]">pets</span>
            </div>
            <span className="font-serif text-xl font-bold text-[#012d1d]">
              VetCare
            </span>
          </div>
          <p className="text-xs text-[#717973] text-center md:text-left">
            © 2026 VetCare Clínica Veterinaria. Nurturing Precision. Todos los derechos reservados.
          </p>
        </div>

        {/* Footer Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs font-semibold text-[#414844]">
          <a href="#" className="hover:text-[#012d1d] transition-colors">
            Políticas de Privacidad
          </a>
          <a href="#" className="hover:text-[#012d1d] transition-colors">
            Términos de Servicio
          </a>
          <a href="#ubicacion" className="hover:text-[#012d1d] transition-colors">
            Contacto
          </a>
          <a
            href="#urgencias"
            className="text-[#ba1a1a] font-bold hover:underline flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">emergency</span>
            Urgencias 24h
          </a>
        </nav>
      </div>
    </footer>
  );
};
