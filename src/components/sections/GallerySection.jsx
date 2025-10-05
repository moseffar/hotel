
import React from 'react';
import { motion } from 'framer-motion';

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 dental-pattern">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-poppins font-bold text-blue-900 mb-4">
            Notre Cabinet
          </h2>
          <p className="text-xl text-gray-700">
            Découvrez nos installations modernes et notre équipement de pointe
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative group overflow-hidden rounded-2xl"
          >
            <img  
              alt="Salle d'attente moderne et confortable"
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
             src="https://images.unsplash.com/photo-1682327712452-f10e3128e390" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative group overflow-hidden rounded-2xl"
          >
            <img  
              alt="Salle de soins avec équipement dentaire moderne"
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
             src="https://images.unsplash.com/photo-1629909615957-be38d48fbbe6" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative group overflow-hidden rounded-2xl"
          >
            <img  
              alt="Équipement de radiologie dentaire"
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
             src="https://images.unsplash.com/photo-1629909615957-be38d48fbbe6" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="relative group overflow-hidden rounded-2xl"
          >
            <img  
              alt="Stérilisation et hygiène"
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
             src="https://images.unsplash.com/photo-1690306815553-a41b3acd99cd" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative group overflow-hidden rounded-2xl"
          >
            <img  
              alt="Bureau de consultation"
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
             src="https://images.unsplash.com/photo-1666305033456-2939c1f42bce" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="relative group overflow-hidden rounded-2xl"
          >
            <img  
              alt="Accueil du cabinet"
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
             src="https://images.unsplash.com/photo-1629909613638-0e4a1fad8f81" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
