import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const SectionHeading = ({ title, subtitle }) => (
  <div className="flex flex-col items-center mb-16 px-4">
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">{title}</h2>
    <div className="h-px bg-gray-700 w-24 mb-4"></div>
    {subtitle && <p className="text-primary font-medium tracking-wide uppercase text-sm text-center">{subtitle}</p>}
  </div>
);

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-darker/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration:0.6 }}
        >
          <SectionHeading title="Certifications" subtitle="Courses & Achievements" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
            {portfolioData.certifications.map((cert, idx) => {
              const Icon = cert.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="group h-80 w-full perspective-1000"
                >
                  {/* Outer container for hover scale to avoid 3D transform conflicts */}
                  <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] cursor-pointer">
                    
                    {/* Inner Container mapping exact 3D flip */}
                    <div className="relative w-full h-full transition-transform duration-[600ms] preserve-3d group-hover:[transform:rotateY(180deg)] rounded-2xl shadow-[0_0_15px_rgba(139,92,246,0.1)] group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                      
                      {/* Front of card */}
                      <div className="absolute inset-0 backface-hidden [transform:rotateY(0deg)] flex flex-col items-center justify-center p-8 bg-black/60 backdrop-blur-md rounded-2xl border border-white/5">
                        <div className="p-5 rounded-full bg-primary/10 text-primary mb-6 border border-primary/20 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                          <Icon className="h-10 w-10" />
                        </div>
                        <h3 className="text-2xl font-bold text-white text-center mb-3">{cert.title}</h3>
                        <p className="text-gray-400 font-medium tracking-wide text-sm uppercase text-center mt-auto">{cert.issuer}</p>
                      </div>

                      {/* Back of card */}
                      <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)] flex flex-col p-8 bg-gradient-to-b from-primary/20 to-dark/95 backdrop-blur-md rounded-2xl border border-primary/40">
                      <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10 shrink-0">
                        <h4 className="text-white font-bold text-lg leading-tight truncate pr-4">{cert.issuer}</h4>
                        <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded shrink-0">{cert.date}</span>
                      </div>
                      
                      <p className="text-gray-300 text-sm leading-relaxed mb-6">
                        {cert.description}
                      </p>
                      
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-2">
                          {cert.skills.map((skill, sIdx) => (
                            <span key={sIdx} className="text-xs bg-black/60 text-gray-300 px-2 py-1 rounded border border-white/5">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <a 
                        href={cert.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="mt-auto w-full py-3 bg-primary hover:bg-primary/80 text-white text-sm font-semibold rounded-lg text-center transition-colors border border-primary focus:ring-2 focus:ring-primary/50"
                        onClick={(e) => { e.stopPropagation(); }}
                      >
                        View Certificate
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
