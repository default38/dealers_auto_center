import React, { useState } from 'react';
import Navbar from './components/Layout/Navbar';
import ListingPage from './pages/ListingPage';
import FormPage from './pages/FormPage';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('listing');

  return (
    <div className="min-h-screen bg-white">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="relative">
        <AnimatePresence mode="wait">
          {activeTab === 'listing' ? (
            <motion.div
              key="listing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ListingPage />
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <FormPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-brand-200 py-16 mt-20 bg-brand-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span className="font-black text-sm uppercase tracking-[0.2em] text-brand-950">
              Dealers <span className="text-accent-600">Auto</span> Center
            </span>
            <span className="hidden md:block w-px h-4 bg-brand-200" />
            <span className="text-brand-400 text-[10px] font-black uppercase tracking-widest">© 2026 Dealers Auto Center</span>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-brand-500">
            <button className="hover:text-brand-900 transition-colors">Privacy Policy</button>
            <button className="hover:text-brand-900 transition-colors">Terms of Service</button>
            <button className="hover:text-brand-900 transition-colors">Support</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
