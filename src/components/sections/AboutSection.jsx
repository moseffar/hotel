
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Star, Clock } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { icon: <Users className="w-8 h-8" />, number: "5000+", label: "Patients Satisfaits" },
    { icon: <Heart className="w-8 h-8" />, number: "15+", label: "Années d'Expérience" },
    { icon: <Star className="w-8 h-8" />, number: "4.9/5", label: "Note Moyenne" },
    { icon: <Clock className="w-8 h-8" />, number: "24h", label: "Urgences" }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-poppins font-bold text-blue-900 mb-6">
              À Propos de Notre Cabinet
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Depuis plus de 15 ans, le Cabinet Dentaire Dr. Alami s'engage à offrir des soins 
              dentaires de qualité supérieure à Tétouan. Notre équipe de professionnels qualifiés 
              utilise les technologies les plus avancées pour garantir votre confort et votre satisfaction.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Nous croyons que chaque patient mérite un sourire éclatant et une santé bucco-dentaire 
              optimale. C'est pourquoi nous proposons une gamme complète de services, de la prévention 
              aux traitements les plus complexes.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 medical-gradient rounded-full flex items-center justify-center mx-auto mb-3 text-white">
                    {stat.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-blue-900">{stat.number}</h3>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img  
              alt="Dr. Alami dans son cabinet dentaire moderne"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl hover-lift"
             src="https://images.unsplash.com/photo-1629909615957-be38d48fbbe6" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 medical-gradient rounded-2xl flex items-center justify-center shadow-xl">
              <span className="text-3xl">🦷</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
