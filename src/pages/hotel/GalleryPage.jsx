
import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const galleryImages = [
  { id: 1, altText: "Façade bleue typique d'une maison à Chefchaouen", imageKey: "chefchaouen-facade" },
  { id: 2, altText: "Terrasse du Riad Bleu Ciel avec vue sur les montagnes", imageKey: "riad-terrace-view" },
  { id: 3, altText: "Chambre double décorée dans un style marocain traditionnel", imageKey: "riad-double-room" },
  { id: 4, altText: "Patio intérieur du riad avec fontaine et plantes", imageKey: "riad-patio-fountain" },
  { id: 5, altText: "Détail de porte en bois sculpté à Chefchaouen", imageKey: "chefchaouen-door-detail" },
  { id: 6, altText: "Petit déjeuner marocain servi sur la terrasse", imageKey: "moroccan-breakfast-terrace" },
  { id: 7, altText: "Ruelle bleue étroite et pittoresque de Chefchaouen", imageKey: "chefchaouen-narrow-street" },
  { id: 8, altText: "Salon commun du riad avec décoration locale", imageKey: "riad-lounge-area" },
  { id: 9, altText: "Vue nocturne de Chefchaouen depuis un point élevé", imageKey: "chefchaouen-night-view" },
];

const GalleryPage = () => {
  return (
    <div className="py-28 lg:py-36 moroccan-pattern-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <Camera className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h1 className="text-5xl lg:text-6xl font-playfair font-bold text-blue-800 mb-4">Galerie d'Images</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Plongez dans l'univers du Riad Bleu Ciel et découvrez la beauté de Chefchaouen à travers notre collection de photos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-xl overflow-hidden shadow-lg group card-hover-effect"
            >
              <img 
                alt={image.altText}
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
               src="https://images.unsplash.com/photo-1521338603106-2270b4c49047" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm font-medium">{image.altText}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
