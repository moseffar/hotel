
import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Calendar, Shield, Award } from 'lucide-react';

const HeroSection = ({ scrollY, scrollToSection }) => {
  const heroParallax = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div 
        style={{ y: heroParallax }}
        className="absolute inset-0 z-0"
      >
        <img  
          alt="Cabinet dentaire moderne avec équipement de pointe"
          className="w-full h-full object-cover"
         src="https://images.unsplash.com/photo-1629909613638-0e4a1fad8f81" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/60 to-transparent"></div>
      </motion.div>

      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-shadow">
            Cabinet Dentaire
            <span className="block text-cyan-300">Dr. Alami</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-shadow max-w-3xl mx-auto">
            Votre sourire mérite les meilleurs soins. Cabinet moderne à Tétouan avec équipement de pointe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              onClick={() => scrollToSection('appointment')}
              size="lg" 
              className="medical-gradient text-white hover:opacity-90 text-lg px-8 py-4"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Prendre Rendez-vous
            </Button>
            <Button 
              onClick={() => scrollToSection('services')}
              variant="outline" 
              size="lg"
              className="glass-effect text-white border-white hover:bg-white/20 text-lg px-8 py-4"
            >
              Nos Services
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-effect rounded-2xl p-6"
            >
              <Shield className="w-8 h-8 text-cyan-300 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Soins Sécurisés</h3>
              <p className="text-sm text-blue-100">Protocoles d'hygiène stricts</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="glass-effect rounded-2xl p-6"
            >
              <Award className="w-8 h-8 text-cyan-300 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">15+ Ans d'Expérience</h3>
              <p className="text-sm text-blue-100">Expertise reconnue</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="glass-effect rounded-2xl p-6"
            >
              <Calendar className="w-8 h-8 text-cyan-300 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Rendez-vous Flexibles</h3>
              <p className="text-sm text-blue-100">Horaires adaptés</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
