import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

const HeroSection = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative h-[320px] sm:h-[480px] w-full overflow-hidden border border-brand-200 rounded-xl mb-6 sm:mb-12 bg-white">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      
      <div className="absolute right-0 top-0 w-3/4 h-full hidden lg:block">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("/images/hero-bg.png")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent" />
      </div>

      <div className="relative h-full flex flex-col justify-center px-6 sm:px-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-3 sm:mb-6">
            <span className="w-4 sm:w-8 h-[2px] bg-accent-600" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-brand-500">
              Technical Excellence
            </span>
          </div>
          
          <h1 className="text-2xl sm:text-5xl font-black text-brand-950 leading-[1.1] mb-4 sm:mb-6 tracking-tight uppercase">
            The Engineered <br />
            <span className="text-accent-600">Marketplace.</span>
          </h1>
          
          <p className="text-sm sm:text-lg text-brand-500 mb-6 sm:mb-10 max-w-md leading-relaxed font-medium hidden xs:block">
            High-precision fleet of 80+ vehicles. Verified specs and direct-to-owner transparency.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center p-1 sm:p-1.5 bg-brand-50 border border-brand-200 rounded-lg shadow-sm"
        >
          <div className="flex-1 w-full flex items-center px-3 sm:px-4 gap-2 sm:gap-3">
            <Search className="text-brand-400" size={16} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search make or model..." 
              className="w-full bg-transparent py-2.5 sm:py-3 text-brand-900 placeholder-brand-400 focus:outline-none text-xs sm:text-sm font-bold"
            />
          </div>
          <button className="w-full md:w-auto px-6 sm:px-8 py-2.5 sm:py-3 bg-brand-950 hover:bg-brand-800 text-white text-[10px] sm:text-sm font-black uppercase tracking-wider rounded-md transition-all">
            Find Vehicle
          </button>
        </motion.div>

        <div className="mt-6 sm:mt-8 flex gap-4 sm:gap-6">
          <div className="flex flex-col">
            <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-brand-400 font-bold mb-0.5">Fleet Size</span>
            <span className="text-sm sm:text-lg font-black text-brand-900 uppercase">84 Units</span>
          </div>
          <div className="w-px h-8 sm:h-10 bg-brand-100" />
          <div className="flex flex-col">
            <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-brand-400 font-bold mb-0.5">Status</span>
            <span className="text-sm sm:text-lg font-black text-accent-600 flex items-center gap-1.5 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-600 animate-pulse" />
              Live
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
