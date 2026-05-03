import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Bot, Loader2, ClipboardCheck, MapPin, Calendar } from 'lucide-react';
import { constituencies } from '../data/election_data';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Namaste! I'm your WB Election AI Assistant. How can I help you today? Please tell me your age and district to get personalized guidance." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const processResponse = (userInput) => {
    const text = userInput.toLowerCase();
    let response = "";
    
    if (text.includes('registration') || text.includes('register')) {
      response = "To register, visit the NVSP portal or use the Voter Helpline App. You'll need an Age Proof (Birth Certificate/10th Certificate) and Address Proof (Aadhaar/Electricity Bill). Would you like the direct link?";
    } else if (text.includes('18') || text.includes('under 18')) {
      response = "If you are under 18, you are not eligible to vote yet, but you can pre-register if you are 17+ so that you get your card as soon as you turn 18!";
    } else if (text.includes('documents')) {
      response = "Required documents: 1. Passport size photo, 2. Identity proof (Aadhaar/PAN), 3. Address proof. For first-time voters, age proof is mandatory.";
    } else if (text.includes('booth') || text.includes('where to vote')) {
      response = "You can find your polling booth on the 'Polling Assistance' tab or by searching your EPIC number on the CEO West Bengal website. Would you like me to guide you through the process?";
    } else if (text.includes('hello') || text.includes('hi')) {
      response = "Hello! I can help you with voter registration, candidate details, polling booth locations, and election rules. What's on your mind?";
    } else {
      response = "That's a great question. I can provide detailed info on " + text + ". For specific data, you can also check our Constituencies and Districts dashboards. Is there anything else about the 2026 elections you'd like to know?";
    }
    
    return response;
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const botMsg = { role: 'bot', text: processResponse(input) };
      setMessages(prev => [...prev, botMsg]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card h-[600px] flex flex-col p-0 overflow-hidden border-0 shadow-2xl">
        <div className="p-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold">Civic Intelligence Bot</p>
              <p className="text-[10px] opacity-80 uppercase tracking-tighter">Powered by Gemini AI</p>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase">System Active</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
          {messages.map((msg, i) => (
            <motion.div
              initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={i}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-primary-600' : 'bg-white dark:bg-slate-800 shadow-sm'
                }`}>
                  {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-secondary-600" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                  ? 'bg-primary-600 text-white rounded-tr-none' 
                  : 'bg-white dark:bg-slate-800 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-slate-700 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm">
                  <Bot className="w-5 h-5 text-secondary-600" />
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-secondary-600" />
                  <span className="text-sm text-slate-400">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700">
          <div className="flex gap-2 mb-3">
            {['Registration Guide', 'Required Documents', 'My Booth', 'Criminal Records'].map(chip => (
              <button 
                key={chip}
                onClick={() => setInput(chip)}
                className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything about the WB 2026 Election..."
              className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="p-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="p-4 glass rounded-xl flex items-center gap-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
            <ClipboardCheck className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase">Step 1</p>
            <p className="font-bold text-sm dark:text-white">Register to Vote</p>
          </div>
        </div>
        <div className="p-4 glass rounded-xl flex items-center gap-4">
          <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
            <MapPin className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase">Step 2</p>
            <p className="font-bold text-sm dark:text-white">Find Your Booth</p>
          </div>
        </div>
        <div className="p-4 glass rounded-xl flex items-center gap-4">
          <div className="p-3 bg-amber-50 dark:bg-amber-900/30 rounded-lg">
            <Calendar className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase">Step 3</p>
            <p className="font-bold text-sm dark:text-white">Vote on Election Day</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
