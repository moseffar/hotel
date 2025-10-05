
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Send, Clock, MessageSquare } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, we'll just simulate a submission
    console.log("Form data submitted:", formData);
    toast({
      title: "Message Envoyé !",
      description: "Merci de nous avoir contactés. Nous vous répondrons bientôt.",
      variant: "default",
      className: "bg-green-500 text-white"
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    { icon: <MapPin className="w-6 h-6 text-blue-600" />, label: "Adresse", value: "Rue El Hajjaj, Medina, Chefchaouen, Maroc" },
    { icon: <Phone className="w-6 h-6 text-blue-600" />, label: "Téléphone", value: "+212 539 00 00 00" },
    { icon: <Mail className="w-6 h-6 text-blue-600" />, label: "Email", value: "contact@riadbleuciel.ma" },
    { icon: <Clock className="w-6 h-6 text-blue-600" />, label: "Réception", value: "Ouverte 24h/24, 7j/7" },
  ];

  return (
    <div className="py-28 lg:py-36 moroccan-pattern-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <MessageSquare className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h1 className="text-5xl lg:text-6xl font-playfair font-bold text-blue-800 mb-4">Contactez-Nous</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Nous sommes là pour répondre à toutes vos questions. N'hésitez pas à nous joindre.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl card-hover-effect"
          >
            <h2 className="text-3xl font-playfair font-semibold text-blue-700 mb-8">Envoyez-nous un message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow" placeholder="Votre nom" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Adresse Email</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleInputChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow" placeholder="votre.email@example.com" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                <input type="text" name="subject" id="subject" value={formData.subject} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow" placeholder="Sujet de votre message" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea name="message" id="message" value={formData.message} onChange={handleInputChange} rows="5" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow" placeholder="Écrivez votre message ici..."></textarea>
              </div>
              <Button type="submit" size="lg" className="w-full warm-accent-gradient text-white hover:opacity-95 transition-opacity py-3">
                <Send className="w-5 h-5 mr-2" /> Envoyer le Message
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl card-hover-effect">
              <h2 className="text-3xl font-playfair font-semibold text-blue-700 mb-8">Nos Coordonnées</h2>
              <div className="space-y-6">
                {contactInfo.map(info => (
                  <div key={info.label} className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{info.label}</h3>
                      <p className="text-gray-600">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl card-hover-effect">
              <h2 className="text-3xl font-playfair font-semibold text-blue-700 mb-6">Retrouvez-nous</h2>
               <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                 <iframe 
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-5.2705,35.1675,-5.2625,35.1715&layer=mapnik&marker=35.1695,-5.2665" 
                    className="w-full h-64 border-0"
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Carte de localisation du Riad Bleu Ciel"
                  ></iframe>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
