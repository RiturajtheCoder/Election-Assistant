import React from 'react';
import { ShieldCheck, Mail, Phone, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 bg-white dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-white w-5 h-5" />
              </div>
              <h1 className="font-bold text-lg dark:text-white">WB Election Assistant</h1>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              Empowering voters with real-time data, transparency, and AI-driven civic intelligence for a stronger democracy in West Bengal.
            </p>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                <Phone className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div>
            <h5 className="font-bold dark:text-white mb-6 uppercase text-xs tracking-widest">Resources</h5>
            <ul className="space-y-4">
              <li><a href="https://voters.eci.gov.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors flex items-center gap-2">Voter Registration <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="https://electorallookup.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors flex items-center gap-2">Check Name in Roll <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="https://voters.eci.gov.in/download-epic" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors flex items-center gap-2">Download Voter ID <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="https://results.eci.gov.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors flex items-center gap-2">ECI Results Portal <ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold dark:text-white mb-6 uppercase text-xs tracking-widest">Transparency</h5>
            <ul className="space-y-4">
              <li><a href="https://www.myneta.info/" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">MyNeta Analysis</a></li>
              <li><a href="https://adrindia.org/" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Candidate Assets</a></li>
              <li><a href="https://cvigil.eci.gov.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Criminal Records</a></li>
              <li><a href="https://ceowestbengal.wb.gov.in/Statistics" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Polling Statistics</a></li>
            </ul>
          </div>

          <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
            <h5 className="font-bold dark:text-white mb-4 text-sm">Newsletter</h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Get real-time election results alerts.</p>
            <div className="flex gap-2">
              <input type="text" placeholder="Email" className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary-500" />
              <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-xs font-bold">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
            © 2026 WEST BENGAL ELECTION ASSISTANT. PROUDLY DEVELOPED FOR CITIZENS.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[10px] uppercase font-bold text-slate-400 tracking-widest hover:text-primary-600">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase font-bold text-slate-400 tracking-widest hover:text-primary-600">ECI Guidelines</a>
            <a href="#" className="text-[10px] uppercase font-bold text-slate-400 tracking-widest hover:text-primary-600">Feedback</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
