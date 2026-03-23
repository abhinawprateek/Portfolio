import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Github, ExternalLink, CheckCircle } from 'lucide-react';

const SectionHeading = ({ children }) => (
  <div className="flex items-center gap-4 mb-16">
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{children}</h2>
    <div className="h-px bg-gray-700 flex-grow max-w-[10rem]"></div>
  </div>
);

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading>Engineering Projects</SectionHeading>
          
          <div className="space-y-12">
            {portfolioData.projects.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-card overflow-hidden group border border-white/5 hover:border-primary/50 transition-colors duration-500 bg-black/40"
              >
                <div className="p-8 md:p-10 flex flex-col h-full">
                  <div className="flex flex-col md:flex-row justify-between md:items-start mb-6 gap-6">
                    <div className="md:max-w-3xl">
                      <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-lg text-gray-300 font-medium">
                        {project.shortDescription}
                      </p>
                    </div>
                    <div className="flex gap-4 shrink-0">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-3 glass-card hover:bg-white/10 text-gray-400 hover:text-primary transition-all">
                        <Github className="h-6 w-6" />
                      </a>
                      {project.liveUrl !== "#" && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-3 glass-card hover:bg-white/10 text-gray-400 hover:text-primary transition-all">
                          <ExternalLink className="h-6 w-6" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-white/5 rounded-xl p-6 border border-white/5">
                      <h4 className="text-primary font-bold mb-3 tracking-wide uppercase text-xs">The Problem</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{project.problem}</p>
                    </div>
                    <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                      <h4 className="text-primary font-bold mb-3 tracking-wide uppercase text-xs">The Solution</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">{project.solution}</p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-white font-bold mb-4">Technical Highlights</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {project.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-3 text-sm text-gray-400">
                          <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-6 border-t border-white/10">
                    <ul className="flex flex-wrap gap-2 text-xs font-mono text-gray-300">
                      {project.tech.map((t, tidx) => (
                        <li key={tidx} className="bg-dark px-3 py-1.5 rounded-md border border-white/5">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
