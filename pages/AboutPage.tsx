
import React from 'react';
import { Briefcase, GraduationCap, MapPin, Award, ArrowRight } from 'lucide-react';
import { SKILL_GROUPS } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 animate-in slide-in-from-bottom-4 duration-700">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="grid lg:grid-cols-12 gap-16 mb-24 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-8">
              A Specialist <br /> 
              <span className="text-teal-400">At the Intersection.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed mb-8">
              I am Barnabas Michael, a Product & AI Operations professional focused on bridging the gap between technical configuration and commercial B2B growth.
            </p>
            <div className="flex flex-wrap gap-6 text-slate-500 text-sm font-bold uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-500" />
                Paris, France
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-teal-500" />
                PMP Certified
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 group">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop" 
                alt="Barnabas Michael Professional" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Detailed Bio Grid */}
        <div className="grid md:grid-cols-3 gap-16 mb-24">
          <div className="md:col-span-2 space-y-8">
            <h2 className="text-3xl font-display font-bold text-white">The Journey</h2>
            <div className="prose prose-invert max-w-none space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                My professional evolution from <span className="text-white font-medium">Business Engineering</span> into <span className="text-white font-medium">Product Management</span> was driven by a single observation: great technical systems fail if they aren't aligned with user needs and commercial reality.
              </p>
              <p>
                At <span className="text-teal-400 font-medium">Reckitt</span>, I spearheaded the "Clean Core" initiative. It wasn't just about data cleanup—it was about creating a <span className="italic">Productized Governance</span> model for 500+ health product SKUs. I turned SAP configuration into a business value-add that reduced shipping errors and launch delays.
              </p>
              <p>
                In the AI space, working with <span className="text-teal-400 font-medium">TBM Systems</span>, I scaled compliance operations by fine-tuning models to handle rigorous medical networking standards. This reinforced my belief that AI operations are the next frontier of high-stakes product management.
              </p>
            </div>
          </div>
          <div className="space-y-12">
            <div>
              <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-6">Experience</h3>
              <div className="space-y-6">
                <div className="border-l-2 border-teal-500 pl-4 py-1">
                  <div className="font-bold text-white">Product & AI Ops</div>
                  <div className="text-sm text-slate-500">TBM Systems • 2023 - Present</div>
                </div>
                <div className="border-l-2 border-slate-800 pl-4 py-1">
                  <div className="font-bold text-white">MasterData Specialist</div>
                  <div className="text-sm text-slate-500">Reckitt • 2022 - 2023</div>
                </div>
                <div className="border-l-2 border-slate-800 pl-4 py-1">
                  <div className="font-bold text-white">Business Engineer</div>
                  <div className="text-sm text-slate-500">Strategic Consulting • 2020 - 2022</div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-6">Education</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                   <GraduationCap className="w-5 h-5 text-teal-400 shrink-0" />
                   <div>
                      <div className="text-sm font-bold text-white">M.Sc. Business Engineering</div>
                      <div className="text-xs text-slate-500 italic text-teal-400">High Distinction</div>
                   </div>
                </div>
                <div className="flex gap-4">
                   <Award className="w-5 h-5 text-teal-400 shrink-0" />
                   <div>
                      <div className="text-sm font-bold text-white">PMP Certification</div>
                      <div className="text-xs text-slate-500">Project Management Institute</div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Deep Dive */}
        <div className="pt-24 border-t border-slate-900">
           <h2 className="text-3xl font-display font-bold text-white mb-12 text-center">Technical & Strategic Stack</h2>
           <div className="grid md:grid-cols-3 gap-8">
              {SKILL_GROUPS.map((group, idx) => (
                <div key={idx} className="p-10 bg-slate-900/50 border border-slate-800 rounded-[2.5rem] hover:bg-slate-900 transition-colors">
                  <h4 className="text-teal-400 font-bold tracking-widest text-xs uppercase mb-8 pb-4 border-b border-slate-800">{group.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-3 py-1 bg-slate-950 border border-slate-800 rounded-full text-xs text-slate-400">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
