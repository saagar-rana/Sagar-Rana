import React from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ChatBot from './components/ChatBot';
import { Github, Mail } from 'lucide-react';
import { PERSONAL_INFO } from './constants';

function App() {
  return (
    <div className="bg-slate-900 min-h-screen text-slate-200 font-sans selection:bg-emerald-500/30">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-40 supports-[backdrop-filter]:bg-slate-900/60">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
            SR.
          </span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#experience" className="hover:text-emerald-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-emerald-400 transition-colors">Skills</a>
          </div>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="px-5 py-2 text-xs font-bold bg-slate-800 hover:bg-emerald-600 hover:text-white border border-slate-700 hover:border-emerald-500 rounded-full transition-all duration-300">
            Contact Me
          </a>
        </div>
      </nav>

      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-slate-900 relative">
        <div className="absolute inset-0 bg-grid-slate opacity-20 pointer-events-none"></div>
        <div className="container mx-auto px-6 flex flex-col items-center relative z-10">
          <h2 className="text-2xl font-bold text-slate-100 mb-6 tracking-tight">{PERSONAL_INFO.name}</h2>
          <div className="flex gap-6 mb-8">
            <a 
              href={`https://${PERSONAL_INFO.github}`} 
              target="_blank" 
              rel="noreferrer" 
              className="p-3 bg-slate-900 rounded-full text-slate-500 hover:text-white hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github size={24} />
            </a>
            <a 
              href={`mailto:${PERSONAL_INFO.email}`} 
              className="p-3 bg-slate-900 rounded-full text-slate-500 hover:text-white hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300"
              aria-label="Email Me"
            >
              <Mail size={24} />
            </a>
          </div>
          <p className="text-slate-600 text-sm text-center">
            © {new Date().getFullYear()} Sagar Rana. Built with React, Tailwind & Gemini AI.
          </p>
        </div>
      </footer>

      {/* AI Assistant */}
      <ChatBot />
    </div>
  );
}

export default App;