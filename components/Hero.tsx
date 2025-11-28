import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { MapPin, Mail, Github, Phone, ChevronDown, Globe, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate opacity-40 z-0 pointer-events-none"></div>
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[20%] right-[20%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] animate-blob mix-blend-screen"></div>
        <div className="absolute bottom-[20%] left-[20%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-screen"></div>
      </div>

      <div className="container mx-auto px-6 text-center z-10 relative">
        <div className="inline-flex items-center gap-2 p-1.5 px-4 rounded-full bg-slate-800/80 border border-slate-700 backdrop-blur-md text-emerald-400 text-sm font-medium mb-10 animate-fade-in hover:border-emerald-500/50 transition-colors shadow-lg shadow-emerald-900/10">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          Open to New Opportunities
        </div>
        
        <div className="relative inline-block mb-6 animate-slide-up group">
           {/* Floating Globe Icon */}
           <div className="absolute -top-20 left-1/2 -translate-x-1/2 text-slate-700 opacity-20 group-hover:opacity-40 group-hover:text-emerald-500/30 transition-all duration-700 animate-pulse-slow">
             <Globe size={180} strokeWidth={0.5} />
           </div>
           
           <h1 className="relative text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight pb-4">
             <span className="text-slate-100">Sagar</span>
             <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-500"> Rana</span>
             <Sparkles className="inline-block ml-4 text-emerald-400 animate-pulse w-8 h-8 md:w-12 md:h-12 absolute top-4 right-0 md:-right-12" />
          </h1>
        </div>
        
        <h2 className="text-2xl md:text-3xl lg:text-4xl text-slate-400 font-light mb-8 animate-slide-up tracking-wide" style={{ animationDelay: '0.1s' }}>
          Geomatics Engineer <span className="text-emerald-500">&</span> Data Analyst
        </h2>
        
        <p className="max-w-2xl mx-auto text-slate-400 text-lg mb-12 leading-relaxed animate-slide-up bg-slate-900/50 p-4 rounded-2xl border border-slate-800/50 backdrop-blur-sm" style={{ animationDelay: '0.2s' }}>
          {PERSONAL_INFO.bio}
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
           <a 
             href={`mailto:${PERSONAL_INFO.email}`} 
             className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl transition-all shadow-xl shadow-emerald-900/30 font-semibold hover:-translate-y-1 hover:shadow-emerald-500/30 group"
           >
             <Mail size={20} className="group-hover:rotate-12 transition-transform" />
             Contact Me
           </a>
           <a 
             href={`https://${PERSONAL_INFO.github}`} 
             target="_blank" 
             rel="noreferrer" 
             className="flex items-center gap-3 px-8 py-4 bg-slate-800/50 hover:bg-slate-700/80 text-slate-200 border border-slate-700 hover:border-emerald-500/30 rounded-xl transition-all font-semibold hover:-translate-y-1 backdrop-blur-sm group"
           >
             <Github size={20} className="group-hover:rotate-12 transition-transform" />
             GitHub
           </a>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-slate-500 text-sm animate-slide-up font-medium" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-800/30 rounded-full border border-slate-800">
            <MapPin size={16} className="text-emerald-500" />
            {PERSONAL_INFO.location}
          </div>
          <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-800/30 rounded-full border border-slate-800">
            <Phone size={16} className="text-emerald-500" />
            {PERSONAL_INFO.phone}
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-600/50">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;