
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useScroll } from 'framer-motion';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';

import Header from '@/components/hotel/layout/Header';
import Footer from '@/components/hotel/layout/Footer';
import HomePage from '@/pages/hotel/HomePage';
import RoomsPage from '@/pages/hotel/RoomsPage';
import GalleryPage from '@/pages/hotel/GalleryPage';
import ContactPage from '@/pages/hotel/ContactPage';
import BookingRedirectPage from '@/pages/hotel/BookingRedirectPage';

function App() {
  const { scrollY } = useScroll();
  const { toast } = useToast();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      
      const homeElement = document.getElementById('home-hero');
      if (homeElement) {
        homeElement.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 500);
      }
    }
  };
  
  const handleExternalBooking = () => {
    window.open('https://www.booking.com', '_blank');
    toast({
      title: "Redirection vers Booking.com",
      description: "Vous allez être redirigé pour finaliser votre réservation.",
    });
  };


  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-100 moroccan-pattern-light">
        <Toaster />
        <Header 
          scrollY={scrollY} 
          scrollToSection={scrollToSection} 
          handleBookingRedirect={handleExternalBooking}
        />
        <main>
          <Routes>
            <Route path="/" element={<HomePage scrollY={scrollY} scrollToSection={scrollToSection} handleBookingRedirect={handleExternalBooking} />} />
            <Route path="/rooms" element={<RoomsPage handleBookingRedirect={handleExternalBooking} />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/booking" element={<BookingRedirectPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer scrollToSection={scrollToSection} />
      </div>
    </Router>
  );
}

export default App;
