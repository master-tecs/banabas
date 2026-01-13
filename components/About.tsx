
import React from 'react';
import { Target, Search, BarChart3, Zap, GraduationCap, Award } from 'lucide-react';

const PhilosophyPillar = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-teal-500/30 transition-all group">
    <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-400 mb-4 group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-lg font-bold mb-2">{title}</h3>
    <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start mb-24">
          <div className="relative group">
            <div className="absolute inset-0 bg-teal-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <h2 className="text-3xl font-display font-bold mb-6 text-teal-400 uppercase tracking-widest">About Me</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-white">The "Product" Philosophy</h3>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed max-w-xl">
              <p>
                I transitioned from Business Engineering into Product Management by focusing on four distinct pillars: <span className="text-teal-400 font-medium italic text-xl">User Research, Data Analysis, Cross-functional Strategy, and Agile Execution.</span>
              </p>
              <div className="relative h-64 w-full rounded-3xl overflow-hidden border border-slate-800 my-8">
                 <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop" 
                  alt="Team collaboration" 
                  className="w-full h-full object-cover opacity-50 grayscale"
                />
                <div className="absolute inset-0 bg-slate-950/40"></div>
                <div className="absolute bottom-6 left-6 right-6">
                   <p className="text-sm italic text-slate-300">"Bridging the gap between technical configuration and commercial B2B growth is my specialty."</p>
                </div>
              </div>
              <p>
                My experience managing <span className="text-white font-medium underline decoration-teal-500/30">500+ SKUs at Reckitt</span> and scaling AI operations at <span className="text-white font-medium underline decoration-teal-500/30">TBM Systems</span> taught me that a product is only as good as the data it sits on and the problem it solves for the end-user.
              </p>
            </div>
          </div>
          
          <div className="space-y-12 lg:mt-20">
            <div className="grid sm:grid-cols-2 gap-6">
              <PhilosophyPillar icon={Search} title="User Research" desc="Auditing rejected requests to find common fail points and bottlenecks." />
              <PhilosophyPillar icon={BarChart3} title="Data Analysis" desc="Turning SAP data into reporting layers stakeholders actually care about." />
              <PhilosophyPillar icon={Target} title="Strategy" desc="Connecting technical IT data teams with commercial sales business units." />
              <PhilosophyPillar icon={Zap} title="Agile Execution" desc="Building training materials as features to improve First-Time Right metrics." />
            </div>

            <div className="grid sm:grid-cols-2 gap-8 pt-12 border-t border-slate-900">
              <div>
                <h4 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-6">Education</h4>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <GraduationCap className="w-5 h-5 text-teal-400 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-white">M.Sc. Business Engineering</div>
                      <div className="text-xs text-slate-500">High Distinction</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Award className="w-5 h-5 text-teal-400 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-white">PMP Certification</div>
                      <div className="text-xs text-slate-500">PMI</div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-6">Location</h4>
                <p className="text-slate-400 text-sm">Based in the Greater Paris Metropolitan Area, France. Available for international consultation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
