import React from 'react';
import { motion } from 'framer-motion';
import { districts } from '../data/election_data';
import { LayoutGrid, BarChart3, Users, CheckCircle2, AlertTriangle } from 'lucide-react';

const DistrictDashboard = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="p-6 glass rounded-2xl border-b-4 border-b-blue-500">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
              <LayoutGrid className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">WB STATE</span>
          </div>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Districts</p>
          <h4 className="text-3xl font-black dark:text-white">21</h4>
        </div>

        <div className="p-6 glass rounded-2xl border-b-4 border-b-purple-500">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-xl">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">ELECTION</span>
          </div>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Seats</p>
          <h4 className="text-3xl font-black dark:text-white">294</h4>
        </div>

        <div className="p-6 glass rounded-2xl border-b-4 border-b-green-500">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-xl">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">COMPLETED</span>
          </div>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Voted Seats</p>
          <h4 className="text-3xl font-black dark:text-white">294</h4>
        </div>

        <div className="p-6 glass rounded-2xl border-b-4 border-b-amber-500">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-amber-50 dark:bg-amber-900/30 rounded-xl">
              <BarChart3 className="w-6 h-6 text-amber-600" />
            </div>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">LIVE</span>
          </div>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Avg Turnout</p>
          <h4 className="text-3xl font-black dark:text-white">91.95%</h4>
        </div>
      </div>

      <div className="mb-10 flex items-center justify-between">
        <h3 className="text-2xl font-bold dark:text-white">District-wise Performance</h3>
        <div className="flex gap-2">
          <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
            <div className="w-2 h-2 rounded-full bg-green-500"></div> High Turnout
          </span>
          <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500 ml-4">
            <div className="w-2 h-2 rounded-full bg-amber-500"></div> Mid Turnout
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {districts.map((district, idx) => (
          <motion.div
            key={district.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="card hover:border-primary-500/30"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h5 className="text-lg font-bold dark:text-white">{district.name}</h5>
                <p className="text-xs text-slate-500">{district.seats} Assembly Seats</p>
              </div>
              <div className={`p-2 rounded-lg ${parseFloat(district.turnout) > 90 ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                <p className="text-sm font-black">{district.turnout}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                <div 
                  className={`h-full rounded-full ${parseFloat(district.turnout) > 90 ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]' : 'bg-amber-500'}`}
                  style={{ width: district.turnout }}
                ></div>
              </div>

              {district.alert && (
                <div className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-900/30">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <p className="text-[10px] font-bold text-red-700 dark:text-red-400 uppercase leading-tight">
                    {district.alert}
                  </p>
                </div>
              )}

              <div className="flex justify-between items-center pt-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status: {district.status}</span>
                <button className="text-[10px] font-bold text-primary-600 uppercase tracking-widest hover:underline">View Detailed Stats</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DistrictDashboard;
