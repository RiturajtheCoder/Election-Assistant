import React from 'react';
import { Sun, Moon, ShieldCheck, Globe } from 'lucide-react';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 dark:border-slate-800/50 px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-600/20">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight dark:text-white">WB <span className="text-primary-600">Election</span> Assistant</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Assembly Election 2026</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="https://results.eci.gov.in/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary-600 transition-colors dark:text-slate-300">ECI Portal</a>
          <a href="https://www.myneta.info/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary-600 transition-colors dark:text-slate-300">MyNeta Data</a>
          <a href="https://ceowestbengal.wb.gov.in/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary-600 transition-colors dark:text-slate-300">CEO West Bengal</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Globe className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            <span className="text-sm font-medium dark:text-slate-300">EN / BN</span>
          </button>
          
          <button 
            type="button"
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:scale-110 transition-all"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <button className="hidden sm:block btn-primary py-2 px-5 text-sm">
            Voter Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
