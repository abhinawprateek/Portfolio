import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const SectionHeading = ({ children }) => (
  <div className="flex items-center gap-4 mb-16 flex-row-reverse md:flex-row">
    <div className="hidden md:block h-px bg-gray-700 flex-grow max-w-[10rem]"></div>
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{children}</h2>
    <div className="h-px bg-gray-700 flex-grow md:max-w-[10rem]"></div>
  </div>
);

const Impact = () => {
  return (
    <section id="impact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading>What I've Built & Solved</SectionHeading>
          
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-white/10">
            {portfolioData.impacts.map((impact, idx) => {
              const Icon = impact.icon;
              return (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group md:w-full">
                  {/* Timeline dot */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-dark bg-primary text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  {/* Card Content */}
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card p-8 hover:-translate-y-1 transition-transform duration-300 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]">
                    <h3 className="font-bold text-white text-xl md:text-2xl mb-4 group-hover:text-primary transition-colors">{impact.title}</h3>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                      {impact.context}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Impact;
