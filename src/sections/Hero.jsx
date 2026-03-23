import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { portfolioData } from '../data/portfolioData';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background decoration */}
      <div className="absolute top-[20%] left-[10%] w-72 md:w-96 h-72 md:h-96 bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-[20%] right-[10%] w-72 md:w-96 h-72 md:h-96 bg-secondary/20 rounded-full blur-[100px] -z-10 animate-pulse" style={{animationDelay: '1s'}}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center sm:text-left">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-primary text-lg md:text-xl font-medium mb-4 tracking-wide"
          >
            Hi, my name is
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl sm:text-7xl font-bold text-white mb-4 tracking-tight leading-tight"
          >
            {portfolioData.hero.name}.
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl sm:text-6xl font-bold text-gray-400 mb-8 leading-tight"
          >
            I'm a <span className="text-gradient hover:opacity-80 transition-opacity cursor-default">{portfolioData.hero.role}</span>.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl sm:pr-10 leading-relaxed"
          >
            {portfolioData.hero.shortIntro}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-5 justify-center sm:justify-start"
          >
            <Link
              to="contact"
              smooth={true}
              duration={500}
              className="cursor-pointer group relative px-8 py-3 bg-primary text-white font-medium rounded-full overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span className="relative z-10">Hire Me</span>
              <ArrowRight className="h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </Link>
            
            <a
              href={portfolioData.hero.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full border border-gray-600 text-gray-300 hover:border-primary hover:text-white hover:bg-primary/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Download className="h-5 w-5 group-hover:-translate-y-1 transition-transform" />
              Get Resume
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs text-gray-500 mb-2 uppercase tracking-widest hidden sm:block">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-gray-600 relative flex justify-center">
          <motion.div 
            animate={{ y: [0, 16, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1.5 h-3 bg-primary rounded-full absolute top-1"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
