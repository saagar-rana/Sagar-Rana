import React from 'react';
import { SKILLS } from '../constants';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { Cpu, Globe, Terminal, Layers, Database } from 'lucide-react';

const Skills: React.FC = () => {
  const data = SKILLS.map(cat => ({
    name: cat.category,
    count: cat.items.length,
    items: cat.items
  }));

  const getIcon = (category: string) => {
    if (category.includes('Languages')) return <Terminal size={22} />;
    if (category.includes('Frameworks')) return <Cpu size={22} />;
    if (category.includes('Platform')) return <Database size={22} />;
    return <Globe size={22} />;
  };

  return (
    <section id="skills" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-slate-800 pb-8">
           <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-slate-100 mb-4">Technical Proficiency</h2>
            <p className="text-slate-400 text-lg">A comprehensive toolkit for spatial analysis, AI development, and data visualization.</p>
           </div>
           <div className="hidden md:block text-right">
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 font-bold text-6xl">{SKILLS.reduce((acc, curr) => acc + curr.items.length, 0)}<span className="text-4xl">+</span></span>
             <span className="text-slate-500 text-sm block font-medium uppercase tracking-wider mt-2">Total Technologies</span>
           </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* List View */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SKILLS.map((category, idx) => (
              <div key={idx} className="bg-slate-900/50 rounded-2xl border border-slate-800 p-8 hover:border-emerald-500/30 transition-all hover:shadow-lg hover:shadow-emerald-900/10 group backdrop-blur-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-colors text-slate-400">
                    {getIcon(category.category)}
                  </div>
                  <h3 className="font-bold text-lg text-slate-200 group-hover:text-white">{category.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill, sIdx) => (
                    <span key={sIdx} className="px-3.5 py-1.5 bg-slate-950 rounded-lg text-[13px] font-medium text-slate-400 border border-slate-800 group-hover:border-slate-700 group-hover:text-slate-300 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Chart View */}
          <div className="lg:col-span-5 flex flex-col h-full">
            <div className="flex-1 bg-slate-900 rounded-3xl p-8 border border-slate-800 relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl"></div>
               <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl"></div>
               
               <h3 className="text-slate-200 font-bold text-xl mb-8 flex items-center gap-3 relative z-10">
                 <div className="w-2 h-8 rounded-full bg-gradient-to-b from-emerald-500 to-teal-500"></div>
                 Skill Distribution
               </h3>
               
               <div className="h-[350px] w-full relative z-10">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#1e293b" />
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="name" 
                        type="category" 
                        width={100} 
                        tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 600}} 
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                          borderColor: '#334155', 
                          color: '#f1f5f9',
                          borderRadius: '12px',
                          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                          padding: '12px'
                        }}
                        cursor={{fill: 'rgba(255,255,255,0.03)'}}
                      />
                      <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={32}>
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#10b981' : '#3b82f6'} fillOpacity={0.9} />
                        ))}
                      </Bar>
                    </BarChart>
                 </ResponsiveContainer>
               </div>
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 rounded-2xl border border-slate-800/50 text-center backdrop-blur-sm">
               <p className="text-slate-400 font-medium">
                 Focusing on intersection of <span className="text-emerald-400 font-bold">Spatial Intelligence</span> and <span className="text-blue-400 font-bold">Deep Learning</span>.
               </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;