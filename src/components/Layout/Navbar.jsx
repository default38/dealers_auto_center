import React from 'react';
import { LayoutDashboard, UserPlus, CarFront } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'listing', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'form', label: 'Login', icon: UserPlus },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-brand-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between h-14 sm:h-20 items-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 bg-brand-950 rounded-lg text-white shadow-lg shadow-brand-950/20">
              <CarFront size={16} />
            </div>
            <span className="font-black text-xs sm:text-lg uppercase tracking-[0.1em] sm:tracking-[0.2em] text-brand-950">
              Dealers <span className="text-accent-600 underline decoration-2 underline-offset-4">Auto</span> Center
            </span>
          </div>

          <div className="flex gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-md text-[10px] sm:text-[11px] font-black uppercase tracking-widest transition-all duration-200 border ${
                    isActive 
                      ? 'bg-brand-950 border-brand-950 text-white shadow-md' 
                      : 'bg-white border-brand-200 text-brand-500 hover:border-brand-400 hover:bg-brand-50'
                  }`}
                >
                  <Icon size={14} className={isActive ? 'text-accent-400' : 'text-brand-300'} />
                  <span className="inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
