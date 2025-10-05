
import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { MapPin, Coffee, Wifi, Star, CalendarDays, ChevronRight, Sun, Moon, Sparkles } from 'lucide-react';

const HomePage = ({ scrollY, scrollToSection, handleBookingRedirect }) => {
  const heroParallax = useTransform(scrollY, [0, 600], [0, -200]);
  const contentOpacity = useTransform(scrollY, [0, 200], [1, 0]);
  const contentY = useTransform(scrollY, [0, 200], [0, 50]);

  const roomTypes = [
    { 
      name: "Chambre Double Standard", 
      description: "Confortable et élégante, parfaite pour les couples.",
      price: "À partir de 700 MAD / nuit",
      amenities: ["Lit Queen", "Vue Médina", "Wi-Fi Gratuit"]
    },
    { 
      name: "Suite Junior avec Balcon", 
      description: "Spacieuse avec un balcon privé offrant une vue imprenable.",
      price: "À partir de 1200 MAD / nuit",
      amenities: ["Lit King", "Balcon Privé", "Mini-bar"]
    },
    { 
      name: "Suite Familiale", 
      description: "Idéale pour les familles, avec espace de vie séparé.",
      price: "À partir de 1800 MAD / nuit",
      amenities: ["2 Chambres", "Salon", "Petit Déjeuner Inclus"]
    }
  ];

  const testimonials = [
    {
      quote: "Un séjour magique ! L'accueil était chaleureux et la vue depuis la terrasse est à couper le souffle. Chefchaouen est magnifique et ce riad est le point de départ parfait.",
      name: "Sophie D.",
      origin: "Paris, France"
    },
    {
      quote: "Le meilleur riad de Chefchaouen. Propre, confortable et le personnel est incroyablement serviable. Le petit déjeuner marocain était délicieux !",
      name: "Ahmed K.",
      origin: "Casablanca, Maroc"
    },
    {
      quote: "Nous avons adoré notre séjour. L'emplacement est idéal, en plein cœur de la médina. Les chambres sont décorées avec goût. Hautement recommandé !",
      name: "Laura & Tom B.",
      origin: "Londres, UK"
    }
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section id="home-hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: heroParallax }}
          className="absolute inset-0 z-0"
        >
          <img 
            alt="Vue panoramique de Chefchaouen avec ses maisons bleues et montagnes en arrière-plan"
            className="w-full h-full object-cover"
           src="https://images.unsplash.com/photo-1615582384329-32c3c5fa3e9c" />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 via-blue-700/40 to-transparent"></div>
        </motion.div>

        <motion.div 
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-playfair font-bold mb-6 text-shadow-subtle"
          >
            Riad Bleu Ciel
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl mb-10 text-shadow-subtle"
          >
            Votre Échappée Bleue au Cœur de Chefchaouen
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button 
              onClick={handleBookingRedirect}
              size="lg" 
              className="warm-accent-gradient text-white hover:opacity-95 text-lg px-10 py-4 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <CalendarDays className="w-6 h-6 mr-3" />
              Réserver Votre Séjour
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* About/Intro Section */}
      <section id="about-hotel" className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-blue-800 mb-6">
                Bienvenue au Riad Bleu Ciel
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Niché dans les ruelles sinueuses de la médina de Chefchaouen, le Riad Bleu Ciel est une oasis de tranquillité et de charme marocain. Découvrez l'hospitalité légendaire et laissez-vous envoûter par la magie de la ville bleue.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Nos chambres allient confort moderne et décoration traditionnelle, offrant une expérience authentique. Profitez de notre terrasse panoramique avec vue imprenable sur les montagnes du Rif.
              </p>
              <div className="flex space-x-6 mb-8">
                <div className="flex items-center text-blue-700">
                  <MapPin className="w-6 h-6 mr-2 text-secondary" /> Emplacement Idéal
                </div>
                <div className="flex items-center text-blue-700">
                  <Coffee className="w-6 h-6 mr-2 text-secondary" /> Petit Déjeuner Inclus
                </div>
                <div className="flex items-center text-blue-700">
                  <Wifi className="w-6 h-6 mr-2 text-secondary" /> Wi-Fi Gratuit
                </div>
              </div>
              <Link to="/rooms">
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 group">
                  Découvrir Nos Chambres <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative h-96 lg:h-[500px] rounded-xl overflow-hidden shadow-2xl card-hover-effect"
            >
              <img 
                alt="Patio intérieur d'un riad marocain traditionnel avec des plantes et des carreaux zellige"
                className="w-full h-full object-cover"
               src="https://images.unsplash.com/photo-1542618027-af48a83d9a47" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-playfair font-semibold">Authenticité & Confort</h3>
                <p className="text-sm">Une expérience inoubliable</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rooms Preview Section */}
      <section id="rooms-preview" className="py-20 lg:py-28 moroccan-pattern-light">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-blue-800 mb-4">Nos Chambres & Suites</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Chaque espace est conçu pour votre confort, alliant charme local et commodités modernes.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomTypes.map((room, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover-effect flex flex-col"
              >
                <div className="h-56 overflow-hidden">
                  <img 
                    alt={`Chambre d'hôtel de type ${room.name} à Chefchaouen`}
                    className="w-full h-full object-cover "
                   src="https://images.unsplash.com/photo-1655270527682-5c0811aa972a" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-playfair font-semibold text-blue-700 mb-2">{room.name}</h3>
                  <p className="text-gray-600 text-sm mb-3 flex-grow">{room.description}</p>
                  <div className="mb-4">
                    {room.amenities.map(amenity => (
                       <span key={amenity} className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold mr-2 mb-2 px-2.5 py-0.5 rounded-full">{amenity}</span>
                    ))}
                  </div>
                  <p className="text-lg font-semibold text-secondary mb-4">{room.price}</p>
                  <Button onClick={handleBookingRedirect} className="w-full warm-accent-gradient text-white mt-auto">
                    Réserver cette chambre
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/rooms">
              <Button size="lg" variant="ghost" className="text-blue-600 hover:text-blue-800 hover:bg-blue-100/70 group">
                Voir Toutes Nos Chambres <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-blue-800 mb-4">Ce Que Disent Nos Hôtes</h2>
             <div className="flex justify-center items-center space-x-1 text-secondary">
              <Star className="w-6 h-6" />
              <Star className="w-6 h-6" />
              <Star className="w-6 h-6" />
              <Star className="w-6 h-6" />
              <Star className="w-6 h-6" />
            </div>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="bg-blue-50/50 p-8 rounded-xl shadow-lg hover-lift-subtle"
              >
                <Sparkles className="w-8 h-8 text-secondary mb-4" />
                <p className="text-gray-700 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="text-right">
                  <p className="font-semibold text-blue-700">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.origin}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 lg:py-28 chefchaouen-blue-gradient text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold mb-6">Prêt Pour Votre Aventure à Chefchaouen?</h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Réservez votre séjour au Riad Bleu Ciel et plongez dans la beauté et la culture de la ville bleue. Une expérience inoubliable vous attend.
            </p>
            <Button 
              onClick={handleBookingRedirect}
              size="lg" 
              className="bg-white text-blue-700 hover:bg-gray-100 text-lg px-10 py-4 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <CalendarDays className="w-6 h-6 mr-3" />
              Vérifier les Disponibilités et Réserver
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
