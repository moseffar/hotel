import React from 'react';
import { motion } from 'framer-motion';

const MenuSection = ({ menuItems }) => {
  return (
    <section id="menu" className="py-20 moroccan-pattern-green">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-playfair font-bold text-[#556B2F] mb-4">
            Notre Menu
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Découvrez nos spécialités marocaines préparées avec passion et des ingrédients frais
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {menuItems.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8 hover-lift"
            >
              <h3 className="text-2xl font-playfair font-bold text-[#556B2F] mb-6 text-center">
                {category.category}
              </h3>
              <div className="space-y-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-900">{item.name}</h4>
                      <span className="text-amber-600 font-bold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;