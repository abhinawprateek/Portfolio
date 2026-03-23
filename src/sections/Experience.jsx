import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, Award, Trophy } from 'lucide-react';

const SectionHeading = ({ children }) => (
  <div className="flex items-center gap-4 mb-12 flex-row-reverse md:flex-row">
    <div className="hidden md:block h-px bg-gray-700 flex-grow max-w-[10rem]"></div>
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{children}</h2>
    <div className="h-px bg-gray-700 flex-grow md:max-w-[10rem]"></div>
  </div>
);

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading>Experience & Journey</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Experience timeline */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Briefcase className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold text-white">Work Experience</h3>
              </div>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-700 before:to-transparent">
                {portfolioData.experience.map((exp, idx) => (
                  <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-darker shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors">
                      <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-150 transition-transform"></div>
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h4 className="font-bold text-white text-lg">{exp.role}</h4>
                        <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-md">{exp.duration}</span>
                      </div>
                      <div className="text-gray-400 font-medium text-sm mb-4">{exp.company}</div>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications and Achievements */}
            <div className="space-y-12">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <Award className="h-6 w-6 text-secondary" />
                  <h3 className="text-2xl font-bold text-white">Certifications</h3>
                </div>
                <div className="grid gap-4">
                  {portfolioData.certifications.map((cert, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      className="glass-card p-5 border-l-4 border-l-secondary"
                    >
                      <h4 className="font-bold text-white mb-1">{cert.name}</h4>
                      <div className="flex justify-between text-sm text-gray-400">
                        <span>{cert.issuer}</span>
                        <span className="font-mono">{cert.date}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-8">
                  <Trophy className="h-6 w-6 text-yellow-500" />
                  <h3 className="text-2xl font-bold text-white">Achievements</h3>
                </div>
                <ul className="space-y-4">
                  {portfolioData.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300 glass-card px-5 py-4">
                      <StarIcon className="text-yellow-500/70 h-5 w-5 shrink-0 mt-0.5" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const StarIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default Experience;
