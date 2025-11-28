import React from 'react';
import { PROJECTS } from '../constants';
import { Folder, ExternalLink, Tag, ArrowUpRight, Github } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-900 bg-grid-slate relative">
      <div className="absolute inset-0 bg-slate-900/90 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
           <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">Featured Projects</h2>
           <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Showcasing expertise in Geospatial AI, Deep Learning, and Web GIS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className="group relative bg-slate-800/40 rounded-3xl border border-slate-700/50 overflow-hidden hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-900/10 flex flex-col backdrop-blur-sm">
              
              {/* Card Gradient Top Border */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${idx % 2 === 0 ? 'from-emerald-500 to-teal-500' : 'from-blue-500 to-indigo-500'} opacity-80 group-hover:opacity-100 group-hover:h-2 transition-all`}></div>
              
              <div className="p-8 flex-1 flex flex-col relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="p-3.5 bg-slate-800 rounded-2xl text-emerald-500 group-hover:text-emerald-400 group-hover:scale-110 transition-all shadow-inner border border-slate-700/50">
                    <Folder size={28} />
                  </div>
                  {project.link ? (
                    <a 
                      href={`https://${project.link}`} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="p-2.5 text-slate-500 hover:text-white hover:bg-emerald-600 rounded-xl transition-all duration-300"
                      title="View Project"
                    >
                      <ExternalLink size={20} />
                    </a>
                  ) : (
                    <div className="p-2.5 text-slate-700 cursor-not-allowed">
                       <Github size={20} />
                    </div>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-slate-100 mb-4 group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                  {project.title}
                  {project.link && <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 text-emerald-500" />}
                </h3>
                
                <p className="text-slate-400 text-[15px] leading-7 mb-8 flex-1 border-b border-slate-700/50 pb-8 border-dashed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-slate-900/50 text-slate-300 rounded-lg border border-slate-700/50 group-hover:border-slate-600 transition-colors">
                      <Tag size={10} className={idx % 2 === 0 ? 'text-emerald-500' : 'text-blue-500'} /> {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Background Glow Effect on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;