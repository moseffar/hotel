
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = ({ scrollToSection }) => {
  const quickLinks = [
    { label: 'Services', sectionId: 'services' },
    { label: 'Équipe', sectionId: 'team' },
    { label: 'Galerie', sectionId: 'gallery' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  return (
    <footer className="medical-gradient text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xl">🦷</span>
              </div>
              <span className="text-xl font-poppins font-bold">Cabinet Dr. Alami</span>
            </div>
            <p className="text-blue-100 leading-relaxed">
              Votre sourire est notre priorité. Soins dentaires de qualité à Tétouan.
            </p>
          </div>
          
          <div>
            <span className="text-lg font-semibold mb-4 block">Liens Rapides</span>
            <div className="space-y-2">
              {quickLinks.map(link => (
                <button 
                  key={link.sectionId}
                  onClick={() => scrollToSection(link.sectionId)} 
                  className="block text-blue-100 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <span className="text-lg font-semibold mb-4 block">Contact</span>
            <div className="space-y-3 text-blue-100">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Avenue Mohammed V, Tétouan</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+212 539 12 34 56</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>contact@dr-alami.ma</span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Horaires</span>
            <div className="space-y-2 text-blue-100">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <div>
                  <p>Lun - Ven: 9h00 - 18h00</p>
                  <p>Sam: 9h00 - 13h00</p>
                  <p>Dim: Fermé</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-blue-700 mt-8 pt-8 text-center text-blue-100">
          <p>&copy; {new Date().getFullYear()} Cabinet Dentaire Dr. Alami. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
