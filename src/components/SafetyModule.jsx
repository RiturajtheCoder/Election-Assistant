import React from 'react';
import { ShieldAlert, CheckCircle2, XCircle, PhoneCall, Fingerprint, Info, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const SafetyModule = () => {
  const dos = [
    "Carry your Voter ID (EPIC) or any other ECI-approved photo ID.",
    "Verify your name in the electoral roll before heading to the booth.",
    "Maintain silence and follow the queue system at the polling station.",
    "Cooperate with polling officials for identity verification.",
    "Check the VVPAT slip after pressing the blue button on the EVM."
  ];

  const donts = [
    "Do not carry mobile phones, cameras or any recording devices inside the booth.",
    "Do not display or wear any party symbols or colors near the booth.",
    "Do not accept any gifts, cash, or liquor from anyone.",
    "Do not intimidate or influence other voters.",
    "Do not spread unverified news or rumors about voting or EVMs."
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="card border-l-8 border-l-primary-600">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary-50 dark:bg-primary-900/30 rounded-xl">
                <ShieldAlert className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h4 className="text-xl font-bold dark:text-white">cVIGIL: Report Violations</h4>
                <p className="text-sm text-slate-500">Official ECI tool for reporting code of conduct violations.</p>
              </div>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 mb-6">
              <p className="text-sm dark:text-slate-300 leading-relaxed mb-4">
                Did you witness cash distribution, hate speech, or intimidation? Use cVIGIL to report. The ECI guarantees a 100-minute response time.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl text-sm font-bold">
                  <Download className="w-4 h-4" /> App Store
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold">
                  <Download className="w-4 h-4" /> Play Store
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h5 className="flex items-center gap-2 font-bold text-green-600">
                  <CheckCircle2 className="w-5 h-5" /> Voter Do's
                </h5>
                <ul className="space-y-3">
                  {dos.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="flex items-center gap-2 font-bold text-red-600">
                  <XCircle className="w-5 h-5" /> Voter Don'ts
                </h5>
                <ul className="space-y-3">
                  {donts.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card bg-gradient-to-br from-red-600 to-red-800 text-white border-0">
            <h4 className="text-xl font-bold mb-6 flex items-center gap-3">
              <PhoneCall className="w-6 h-6" /> Emergency Desk
            </h4>
            <div className="space-y-4">
              <div className="p-4 bg-white/10 rounded-xl backdrop-blur-md">
                <p className="text-[10px] uppercase font-bold opacity-70">ECI Helpline</p>
                <p className="text-2xl font-black">1950</p>
              </div>
              <div className="p-4 bg-white/10 rounded-xl backdrop-blur-md">
                <p className="text-[10px] uppercase font-bold opacity-70">CEO WB Office</p>
                <p className="text-lg font-bold">033-2254 4964</p>
              </div>
              <div className="p-4 bg-white/10 rounded-xl backdrop-blur-md">
                <p className="text-[10px] uppercase font-bold opacity-70">Police Control Room</p>
                <p className="text-lg font-bold">100 / 112</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h4 className="font-bold dark:text-white mb-4 flex items-center gap-2">
              <Fingerprint className="w-5 h-5 text-primary-600" /> Voter Rights
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-500 dark:text-slate-400">Right to NOTA: You have the right to not vote for any candidate.</p>
              </div>
              <div className="flex gap-3 items-start">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-500 dark:text-slate-400">Right to Secrecy: Your vote is private and cannot be disclosed.</p>
              </div>
              <div className="flex gap-3 items-start">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-500 dark:text-slate-400">Tendered Vote: If someone already voted in your name, you can cast a tendered vote.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyModule;
