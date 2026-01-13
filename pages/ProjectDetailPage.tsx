
import React from 'react';
import { CASE_STUDIES } from '../constants';
import { ArrowLeft, CheckCircle2, TrendingUp, Info, ListChecks, Zap } from 'lucide-react';

interface ProjectDetailPageProps {
  id: string;
}

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ id }) => {
  const project = CASE_STUDIES.find(p => p.id === id);

  if (!project) {
    return (
      <div className="pt-32 text-center py-24">
        <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
        <a href="#/projects" className="text-teal-400 hover:underline">Back to Case Studies</a>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Hero Header */}
      <section className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/80 to-slate-950"></div>
        
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl">
              <a href="#/projects" className="inline-flex items-center gap-2 text-teal-400 mb-8 hover:text-white transition-colors group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back to projects
              </a>
              <div className="text-xs font-bold text-teal-400 uppercase tracking-[0.3em] mb-4">{project.category} @ {project.company}</div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">{project.title}</h1>
              {project.singleMessage && (
                <div className="p-6 bg-teal-500/5 border-l-4 border-teal-500 rounded-r-2xl max-w-2xl">
                  <p className="text-xl md:text-2xl text-slate-200 italic font-medium">"{project.singleMessage}"</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Left Column: Narrative */}
            <div className="lg:col-span-8 space-y-24">
              
              {/* Problem Section */}
              <div id="problem" className="scroll-mt-32">
                 <div className="flex items-center gap-4 text-teal-400 mb-8">
                    <div className="p-3 bg-teal-500/10 rounded-xl">
                       <Info className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white uppercase tracking-widest">1. The Problem</h2>
                 </div>
                 <div className="text-xl text-slate-400 leading-relaxed font-light space-y-6">
                    <p>{project.problem}</p>
                 </div>
              </div>

              {/* Solution Section */}
              <div id="solutions" className="scroll-mt-32">
                 <div className="flex items-center gap-4 text-teal-400 mb-8">
                    <div className="p-3 bg-teal-500/10 rounded-xl">
                       <ListChecks className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white uppercase tracking-widest">2. Strategic Analysis</h2>
                 </div>
                 <div className="grid md:grid-cols-2 gap-6 mb-12">
                   {project.solutions.map((sol, idx) => (
                      <div key={idx} className="p-8 bg-slate-900 border border-slate-800 rounded-3xl hover:border-teal-500/20 transition-all">
                        <h4 className="font-bold text-white text-lg mb-4">{sol.label}</h4>
                        <div className="space-y-4">
                           {sol.pros && <div className="text-sm text-emerald-400"><span className="font-bold opacity-60 mr-2">PROS:</span> {sol.pros}</div>}
                           {sol.cons && <div className="text-sm text-rose-400"><span className="font-bold opacity-60 mr-2">CONS:</span> {sol.cons}</div>}
                           {sol.effectiveness && <div className="text-sm text-teal-400"><span className="font-bold opacity-60 mr-2">VALUE:</span> {sol.effectiveness}</div>}
                        </div>
                      </div>
                   ))}
                 </div>
                 <div className="p-10 bg-gradient-to-br from-teal-500/10 to-blue-500/5 border border-teal-500/30 rounded-[2.5rem] relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                       <Zap className="w-24 h-24 text-teal-400" />
                    </div>
                    <h4 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-4">The Chosen Strategy</h4>
                    <p className="text-2xl text-slate-100 font-medium italic leading-relaxed">"{project.choice}"</p>
                 </div>
              </div>

              {/* Execution Section */}
              <div id="execution" className="scroll-mt-32">
                 <div className="flex items-center gap-4 text-teal-400 mb-8">
                    <div className="p-3 bg-teal-500/10 rounded-xl">
                       <TrendingUp className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white uppercase tracking-widest">3. Agile Execution</h2>
                 </div>
                 <div className="space-y-12">
                   {project.workflow.map((step, idx) => (
                      <div key={idx} className="flex gap-8 group">
                         <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-teal-400 font-bold shrink-0 mt-1 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all">
                            0{idx+1}
                         </div>
                         <div className="text-slate-400 pt-2 text-lg">
                           <span className="text-white font-bold block mb-2">{step.split(':')[0]}</span>
                           {step.split(':').slice(1).join(':')}
                         </div>
                      </div>
                   ))}
                 </div>
              </div>

            </div>

            {/* Right Column: Stats & Meta */}
            <div className="lg:col-span-4">
               <div className="sticky top-32 space-y-12">
                  <div className="p-10 bg-slate-900/50 border border-slate-800 rounded-[2.5rem]">
                     <h4 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-8">Impact Metrics</h4>
                     <div className="space-y-8">
                       {project.metrics.map((m, i) => (
                          <div key={i} className="flex flex-col gap-1 border-b border-slate-800 pb-6 last:border-0 last:pb-0">
                             <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{m.label}</span>
                             <span className="text-3xl font-bold text-white">{m.value}</span>
                          </div>
                       ))}
                     </div>
                  </div>

                  <div className="p-10 bg-slate-900/50 border border-slate-800 rounded-[2.5rem]">
                     <h4 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-8">Outcomes</h4>
                     <div className="space-y-4">
                        {project.outcome.map((res, i) => (
                           <div key={i} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                              <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                              {res}
                           </div>
                        ))}
                     </div>
                  </div>

                  <div className="p-10 bg-teal-500/5 border border-teal-500/20 rounded-[2.5rem]">
                     <h4 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-4">Core Lesson</h4>
                     <p className="text-slate-300 italic font-light leading-relaxed">"{project.lessons}"</p>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetailPage;
