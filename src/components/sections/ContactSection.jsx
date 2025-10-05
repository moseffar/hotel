
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail, Navigation } from 'lucide-react';

const ContactSection = () => {
  const contactInfo = [
    { 
      icon: <MapPin className="w-6 h-6" />, 
      title: "Adresse", 
      details: "Avenue Mohammed V, Tétouan 93000, Maroc" 
    },
    { 
      icon: <Phone className="w-6 h-6" />, 
      title: "Téléphone", 
      details: "+212 539 12 34 56" 
    },
    { 
      icon: <Clock className="w-6 h-6" />, 
      title: "Horaires", 
      details: "Lun-Ven: 9h-18h | Sam: 9h-13h" 
    },
    { 
      icon: <Mail className="w-6 h-6" />, 
      title: "Email", 
      details: "contact@dr-alami.ma" 
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-poppins font-bold text-blue-900 mb-4">
            Nous Contacter
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            N'hésitez pas à nous contacter pour toute question ou urgence dentaire
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-poppins font-semibold text-blue-900 mb-8">
              Informations de Contact
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-4 medical-card rounded-xl"
                >
                  <div className="w-12 h-12 medical-gradient rounded-full flex items-center justify-center text-white flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-1">{info.title}</h4>
                    <p className="text-gray-700">{info.details}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-8 p-6 bg-red-50 border border-red-200 rounded-xl"
            >
              <h4 className="font-semibold text-red-800 mb-2 flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                Urgences Dentaires
              </h4>
              <p className="text-red-700">
                Pour les urgences en dehors des heures d'ouverture, appelez le{' '}
                <span className="font-semibold">+212 6XX XXX XXX</span>
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="medical-card rounded-2xl p-8"
          >
            <h3 className="text-2xl font-poppins font-semibold text-blue-900 mb-6">
              Localisation
            </h3>
            
            <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center mb-6">
              <div className="text-center">
                <Navigation className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <p className="text-gray-600">Carte interactive</p>
                <p className="text-sm text-gray-500">Avenue Mohammed V, Tétouan</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-900 font-medium">Parking</span>
                <span className="text-blue-600">Disponible</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-900 font-medium">Accès PMR</span>
                <span className="text-blue-600">Oui</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-900 font-medium">Transport</span>
                <span className="text-blue-600">Bus, Taxi</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
