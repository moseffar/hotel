
import React, { useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, BedDouble, CalendarDays } from 'lucide-react';

const Header = ({ scrollY, scrollToSection, handleBookingRedirect }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.98]);
  const headerShadow = useTransform(scrollY, [0, 100], [0, 0.1]);
  const location = useLocation();

  const navLinks = [
    { label: 'Accueil', path: '/', sectionId: 'home-hero' },
    { label: 'Chambres', path: '/rooms', sectionId: 'rooms-overview' },
    { label: 'Galerie', path: '/gallery', sectionId: 'gallery-showcase' },
    { label: 'Contact', path: '/contact', sectionId: 'contact-info' },
  ];

  const handleNavClick = (path, sectionId) => {
    if (location.pathname === path && sectionId) {
      scrollToSection(sectionId);
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.header 
      style={{ 
        opacity: headerOpacity,
        boxShadow: useTransform(headerShadow, (latest) => `0 4px 6px -1px rgba(43, 108, 176, ${latest}), 0 2px 4px -2px rgba(43, 108, 176, ${latest * 0.6})`)
      }}
      className="fixed top-0 w-full z-50 glass-effect-light"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3"
          >
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 chefchaouen-blue-gradient rounded-full flex items-center justify-center shadow-md">
                <BedDouble className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-playfair font-bold text-blue-800">Riad Bleu Ciel</h1>
                <p className="text-xs text-blue-600">Hôtel de Charme • Chefchaouen</p>
              </div>
            </Link>
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => handleNavClick(link.path, link.sectionId)}
                className="text-blue-700 hover:text-blue-900 transition-colors font-medium text-shadow-subtle"
              >
                {link.label}
              </Link>
            ))}
            <Button 
              onClick={handleBookingRedirect}
              className="warm-accent-gradient text-white hover:opacity-90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              size="lg"
            >
              <CalendarDays className="w-5 h-5 mr-2" />
              Réserver Maintenant
            </Button>
          </nav>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-blue-700"
            aria-label="Ouvrir le menu"
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mt-4 pb-4 border-t border-blue-200/50"
          >
            <div className="flex flex-col space-y-3 pt-4">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => handleNavClick(link.path, link.sectionId)}
                  className="text-blue-700 hover:text-blue-900 transition-colors py-2 px-3 rounded-md hover:bg-blue-100/50 font-medium"
                >
                  {link.label}
                </Link>
              ))}
              <Button 
                onClick={() => {
                  handleBookingRedirect();
                  setIsMenuOpen(false);
                }} 
                className="warm-accent-gradient text-white hover:opacity-90 w-full mt-3 py-3"
                size="lg"
              >
                <CalendarDays className="w-5 h-5 mr-2" />
                Réserver Maintenant
              </Button>
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
