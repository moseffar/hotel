
import React, { useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone } from 'lucide-react';

const Header = ({ scrollY, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);

  const navLinks = [
    { label: 'Accueil', sectionId: 'home' },
    { label: 'Services', sectionId: 'services' },
    { label: 'À Propos', sectionId: 'about' },
    { label: 'Équipe', sectionId: 'team' },
    { label: 'Galerie', sectionId: 'gallery' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  return (
    <motion.header 
      style={{ opacity: headerOpacity }}
      className="fixed top-0 w-full z-50 glass-effect"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-12 h-12 medical-gradient rounded-full flex items-center justify-center">
              <span className="text-2xl">🦷</span>
            </div>
            <div>
              <h1 className="text-2xl font-poppins font-bold text-blue-900">Dr. Alami</h1>
              <p className="text-sm text-blue-600">Cabinet Dentaire • Tétouan</p>
            </div>
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map(link => (
              <button 
                key={link.sectionId}
                onClick={() => scrollToSection(link.sectionId)} 
                className="text-blue-900 hover:text-blue-600 transition-colors font-medium"
              >
                {link.label}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection('appointment')} 
              className="medical-gradient text-white hover:opacity-90"
            >
              <Phone className="w-4 h-4 mr-2" />
              Rendez-vous
            </Button>
          </nav>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-blue-900"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mt-4 pb-4 border-t border-white/20"
          >
            <div className="flex flex-col space-y-4 pt-4">
              {navLinks.map(link => (
                <button 
                  key={link.sectionId}
                  onClick={() => {
                    scrollToSection(link.sectionId);
                    setIsMenuOpen(false);
                  }} 
                  className="text-blue-900 hover:text-blue-600 transition-colors text-left font-medium"
                >
                  {link.label}
                </button>
              ))}
              <Button 
                onClick={() => {
                  scrollToSection('appointment');
                  setIsMenuOpen(false);
                }} 
                className="medical-gradient text-white hover:opacity-90 w-full"
              >
                <Phone className="w-4 h-4 mr-2" />
                Prendre Rendez-vous
              </Button>
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
