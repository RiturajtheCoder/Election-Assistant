import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Navigation, Info, ExternalLink } from 'lucide-react';

const PollingBooth = () => {
  const [epic, setEpic] = useState('');
  const [searching, setSearching] = useState(false);
  const [boothInfo, setBoothInfo] = useState(null);

  const handleSearch = () => {
    if (!epic) return;
    setSearching(true);
    // Simulate API call to CEO West Bengal
    setTimeout(() => {
      setBoothInfo({
        name: "Bethune Collegiate School",
        room: "Room No. 3",
        address: "181, Bidhan Sarani, Simla, Kolkata, West Bengal 700006",
        constituency: "Shyampukur",
        district: "Kolkata",
        blo: "Amitava Das (+91 98300 XXXXX)",
        location: { lat: 22.5855, lng: 88.3644 }
      });
      setSearching(false);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10 text-center">
        <h3 className="text-2xl font-bold dark:text-white mb-2">Polling Assistance</h3>
        <p className="text-slate-500 dark:text-slate-400">Locate your nearest polling station and get your booth details.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="card">
            <h4 className="text-lg font-bold dark:text-white mb-4">Search by Voter ID (EPIC)</h4>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={epic}
                  onChange={(e) => setEpic(e.target.value.toUpperCase())}
                  placeholder="Enter EPIC Number (e.g., WBN1234567)"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none dark:text-white"
                />
              </div>
              <button 
                onClick={handleSearch}
                disabled={searching}
                className="btn-primary py-3 px-6 text-sm flex items-center gap-2"
              >
                {searching ? 'Searching...' : 'Search'}
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-3 uppercase font-bold tracking-wider">
              Data sourced from CEO West Bengal SIR 2025 roll.
            </p>
          </div>

          <AnimatePresence>
            {boothInfo && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="card border-l-8 border-l-secondary-600"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-xs font-bold text-secondary-600 uppercase tracking-widest mb-1">Your Assigned Booth</p>
                    <h5 className="text-xl font-bold dark:text-white">{boothInfo.name}</h5>
                    <p className="text-sm text-slate-500">{boothInfo.room}</p>
                  </div>
                  <div className="p-3 bg-secondary-50 dark:bg-secondary-900/30 rounded-xl">
                    <MapPin className="w-6 h-6 text-secondary-600" />
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex gap-3 items-start">
                    <Navigation className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    <p className="text-sm dark:text-slate-300">{boothInfo.address}</p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Info className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold dark:text-slate-400">Constituency: <span className="text-slate-900 dark:text-slate-100">{boothInfo.constituency}</span></p>
                      <p className="text-xs font-bold dark:text-slate-400 mt-1">District: <span className="text-slate-900 dark:text-slate-100">{boothInfo.district}</span></p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Booth Level Officer (BLO)</p>
                    <p className="text-sm font-bold dark:text-white">{boothInfo.blo}</p>
                  </div>
                  <button className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm">
                    <PhoneCall className="w-4 h-4 text-primary-600" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!boothInfo && !searching && (
            <div className="p-8 glass rounded-2xl border-dashed border-2 border-slate-200 dark:border-slate-800 text-center">
              <p className="text-slate-400 text-sm">Enter your Voter ID to see assigned booth details and location map.</p>
            </div>
          )}
        </div>

        <div className="card p-0 overflow-hidden relative min-h-[400px] flex flex-col">
          <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
             {/* This would be the Google Maps container */}
             <div className="text-center p-12">
               <div className="w-16 h-16 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                 <MapPin className="w-8 h-8 text-primary-600" />
               </div>
               <h5 className="font-bold dark:text-white mb-2">Interactive Map</h5>
               <p className="text-xs text-slate-500 max-w-xs mx-auto">
                 {boothInfo ? `Showing location for ${boothInfo.name}` : "Map will load after searching for EPIC number or selecting constituency."}
               </p>
               {boothInfo && (
                 <button className="mt-6 flex items-center gap-2 mx-auto px-4 py-2 bg-white dark:bg-slate-700 rounded-lg text-xs font-bold shadow-sm hover:shadow-md transition-all">
                   <ExternalLink className="w-3 h-3" /> Open in Google Maps
                 </button>
               )}
             </div>
          </div>
          
          <div className="mt-auto p-4 glass z-10 border-t border-white/10">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-slate-400 uppercase">Accessibility Features</span>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[8px] font-black rounded uppercase">Wheelchair</span>
                <span className="px-2 py-1 bg-purple-50 text-purple-600 text-[8px] font-black rounded uppercase">Braille EVM</span>
                <span className="px-2 py-1 bg-amber-50 text-amber-600 text-[8px] font-black rounded uppercase">Priority Queue</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PhoneCall = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
);

const AnimatePresence = ({ children }) => <>{children}</>; // Simplified for now since framer-motion is used in children

export default PollingBooth;
