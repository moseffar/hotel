
import React from 'react';
import { motion } from 'framer-motion';

const TeamSection = ({ team }) => {
  return (
    <section id="team" className="py-20 dental-pattern">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-poppins font-bold text-blue-900 mb-4">
            Notre Équipe
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Des professionnels expérimentés dédiés à votre santé bucco-dentaire
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="medical-card rounded-2xl p-8 text-center hover-lift"
            >
              <div className="w-24 h-24 medical-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">👨‍⚕️</span>
              </div>
              <h3 className="text-xl font-poppins font-semibold text-blue-900 mb-2">
                {member.name}
              </h3>
              <p className="text-blue-600 font-medium mb-2">{member.specialty}</p>
              <p className="text-sm text-gray-600 mb-4">{member.experience}</p>
              <p className="text-gray-700 leading-relaxed">{member.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
