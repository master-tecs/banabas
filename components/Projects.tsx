
import React, { useState } from 'react';
import { CASE_STUDIES } from '../constants';
import { CaseStudy } from '../types';
import { Plus, X, ExternalLink, CheckCircle2, MessageSquare, Image as ImageIcon } from 'lucide-react';

const ProjectModal = ({ project, isOpen, onClose }: { project: CaseStudy | null, isOpen: boolean, onClose: () => void }) => {
  if (!project || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6">
      <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-slate-900 border border-slate-800 w-full max-w-5xl max-h-full overflow-y-auto rounded-[2.5rem] shadow-2xl p-0 scrollbar-hide animate-in fade-in zoom-in duration-300">
        
        {/* Modal Hero Image */}
        <div className="relative h-64 md:h-96 w-full">
          <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
          <button onClick={onClose} className="absolute top-8 right-8 p-3 bg-slate-950/50 backdrop-blur-md border border-slate-800 rounded-full transition-colors text-slate-100 hover:bg-teal-500 hover:text-slate-950 shadow-xl">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-8 md:px-14 pb-14 -mt-20 relative z-10">
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-950 border border-slate-800 text-teal-400 text-[10px] font-bold rounded-full tracking-wider uppercase mb-6">
              {project.category} @ {project.company}
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight text-white">{project.title}</h2>
            {project.singleMessage && (
              <div className="mb-8 p-6 bg-teal-500/5 border-l-4 border-teal-500 rounded-r-2xl">
                <div className="text-xs font-bold text-teal-500 uppercase tracking-widest mb-1">The Strategic Insight</div>
                <p className="text-xl text-slate-200 font-medium italic">"{project.singleMessage}"</p>
              </div>
            )}
            <p className="text-lg text-slate-400 leading-relaxed font-light max-w-3xl">{project.shortDesc}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            <div className="md:col-span-2 space-y-14">
              <section>
                <h4 className="text-sm font-bold text-teal-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-teal-500/30"></span> 1. The Initial Problem
                </h4>
                <p className="text-slate-300 leading-relaxed text-lg">{project.problem}</p>
              </section>

              <section>
                <h4 className="text-sm font-bold text-teal-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-teal-500/30"></span> 2. Solutions Considered
                </h4>
                <div className="space-y-4">
                  {project.solutions.map((sol, idx) => (
                    <div key={idx} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 group hover:border-teal-500/20 transition-colors">
                      <div className="font-bold text-slate-100 mb-2">{sol.label}</div>
                      <div className="text-xs grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {sol.pros && <div className="text-emerald-400/90"><span className="font-bold opacity-50 uppercase mr-1">Pros:</span> {sol.pros}</div>}
                        {sol.cons && <div className="text-rose-400/90"><span className="font-bold opacity-50 uppercase mr-1">Cons:</span> {sol.cons}</div>}
                        {sol.scalability && <div className="text-blue-400/90"><span className="font-bold opacity-50 uppercase mr-1">Scalability:</span> {sol.scalability}</div>}
                        {sol.impact && <div className="text-teal-400/90"><span className="font-bold opacity-50 uppercase mr-1">Impact:</span> {sol.impact}</div>}
                        {sol.effectiveness && <div className="text-teal-400/90"><span className="font-bold opacity-50 uppercase mr-1">Effectiveness:</span> {sol.effectiveness}</div>}
                        {sol.friction && <div className="text-orange-400/90"><span className="font-bold opacity-50 uppercase mr-1">User Friction:</span> {sol.friction}</div>}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-6 bg-teal-500/10 border border-teal-500/30 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10 text-teal-500">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <div className="text-xs font-bold text-teal-400 mb-2 uppercase tracking-widest">Chosen Direction</div>
                  <div className="text-slate-100 font-medium">{project.choice}</div>
                </div>
              </section>

              <section>
                <h4 className="text-sm font-bold text-teal-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-teal-500/30"></span> 4. Execution (PM Workflow)
                </h4>
                <div className="grid gap-6">
                  {project.workflow.map((step, idx) => (
                    <div key={idx} className="flex gap-6 items-start group">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold shrink-0 mt-1 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all">
                        {idx+1}
                      </div>
                      <div className="text-slate-400 leading-relaxed pt-2">
                        <span className="text-slate-100 font-bold block mb-1">{step.split(':')[0]}</span>
                        {step.split(':').slice(1).join(':')}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-14">
              <section className="p-8 bg-slate-950 rounded-3xl border border-slate-800">
                <h4 className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-6">3. Targeted Metrics</h4>
                <div className="space-y-4">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="flex flex-col gap-1 py-3 border-b border-slate-900 last:border-0">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{m.label}</span>
                      <span className="text-xl font-bold text-white">{m.value}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="p-8 bg-slate-950 rounded-3xl border border-slate-800">
                <h4 className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-6">5. Outcome</h4>
                <div className="space-y-4">
                  {project.outcome.map((res, idx) => (
                    <div key={idx} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                      <div className="w-2 h-2 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                      {res}
                    </div>
                  ))}
                </div>
              </section>

              <section className="p-8 bg-gradient-to-br from-teal-500/10 to-transparent rounded-3xl border border-teal-500/20">
                <h4 className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-4">6. Lessons Learnt</h4>
                <p className="text-slate-200 italic leading-relaxed font-light">"{project.lessons}"</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);

  return (
    <section id="projects" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-display font-bold mb-4 text-teal-400 uppercase tracking-widest">Selected Work</h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">Case Studies in System ROI</h3>
          </div>
          <p className="max-w-md text-slate-400 text-lg leading-relaxed font-light">
            Data governance and AI operations aren't just technical checkboxes—they are the foundation of B2B scale and operational transparency.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {CASE_STUDIES.map((project) => (
            <div 
              key={project.id} 
              className="group relative bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden hover:border-teal-500/40 transition-all cursor-pointer shadow-2xl hover:shadow-teal-500/10 p-1"
              onClick={() => setSelectedProject(project)}
            >
              <div className="bg-slate-900 rounded-[2.4rem] h-full flex flex-col overflow-hidden">
                {/* Card Thumbnail */}
                <div className="relative h-64 w-full overflow-hidden">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/10 transition-colors"></div>
                  <div className="absolute top-6 left-6 flex flex-col gap-1">
                    <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md border border-slate-800/50 text-[10px] text-slate-300 font-bold uppercase tracking-[0.2em] rounded-full">{project.company}</span>
                  </div>
                </div>

                <div className="p-10 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-teal-400 font-bold text-sm tracking-widest uppercase">{project.category}</span>
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-teal-400 group-hover:bg-teal-500/10 transition-all">
                      <Plus className="w-5 h-5" />
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-display font-bold mb-6 group-hover:text-teal-400 transition-colors leading-tight">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-400 leading-relaxed mb-auto line-clamp-3 italic font-light">
                    "{project.singleMessage || project.shortDesc}"
                  </p>

                  <div className="grid grid-cols-2 gap-8 pt-10 border-t border-slate-800 mt-10">
                    {project.metrics.slice(0, 2).map((m, i) => (
                      <div key={i} className="flex flex-col">
                        <span className="text-[10px] text-slate-600 uppercase font-bold tracking-widest mb-1">{m.label}</span>
                        <span className="text-xl font-bold text-slate-100">{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};

export default Projects;
