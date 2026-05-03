import React from 'react';
import { motion } from 'framer-motion';
import { electionTimeline } from '../data/election_data';
import { Calendar, CheckCircle, Clock, ExternalLink } from 'lucide-react';

const Timeline = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12 text-center">
        <h3 className="text-2xl font-bold dark:text-white mb-2">Election Journey 2026</h3>
        <p className="text-slate-500 dark:text-slate-400">Key dates and phase-wise breakdown of the assembly elections.</p>
      </div>

      <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
        {electionTimeline.phases.map((phase, idx) => (
          <motion.div 
            key={phase.id || idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group ${phase.status === 'Completed' ? 'is-completed' : ''}`}
          >
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ${
              phase.status === 'Completed' ? 'bg-green-500 text-white' : 'bg-primary-600 text-white animate-pulse'
            }`}>
              {phase.status === 'Completed' ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
            </div>

            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:shadow-primary-500/10 border-t-4 border-t-primary-500">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-slate-900 dark:text-white">{phase.date}</div>
                <time className="font-mono text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                  {phase.status === 'Completed' ? 'FINISHED' : 'LIVE COUNT'}
                </time>
              </div>
              <div className="text-slate-500 text-sm mb-4">
                {phase.event || `Phase ${phase.id}: ${phase.seats} Seats`}
              </div>
              
              {phase.turnout && (
                <div className="flex items-center gap-4 py-3 border-y border-slate-100 dark:border-slate-800 my-4">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Total Turnout</p>
                    <p className="text-lg font-black text-secondary-600">{phase.turnout}</p>
                  </div>
                  <div className="w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Status</p>
                    <p className="text-sm font-bold dark:text-slate-300">Peaceful</p>
                  </div>
                </div>
              )}

              {phase.event === 'Counting of Votes' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                    <Clock className="w-4 h-4 text-primary-600" />
                    <p className="text-xs font-bold text-primary-700 dark:text-primary-400">Begins at 08:00 AM IST</p>
                  </div>
                  <button className="w-full flex items-center justify-center gap-2 py-3 bg-primary-600 text-white rounded-xl font-bold text-sm">
                    <ExternalLink className="w-4 h-4" /> Watch Results Live
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 card border-0 bg-slate-900 text-white p-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Calendar className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <h4 className="text-2xl font-bold mb-6">Historical Comparison</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-white/5 rounded-2xl">
              <p className="text-xs font-bold opacity-60 uppercase mb-1">2021 Turnout</p>
              <p className="text-2xl font-black">81.60%</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl">
              <p className="text-xs font-bold opacity-60 uppercase mb-1">2026 Phase 1</p>
              <p className="text-2xl font-black text-green-400">92.35%</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl">
              <p className="text-xs font-bold opacity-60 uppercase mb-1">Turnout Delta</p>
              <p className="text-2xl font-black text-primary-400">+10.75%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
