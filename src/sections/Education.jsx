import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Calendar } from 'lucide-react';

const SectionHeading = ({ title, subtitle }) => (
  <div className="flex flex-col items-center mb-16 px-4">
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">{title}</h2>
    <div className="h-px bg-gray-700 w-24 mb-4"></div>
    {subtitle && <p className="text-primary font-medium tracking-wide uppercase text-sm">{subtitle}</p>}
  </div>
);

const Education = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-darker/30 border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading title="Education" subtitle="My Academic Background" />
          
          <div className="relative border-l-2 border-primary/20 ml-4 md:ml-12 space-y-12">
            {portfolioData.education.map((edu, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="relative pl-8 md:pl-10 group"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[17px] top-1 h-8 w-8 rounded-full bg-darker border-2 border-primary/50 flex items-center justify-center group-hover:bg-primary transition-colors duration-300 shadow-[0_0_10px_rgba(139,92,246,0.3)] group-hover:shadow-[0_0_20px_rgba(139,92,246,0.7)]">
                  <GraduationCap className="h-4 w-4 text-primary group-hover:text-white transition-colors" />
                </div>
                
                {/* Card Content */}
                <div className="glass-card p-6 md:p-8 relative hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                      <p className="text-lg text-gray-300 font-medium">{edu.institution}</p>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm font-mono text-primary bg-primary/10 px-3 py-1.5 rounded-full shrink-0 h-fit border border-primary/20 hover:bg-primary hover:text-white transition-colors cursor-default">
                      <Calendar className="h-4 w-4" />
                      {edu.duration}
                    </div>
                  </div>
                  
                  {edu.score && (
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded text-gray-300 font-medium text-sm">
                        {edu.score}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
