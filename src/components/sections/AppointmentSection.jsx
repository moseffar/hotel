
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, Phone, Mail } from 'lucide-react';

const AppointmentSection = ({ onBookAppointment }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    notes: ''
  });

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  const services = [
    'Consultation générale',
    'Détartrage',
    'Soins de caries',
    'Extraction',
    'Orthodontie',
    'Implant dentaire',
    'Blanchiment',
    'Urgence'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedDate && selectedTime && formData.name && formData.phone) {
      onBookAppointment({
        ...formData,
        date: selectedDate,
        time: selectedTime
      });
      
      setSelectedDate('');
      setSelectedTime('');
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        notes: ''
      });
    }
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <section id="appointment" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-poppins font-bold text-blue-900 mb-4">
            Prendre Rendez-vous
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Réservez votre consultation en quelques clics. Nous vous confirmerons rapidement.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.form
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="medical-card rounded-2xl p-8"
          >
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-poppins font-semibold text-blue-900 mb-6 flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Informations Personnelles
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Votre nom complet"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+212 6XX XXX XXX"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="votre@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type de consultation
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Sélectionner un service</option>
                      {services.map(service => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-poppins font-semibold text-blue-900 mb-6 flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Date et Heure
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date souhaitée *
                    </label>
                    <input
                      type="date"
                      required
                      min={getTomorrowDate()}
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Créneaux disponibles *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map(time => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`appointment-slot p-3 text-sm font-medium rounded-lg border transition-all ${
                            selectedTime === time
                              ? 'selected text-white'
                              : 'border-gray-300 text-gray-700 hover:border-blue-500'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notes (optionnel)
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Informations supplémentaires..."
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <Button
                type="submit"
                size="lg"
                className="medical-gradient text-white hover:opacity-90 px-12 py-4 text-lg"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Confirmer le Rendez-vous
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
