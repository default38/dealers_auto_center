import React from 'react';
import { Rocket, ShieldCheck, ArrowRight } from 'lucide-react';

const PromotionCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 my-10 sm:my-16">
      <div className="group relative overflow-hidden p-6 sm:p-8 rounded-xl border border-brand-200 bg-white shadow-sm hover:shadow-md transition-shadow">
        <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-indigo-50/50 rounded-bl-[100%] pointer-events-none transition-all group-hover:bg-indigo-100/50" />
        
        <div className="relative z-10">
          <div className="mb-4 sm:mb-6 p-2 bg-brand-950 w-fit rounded-lg shadow-lg">
            <Rocket className="text-white" size={16} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-brand-950 mb-2 sm:mb-3 tracking-tight uppercase">Ad Listing Suite</h3>
          <p className="text-[11px] sm:text-sm font-medium text-brand-400 mb-6 sm:mb-8 max-w-[200px] sm:max-w-[240px] leading-relaxed italic">
            "Direct marketplace access with self-managed technical negotiation."
          </p>
          <button className="w-full flex items-center justify-between px-5 sm:px-6 py-3 sm:py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-lg transition-all">
            Get Listing ID
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className="group relative overflow-hidden p-6 sm:p-8 rounded-xl border border-brand-950 bg-brand-950 text-white shadow-sm">
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="mb-4 sm:mb-6 p-2 bg-accent-600 w-fit rounded-lg shadow-lg shadow-accent-600/20">
            <ShieldCheck className="text-white" size={16} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white mb-2 sm:mb-3 tracking-tight uppercase">Managed Custody</h3>
          <p className="text-[11px] sm:text-sm font-medium text-brand-400 mb-6 sm:mb-8 max-w-[200px] sm:max-w-[240px] leading-relaxed italic">
            "End-to-end technical inspection and asset escrow services."
          </p>
          <button className="w-full flex items-center justify-between px-5 sm:px-6 py-3 sm:py-3.5 bg-white hover:bg-brand-100 text-brand-950 text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-lg transition-all">
            Initiate Custody
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromotionCards;
