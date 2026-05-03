import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AIAssistant from './components/AIAssistant';
import ConstituencySearch from './components/ConstituencySearch';
import DistrictDashboard from './components/DistrictDashboard';
import SafetyModule from './components/SafetyModule';
import Timeline from './components/Timeline';
import PollingBooth from './components/PollingBooth';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('assistant');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    console.log("Toggle dark mode clicked. Current:", darkMode);
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'dark bg-[#020617]' : 'bg-slate-50'}`}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary-500/10 blur-[120px]" />
      </div>

      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main className="relative z-10 pt-20 pb-20 container mx-auto px-4 md:px-6">
        <Hero />
        
        <div className="flex flex-wrap justify-center gap-4 mb-12 mt-8">
          {['assistant', 'constituencies', 'booth', 'districts', 'safety', 'timeline'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                console.log("Switching to tab:", tab);
                setActiveTab(tab);
              }}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeTab === tab 
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30 scale-105' 
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="transition-all duration-300">
          {activeTab === 'assistant' && <AIAssistant />}
          {activeTab === 'constituencies' && <ConstituencySearch />}
          {activeTab === 'booth' && <PollingBooth />}
          {activeTab === 'districts' && <DistrictDashboard />}
          {activeTab === 'safety' && <SafetyModule />}
          {activeTab === 'timeline' && <Timeline />}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
