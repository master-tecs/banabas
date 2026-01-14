import React from "react";
import { SKILL_GROUPS } from "../constants";

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold mb-4 text-teal-400 uppercase tracking-widest">
            Expertise
          </h2>
          <h3 className="text-4xl font-bold leading-tight">
            My Professional "Stack"
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={idx}
              className="p-8 bg-slate-900 border border-slate-800 rounded-3xl hover:bg-slate-900/80 transition-all"
            >
              <h4 className="text-teal-400 font-bold tracking-widest text-xs uppercase mb-8 pb-4 border-b border-slate-800">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-4 py-2 bg-slate-950 border border-slate-800 text-slate-300 text-sm font-medium rounded-xl hover:border-teal-500/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-gradient-to-r from-teal-500 to-blue-600 rounded-[2rem] text-slate-950 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <span className="text-9xl font-display italic font-bold">"</span>
          </div>
          <div className="relative z-10 max-w-3xl">
            <p className="text-2xl md:text-3xl font-display font-bold leading-relaxed mb-8">
              "Barnabas has a rare ability to translate complex technical
              constraints into clear business value. His work on our AI system
              configuration was pivotal for our compliance."
            </p>
            <div>
              {/* <div className="font-bold text-xl">Simulated Name</div> */}
              <div className="text-sm font-medium opacity-80 uppercase tracking-widest">
                Lead at TBM Systems Canada
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
