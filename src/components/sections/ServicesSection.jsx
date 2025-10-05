
import React from 'react';
import { motion } from 'framer-motion';

const ServicesSection = ({ services }) => {
  return (
    <section id="services" className="py-20 dental-pattern">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-poppins font-bold text-blue-900 mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Des soins dentaires complets avec les dernières technologies pour votre bien-être
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="medical-card rounded-2xl p-8 hover-lift"
            >
              <div className="service-icon w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-poppins font-semibold text-blue-900 mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4 text-center leading-relaxed">
                {service.description}
              </p>
              <div className="text-center">
                <span className="text-blue-600 font-semibold">{service.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
