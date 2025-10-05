
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, BedDouble, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = ({ scrollToSection }) => {
  const quickLinks = [
    { label: 'Chambres', path: '/rooms', sectionId: 'rooms-overview' },
    { label: 'Galerie', path: '/gallery', sectionId: 'gallery-showcase' },
    { label: 'Contact', path: '/contact', sectionId: 'contact-info' },
    { label: 'Politique de Confidentialité', path: '/privacy', sectionId: 'privacy-policy' },
  ];

  const socialLinks = [
    { icon: <Instagram className="w-5 h-5" />, url: "https://instagram.com" },
    { icon: <Facebook className="w-5 h-5" />, url: "https://facebook.com" },
    { icon: <Twitter className="w-5 h-5" />, url: "https://twitter.com" },
  ];

  return (
    <footer className="chefchaouen-blue-gradient text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <BedDouble className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-playfair font-bold">Riad Bleu Ciel</span>
            </div>
            <p className="text-blue-100 leading-relaxed text-sm">
              Votre havre de paix au cœur de la médina de Chefchaouen. Vivez une expérience marocaine authentique.
            </p>
          </div>
          
          <div>
            <span className="text-lg font-semibold mb-4 block">Navigation</span>
            <div className="space-y-2">
              {quickLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => scrollToSection(link.sectionId)} 
                  className="block text-blue-100 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <span className="text-lg font-semibold mb-4 block">Contactez-Nous</span>
            <div className="space-y-3 text-blue-100 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Rue El Hajjaj, Medina, Chefchaouen, Maroc</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+212 539 00 00 00</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>contact@riadbleuciel.ma</span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Suivez-Nous</span>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  aria-label={`Suivez-nous sur ${social.url.split('.')[1]}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="text-blue-200 text-xs mt-4">Restez connecté pour nos dernières offres et actualités.</p>
          </div>
        </div>
        
        <div className="border-t border-blue-500/50 mt-8 pt-8 text-center text-blue-200 text-sm">
          <p>&copy; {new Date().getFullYear()} Riad Bleu Ciel. Tous droits réservés. Conçu avec ❤️ à Chefchaouen.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
