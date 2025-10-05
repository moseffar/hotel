import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { BedDouble, Wifi, Coffee, Tv, ShowerHead, Users, Sparkles, Star, Sun, Moon } from 'lucide-react';

const roomTypes = [
  {
    name: "Chambre Double Standard",
    description: "Confortable et élégante, parfaite pour les couples.",
    price: "À partir de 700 MAD / nuit",
    amenities: [
      { icon: <BedDouble className="w-5 h-5 text-blue-600" />, text: "Lit Queen Size" },
      { icon: <Wifi className="w-5 h-5 text-blue-600" />, text: "Wi-Fi Gratuit" },
      { icon: <Tv className="w-5 h-5 text-blue-600" />, text: "TV Écran Plat" },
      { icon: <ShowerHead className="w-5 h-5 text-blue-600" />, text: "Douche Privée" },
    ],
    capacity: "2 Adultes",
    imageKey: "room1"
  },
  {
    name: "Suite Junior avec Vue",
    description: "Spacieuse avec un coin salon et une vue imprenable sur la médina.",
    price: "À partir de 1200 MAD / nuit",
    amenities: [
      { icon: <BedDouble className="w-5 h-5 text-blue-600" />, text: "Lit King Size" },
      { icon: <Wifi className="w-5 h-5 text-blue-600" />, text: "Wi-Fi Haut Débit" },
      { icon: <Coffee className="w-5 h-5 text-blue-600" />, text: "Machine à Café" },
      { icon: <Tv className="w-5 h-5 text-blue-600" />, text: "TV Smart 4K" },
      { icon: <Sparkles className="w-5 h-5 text-blue-600" />, text: "Balcon Privé" },
    ],
    capacity: "2 Adultes, 1 Enfant",
    imageKey: "room2"
  },
  {
    name: "Chambre Familiale Deluxe",
    description: "Idéale pour les familles, offrant espace et confort.",
    price: "À partir de 1500 MAD / nuit",
    amenities: [
      { icon: <BedDouble className="w-5 h-5 text-blue-600" />, text: "2 Lits Doubles" },
      { icon: <Users className="w-5 h-5 text-blue-600" />, text: "Coin Salon" },
      { icon: <Wifi className="w-5 h-5 text-blue-600" />, text: "Wi-Fi Gratuit" },
      { icon: <Tv className="w-5 h-5 text-blue-600" />, text: "TV Familiale" },
      { icon: <ShowerHead className="w-5 h-5 text-blue-600" />, text: "Baignoire & Douche" },
    ],
    capacity: "4 Adultes",
    imageKey: "room3"
  }
];

const imageMap = {
  room1: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmVkcm9vbXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
  room2: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJlZHJvb218ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
  room3: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGhvdGVsJTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
};

const RoomsPage = ({ onBookNow }) => {
  return (
    <div className="py-20 chefchaouen-blue-light min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-white mb-4 text-shadow-md">
            Nos Chambres & Suites
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Découvrez un havre de paix et de confort au cœur de Chefchaouen. Chaque chambre est une invitation au rêve.
          </p>
        </motion.div>

        <div className="space-y-12">
          {roomTypes.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''} bg-white rounded-2xl shadow-2xl overflow-hidden hover-lift-room`}
            >
              <div className="lg:w-1/2">
                <img
                  src={imageMap[room.imageKey]}
                  alt={`Chambre ${room.name}`}
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-playfair font-bold text-blue-900 mb-3">{room.name}</h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">{room.description}</p>
                  
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-blue-800 mb-3">Équipements :</h3>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                      {room.amenities.map((amenity, i) => (
                        <li key={i} className="flex items-center text-gray-700">
                          {amenity.icon}
                          <span className="ml-2">{amenity.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center text-gray-700 mb-2">
                    <Users className="w-5 h-5 text-blue-600 mr-2" />
                    <span>Capacité : {room.capacity}</span>
                  </div>
                  <div className="flex items-center text-yellow-500 mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                    <span className="ml-2 text-gray-600"> (Excellent)</span>
                  </div>
                </div>

                <div className="mt-auto">
                  <p className="text-2xl font-semibold text-blue-700 mb-4">{room.price}</p>
                  <Button 
                    onClick={onBookNow}
                    size="lg" 
                    className="w-full chefchaouen-blue-dark text-white hover:bg-blue-800 transition-colors duration-300 py-3 text-lg"
                  >
                    Réserver Maintenant
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 text-center"
        >
          <h2 className="text-3xl font-playfair font-bold text-white mb-6 text-shadow-md">
            Offres Spéciales
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-xl shadow-lg hover-lift">
              <Sun className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-blue-900 mb-2">Séjour Prolongé</h3>
              <p className="text-gray-700">Restez 3 nuits, payez pour 2 ! Profitez plus longtemps de la magie bleue.</p>
            </div>
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-xl shadow-lg hover-lift">
              <Moon className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-blue-900 mb-2">Escapade Romantique</h3>
              <p className="text-gray-700">Dîner aux chandelles et petit-déjeuner en chambre inclus pour les couples.</p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default RoomsPage;