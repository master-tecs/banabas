
import React from 'react';
import Hero from '../components/Hero';
import { CASE_STUDIES } from '../constants';
import { ArrowRight, Star, Target, Zap, BarChart3 } from 'lucide-react';

const Home: React.FC = () => {
  const featuredProjects = CASE_STUDIES.slice(0, 2);

  return (
    <div className="animate-in fade-in duration-700">
      <Hero />
      
      {/* Featured Teaser Section */}
      <section className="py-24 bg-slate-950 border-t border-slate-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-teal-400 font-bold tracking-[0.2em] text-xs uppercase mb-4">Portfolio Teaser</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">High-Stakes Systems</h3>
              <p className="text-slate-400 text-lg">
                Selected case studies showcasing how I bridge the gap between technical infrastructure and commercial growth.
              </p>
            </div>
            <a href="#/projects" className="group flex items-center gap-2 text-teal-400 font-bold hover:text-white transition-colors">
              Explore All Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {featuredProjects.map((project) => (
              <a 
                key={project.id} 
                href={`#/projects/${project.id}`}
                className="group relative bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden hover:border-teal-500/40 transition-all shadow-2xl p-1"
              >
                <div className="bg-slate-900 rounded-[2.4rem] h-full flex flex-col overflow-hidden">
                  <div className="relative h-64 w-full overflow-hidden">
                    <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-slate-900/40" />
                  </div>
                  <div className="p-10">
                    <span className="text-teal-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-4 block">{project.category}</span>
                    <h4 className="text-3xl font-display font-bold text-white mb-4 group-hover:text-teal-400 transition-colors">{project.title}</h4>
                    <p className="text-slate-400 line-clamp-2 italic font-light">"{project.singleMessage || project.shortDesc}"</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Values/Philosophy Section */}
      <section className="py-24 bg-slate-900/20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-6">
              {[
                { icon: Star, title: "Precision", text: "Governance that eliminates 99%+ errors." },
                { icon: Target, title: "Growth", text: "Systems designed to scale B2B ROI." },
                { icon: Zap, title: "Speed", text: "Agile iterations for immediate impact." },
                { icon: BarChart3, title: "Data", text: "Truth found in clean reporting layers." }
              ].map((item, idx) => (
                <div key={idx} className="p-8 bg-slate-900 border border-slate-800 rounded-3xl hover:border-teal-500/20 transition-all">
                  <item.icon className="w-8 h-8 text-teal-400 mb-4" />
                  <h5 className="font-bold text-white mb-2">{item.title}</h5>
                  <p className="text-sm text-slate-500">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-teal-400 font-bold tracking-[0.2em] text-xs uppercase mb-4">Professional Core</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">The Product & Ops Hybrid</h3>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                I don't just configure systems; I design the user experience of technical data. Whether it's Reckitt's 500+ SKUs or TBM Systems' AI compliance, I ensure technical complexity never gets in the way of business value.
              </p>
              <a href="#/about" className="inline-block px-8 py-4 border border-slate-800 hover:border-teal-500/40 hover:bg-teal-500/5 text-white font-bold rounded-xl transition-all">
                My Full Story
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
