import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesBento } from './components/ServicesBento';
import { Manifesto } from './components/Manifesto';
import { Veterinarians } from './components/Veterinarians';
import { EmergencySection } from './components/EmergencySection';
import { Testimonials } from './components/Testimonials';
import { LocationContact } from './components/LocationContact';
import { BookingModal } from './components/BookingModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { Footer } from './components/Footer';

export function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>();
  const [selectedDoctor, setSelectedDoctor] = useState<string | undefined>();

  const handleOpenBooking = (serviceName?: string, doctorName?: string) => {
    setSelectedService(serviceName);
    setSelectedDoctor(doctorName);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedService(undefined);
    setSelectedDoctor(undefined);
  };

  return (
    <div className="min-h-screen bg-[#f9faf6] text-[#1a1c1a] selection:bg-[#1b4332] selection:text-white">
      {/* Top Header Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* Bento Grid Services */}
        <ServicesBento onOpenBooking={(service) => handleOpenBooking(service)} />

        {/* Manifesto & Philosophy */}
        <Manifesto />

        {/* Certified Veterinarians */}
        <Veterinarians onOpenBooking={(service, doctor) => handleOpenBooking(service, doctor)} />

        {/* Emergency Triage & 24/7 Section */}
        <EmergencySection />

        {/* Real Testimonials */}
        <Testimonials />

        {/* Location & Contact Form */}
        <LocationContact />
      </main>

      {/* Floating Action Button */}
      <WhatsAppWidget />

      {/* Footer */}
      <Footer />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialService={selectedService}
        initialDoctor={selectedDoctor}
      />
    </div>
  );
}

export default App;
