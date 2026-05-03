import React from 'react';
import { motion } from 'framer-motion';
import { Vote, AlertCircle, Info } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative mb-16 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-950/30 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-800/50 mb-6"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
        </span>
        <span className="text-xs font-bold uppercase tracking-widest">Live: Election Countdown</span>
      </motion.div>

      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-6xl font-black mb-6 tracking-tight dark:text-white"
      >
        Secure Your <span className="gradient-text">Democratic Right</span><br />
        in West Bengal 2026
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
      >
        The most advanced AI-powered civic assistant designed to help every citizen navigate the 2026 Assembly Elections with transparency, safety, and real-time intelligence.
      </motion.p>

      <div className="flex flex-wrap justify-center gap-4">
        <motion.div 
          whileHover={{ y: -5 }}
          className="flex items-center gap-3 p-4 glass rounded-2xl border-l-4 border-l-primary-500 min-w-[240px]"
        >
          <div className="p-3 bg-primary-50 dark:bg-primary-900/30 rounded-xl">
            <Vote className="w-6 h-6 text-primary-600" />
          </div>
          <div className="text-left">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Results Countdown</p>
            <p className="font-bold dark:text-white">May 4, 08:00 AM</p>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="flex items-center gap-3 p-4 glass rounded-2xl border-l-4 border-l-secondary-500 min-w-[240px]"
        >
          <div className="p-3 bg-secondary-50 dark:bg-secondary-900/30 rounded-xl">
            <AlertCircle className="w-6 h-6 text-secondary-600" />
          </div>
          <div className="text-left">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Turnout Status</p>
            <p className="font-bold dark:text-white">92.35% (Phase 1)</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
