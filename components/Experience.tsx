import React from 'react';
import { EXPERIENCE, EDUCATION } from '../constants';
import { Briefcase, GraduationCap, Calendar, MapPin, Building2 } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-slate-900 to-transparent pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-500 inline-block mb-4">
            Professional Journey
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_380px] gap-16">
          
          {/* Work Experience */}
          <div>
            <h3 className="flex items-center gap-4 text-2xl font-bold text-slate-100 mb-12">
              <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                <Briefcase className="text-emerald-500" size={28} />
              </div>
              Work History
            </h3>
            
            <div className="relative pl-6">
              {/* Continuous Gradient Timeline Line */}
              <div className="absolute left-[23px] top-4 bottom-4 w-1 bg-gradient-to-b from-emerald-500 via-teal-500/30 to-slate-800 rounded-full"></div>

              <div className="space-y-16">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.id} className="relative pl-12 group">
                    {/* Glowing Timeline Node */}
                    <div className="absolute left-[14px] top-6 w-5 h-5 rounded-full bg-slate-950 border-4 border-emerald-500 z-10 group-hover:scale-125 group-hover:border-emerald-400 transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                    
                    <div className="bg-slate-900/60 p-8 rounded-3xl border border-slate-800 hover:border-emerald-500/30 hover:bg-slate-800/80 transition-all duration-300 backdrop-blur-sm relative overflow-hidden group-hover:shadow-2xl group-hover:shadow-emerald-900/10">
                      
                      {/* Card Shine Effect */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-500/10 transition-colors"></div>

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 relative z-10">
                        <div>
                           <h4 className="text-2xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors mb-2">{exp.role}</h4>
                           <div className="flex items-center gap-2 text-lg text-emerald-500/90 font-medium">
                             <Building2 size={18} />
                             {exp.company}
                           </div>
                        </div>
                        <div className="flex flex-col items-start sm:items-end mt-4 sm:mt-0 gap-2">
                          <span className="text-sm font-semibold text-blue-200/80 font-mono bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/20">
                            {exp.period}
                          </span>
                          {exp.location && (
                            <span className="text-xs text-slate-500 flex items-center gap-1.5">
                              <MapPin size={12} /> {exp.location}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <ul className="space-y-4">
                        {exp.description.map((desc, i) => (
                          <li key={i} className="text-slate-400 text-[15px] leading-relaxed flex gap-4 items-start group/item">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover/item:bg-emerald-400 group-hover/item:shadow-[0_0_8px_rgba(16,185,129,0.8)] transition-all flex-shrink-0"></span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education - Sticky Sidebar */}
          <div className="lg:sticky lg:top-24 h-fit">
            <h3 className="flex items-center gap-4 text-2xl font-bold text-slate-100 mb-10">
              <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                <GraduationCap className="text-blue-500" size={28} />
              </div>
              Education
            </h3>
            
            <div className="space-y-8">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative group bg-slate-900/40 backdrop-blur-md p-8 rounded-3xl border border-slate-700/50 hover:border-blue-500/40 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10 overflow-hidden">
                   {/* Decorative corner gradient */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-600/10 to-transparent rounded-bl-[60px] opacity-60 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="relative z-10">
                    <h4 className="text-lg font-bold text-slate-100 mb-2 leading-tight group-hover:text-blue-400 transition-colors">{edu.institution}</h4>
                    <div className="text-blue-400/90 font-medium mb-4 text-sm">{edu.degree}</div>
                    
                    <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-700/50 pt-4 mb-4">
                      <span className="flex items-center gap-1.5 font-mono"><Calendar size={12}/> {edu.period}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={12}/> {edu.location}</span>
                    </div>
                    
                    {edu.details && (
                      <div className="text-sm text-slate-400 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 italic">
                        "{edu.details}"
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;