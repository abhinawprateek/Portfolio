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

const Capabilities = () => {
  return (
    <section id="capabilities" className="py-24 relative overflow-hidden bg-darker/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Technical Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mb-24"
        >
          {portfolioData.stats.map((stat, idx) => (
            <div key={idx} className="glass-card p-6 md:p-8 text-center border-t-2 border-t-primary/50 hover:-translate-y-2 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm md:text-base text-gray-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* What I Can Do */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading>What I Can Do</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioData.capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div key={idx} className="glass-card p-8 group hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)] flex flex-col sm:flex-row gap-6">
                  <div className="shrink-0 p-4 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors h-fit">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{cap.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                      {cap.description}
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

export default Capabilities;
