import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-bold tracking-widest mb-4 uppercase text-sm">Open to Opportunities</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Let's Build Something Together</h2>
          
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question, a project proposal, 
            or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-20">
            <a 
              href={`mailto:${portfolioData.contact.email}`}
              className="px-8 py-4 bg-primary text-white rounded-full font-medium inline-flex items-center gap-2 hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              <Mail className="h-5 w-5" />
              Say Hello
            </a>
            
            <div className="flex gap-4">
              <a 
                href={portfolioData.contact.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 glass-card text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
              >
                <Github className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href={portfolioData.contact.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 glass-card text-gray-300 hover:text-[#0077b5] hover:bg-white/10 transition-colors group"
              >
                <Linkedin className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <footer className="border-t border-white/10 mt-20 pt-8 pb-8 text-center px-4">
        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-gray-500 text-sm font-mono">
            Designed & Built by <span className="text-gray-300">{portfolioData.hero.name}</span>
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-600 font-mono">
            <span>Built with React & Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
