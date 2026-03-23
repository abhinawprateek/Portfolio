import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const SectionHeading = ({ children }) => (
  <div className="flex items-center gap-4 mb-12">
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{children}</h2>
    <div className="h-px bg-gray-700 flex-grow max-w-xs"></div>
  </div>
);

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading>About Me</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-3 space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                {portfolioData.about.background}
              </p>
              <p>
                {portfolioData.about.goals}
              </p>
              <p>
                {portfolioData.about.passion}
              </p>
            </div>
            
            <div className="md:col-span-2 relative">
              <div className="group relative w-full aspect-square rounded-2xl overflow-hidden glass-card p-2 md:p-4 hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] transition-shadow duration-500">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10 rounded-2xl"></div>
                
                <div className="w-full h-full bg-darker rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center">
                  {portfolioData.about.image ? (
                    <img 
                      src={portfolioData.about.image} 
                      alt="Profile" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 opacity-20">
                        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill="url(#grid-pattern)" className="text-primary"/>
                        </svg>
                      </div>
                      <span className="text-6xl font-bold text-white/10 select-none">AS</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
