import React, { useState } from 'react';
import { Search, MapPin, AlertCircle, TrendingUp, TrendingDown, BookOpen, User, Briefcase } from 'lucide-react';
import { constituencies, candidates } from '../data/election_data';
import { motion, AnimatePresence } from 'framer-motion';

const ConstituencySearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedConst, setSelectedConst] = useState(null);

  const filteredConsts = constituencies.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.district.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 10);

  const handleSelect = (c) => {
    console.log("Constituency selected:", c.name);
    setSelectedConst(c);
    setSearchTerm('');
  };

  const candidateList = selectedConst ? candidates[selectedConst.name] || [] : [];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10 text-center">
        <h3 className="text-2xl font-bold dark:text-white mb-2">Constituency Intelligence</h3>
        <p className="text-slate-500 dark:text-slate-400">Search for your constituency to see complete candidate background data.</p>
      </div>

      <div className="relative max-w-xl mx-auto mb-12">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-4 py-4 glass rounded-2xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none dark:text-white transition-all shadow-xl"
          placeholder="Search by constituency or district (e.g., Bhabanipur)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <AnimatePresence>
          {searchTerm && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute z-50 w-full mt-2 glass rounded-2xl shadow-2xl border border-white/10 dark:border-slate-700 overflow-hidden"
            >
              {filteredConsts.length > 0 ? (
                filteredConsts.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(c)}
                    className="w-full text-left px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-bold dark:text-white group-hover:text-primary-600 transition-colors">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.district} District</p>
                    </div>
                    <MapPin className="w-4 h-4 text-slate-300 group-hover:text-primary-600 transition-colors" />
                  </button>
                ))
              ) : (
                <div className="px-6 py-8 text-center text-slate-500">No matching constituency found.</div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {selectedConst ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 p-8 glass rounded-3xl border-l-8 border-l-primary-600">
            <div>
              <p className="text-xs font-bold text-primary-600 uppercase tracking-[0.2em] mb-2">Selected Constituency</p>
              <h4 className="text-4xl font-black dark:text-white">{selectedConst.name}</h4>
              <p className="text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {selectedConst.district} District • 2026 Assembly Elections
              </p>
            </div>
            <div className="flex gap-4">
              <div className="text-center px-6 py-3 glass rounded-2xl">
                <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Total Candidates</p>
                <p className="text-2xl font-black dark:text-white">{candidateList.length || 'Data Pending'}</p>
              </div>
              <div className="text-center px-6 py-3 glass rounded-2xl">
                <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Voter Turnout</p>
                <p className="text-2xl font-black text-secondary-600">--%</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {candidateList.map((can, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="card relative overflow-hidden group"
              >
                <div className={`absolute top-0 right-0 p-4 font-black text-4xl opacity-5 dark:opacity-10 pointer-events-none transition-transform group-hover:scale-125 ${
                  can.party === 'TMC' ? 'text-green-600' : can.party === 'BJP' ? 'text-orange-600' : 'text-blue-600'
                }`}>
                  {can.party}
                </div>

                <div className="flex items-start gap-6 mb-6">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 border-2 ${
                    can.party === 'TMC' ? 'border-green-100 bg-green-50 dark:bg-green-900/20' : 
                    can.party === 'BJP' ? 'border-orange-100 bg-orange-50 dark:bg-orange-900/20' : 
                    'border-blue-100 bg-blue-50 dark:bg-blue-900/20'
                  }`}>
                    <User className={`w-10 h-10 ${
                      can.party === 'TMC' ? 'text-green-600' : can.party === 'BJP' ? 'text-orange-600' : 'text-blue-600'
                    }`} />
                  </div>
                  <div>
                    <h5 className="text-xl font-bold dark:text-white mb-1">{can.name}</h5>
                    <div className="flex flex-wrap gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        can.party === 'TMC' ? 'bg-green-600 text-white' : 
                        can.party === 'BJP' ? 'bg-orange-600 text-white' : 
                        'bg-blue-600 text-white'
                      }`}>
                        {can.party}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold uppercase text-slate-500">
                        Age: {can.age}
                      </span>
                      {can.criminal === 'Yes' && (
                        <span className="px-2 py-0.5 rounded bg-red-100 text-red-600 text-[10px] font-bold uppercase flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> Criminal Cases
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp className="w-3 h-3 text-green-500" />
                      <p className="text-[10px] uppercase font-bold text-slate-400">Total Assets</p>
                    </div>
                    <p className={`font-bold ${can.assets.includes('Crore') ? 'text-red-600' : 'dark:text-white'}`}>
                      {can.assets}
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingDown className="w-3 h-3 text-red-500" />
                      <p className="text-[10px] uppercase font-bold text-slate-400">Liabilities</p>
                    </div>
                    <p className="font-bold dark:text-white">{can.liabilities}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Education: <span className="font-medium text-slate-900 dark:text-slate-200">{can.education}</span></span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <Briefcase className="w-4 h-4 shrink-0" />
                    <span>Occupation: <span className="font-medium text-slate-900 dark:text-slate-200">{can.occupation}</span></span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      can.riskScore === 'Low' ? 'bg-green-500' : can.riskScore === 'Medium' ? 'bg-amber-500' : 'bg-red-500'
                    }`}></div>
                    <p className="text-xs font-bold text-slate-500">Risk Profile: <span className="text-slate-900 dark:text-slate-200">{can.riskScore}</span></p>
                  </div>
                  <button className="text-xs font-bold text-primary-600 hover:underline">Full Disclosure (ADR)</button>
                </div>
              </motion.div>
            ))}
          </div>

          {candidateList.length === 0 && (
            <div className="p-20 text-center glass rounded-3xl">
              <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-10 h-10 text-slate-400" />
              </div>
              <h5 className="text-xl font-bold dark:text-white mb-2">Official Data Pending</h5>
              <p className="text-slate-500 max-w-md mx-auto">
                Candidates for {selectedConst.name} are being verified by the ECI. Check back soon for the verified list.
              </p>
            </div>
          )}
        </motion.div>
      ) : (
        <div className="p-20 text-center glass rounded-3xl border-dashed border-2 border-slate-200 dark:border-slate-800">
          <MapPin className="w-16 h-16 text-slate-200 dark:text-slate-800 mx-auto mb-6" />
          <h5 className="text-xl font-bold text-slate-400">Select a constituency to view detailed intelligence.</h5>
        </div>
      )}
    </div>
  );
};

export default ConstituencySearch;
