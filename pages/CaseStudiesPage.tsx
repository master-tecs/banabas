
import React, { useState } from 'react';
import { CASE_STUDIES } from '../constants';
import { ArrowRight, Filter, Layers } from 'lucide-react';

const CaseStudiesPage: React.FC = () => {
  const categories = ['All', 'AI Ops', 'MasterData', 'Product Strategy'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? CASE_STUDIES 
    : CASE_STUDIES.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-24 animate-in fade-in duration-700">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-8">Selected <span className="text-teal-400">Works.</span></h1>
          <p className="text-xl text-slate-400 font-light leading-relaxed">
            Detailed explorations of how I solve complex organizational bottlenecks through technical systems and product strategy.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-12 pb-12 border-b border-slate-900">
          <div className="flex items-center gap-2 text-slate-500 mr-4">
            <Filter className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Filter By:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all border ${
                activeCategory === cat 
                  ? 'bg-teal-500 border-teal-500 text-slate-950' 
                  : 'bg-transparent border-slate-800 text-slate-400 hover:border-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {filteredProjects.map((project) => (
            <a 
              key={project.id} 
              href={`#/projects/${project.id}`}
              className="group block relative bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden hover:border-teal-500/40 transition-all p-1"
            >
              <div className="bg-slate-900 rounded-[2.4rem] h-full flex flex-col overflow-hidden">
                <div className="relative h-72 md:h-80 w-full overflow-hidden">
                   <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                   <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors" />
                   <div className="absolute top-8 left-8">
                     <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md border border-slate-800 text-[10px] text-teal-400 font-bold uppercase tracking-widest rounded-full">{project.category}</span>
                   </div>
                </div>
                <div className="p-10 flex flex-col flex-grow">
                   <div className="flex justify-between items-center mb-6">
                      <span className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">{project.company}</span>
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                   </div>
                   <h3 className="text-3xl font-display font-bold text-white mb-6 group-hover:text-teal-400 transition-colors leading-tight">{project.title}</h3>
                   <p className="text-slate-400 text-lg font-light italic mb-8">"{project.singleMessage || project.shortDesc}"</p>
                   
                   <div className="mt-auto pt-8 border-t border-slate-800 grid grid-cols-2 gap-4">
                      {project.metrics.slice(0, 2).map((m, i) => (
                        <div key={i}>
                          <div className="text-[10px] text-slate-600 uppercase font-bold tracking-widest">{m.label}</div>
                          <div className="text-lg font-bold text-white">{m.value}</div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-24 text-center">
             <Layers className="w-16 h-16 text-slate-800 mx-auto mb-6 opacity-50" />
             <p className="text-slate-500 italic">No projects found in this category yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CaseStudiesPage;
