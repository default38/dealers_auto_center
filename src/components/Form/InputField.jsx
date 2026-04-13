import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const InputField = ({ label, icon: Icon, type = 'text', name, value, onChange, error, placeholder, required = false }) => {
  return (
    <div className="space-y-1.5 w-full">
      <label htmlFor={name} className="block text-sm font-semibold text-brand-700 ml-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <div className="relative group">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-400 group-focus-within:text-accent-600 transition-colors">
            <Icon size={18} />
          </div>
        )}
        
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`
            w-full py-2.5 bg-white border rounded-lg transition-all duration-200 outline-none text-sm font-medium
            ${Icon ? 'pl-11 pr-4' : 'px-4'}
            ${error 
              ? 'border-red-500 ring-4 ring-red-500/10' 
              : 'border-brand-200 focus:border-accent-500 focus:ring-4 focus:ring-accent-500/10'}
          `}
        />
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-xs font-semibold text-red-500 ml-1 mt-1"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InputField;
