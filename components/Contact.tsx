
import React from 'react';
import { Mail, Linkedin, MapPin, ExternalLink, MessageCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative background flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4 text-teal-400 uppercase tracking-widest">Get In Touch</h2>
            <h3 className="text-4xl md:text-6xl font-bold leading-tight text-white mb-6">Let's build systems <br /> that scale.</h3>
            <p className="text-xl text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
              Available for high-stakes Product Strategy, Data Governance, or AI Ops consultations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Direct Links */}
            <div className="space-y-8">
               <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-teal-500/20 transition-all">
                  <h4 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-8">Primary Channels</h4>
                  <div className="space-y-6">
                    <a href="mailto:iam@barnabasmichael.com" className="flex items-center gap-6 group">
                       <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all">
                          <Mail className="w-6 h-6" />
                       </div>
                       <div className="overflow-hidden">
                          <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mb-1">Email</div>
                          <div className="text-lg text-white font-medium group-hover:text-teal-400 transition-colors truncate">iam@barnabasmichael.com</div>
                       </div>
                    </a>
                    
                    <a href="https://www.linkedin.com/in/barnabas-michael/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                       <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all">
                          <Linkedin className="w-6 h-6" />
                       </div>
                       <div>
                          <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mb-1">LinkedIn</div>
                          <div className="text-lg text-white font-medium group-hover:text-teal-400 transition-colors">Barnabas Michael</div>
                       </div>
                    </a>
                  </div>
               </div>

               <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl">
                  <h4 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-6">Location</h4>
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-teal-400">
                       <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mb-1">Based In</div>
                       <div className="text-lg text-white font-medium">Paris Metropolitan Area, FR</div>
                    </div>
                  </div>
               </div>
            </div>

            {/* Social / Research Links */}
            <div className="p-10 bg-slate-900/50 border border-slate-800 rounded-[2.5rem] flex flex-col justify-center">
               <h4 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-8 text-center">Professional Presence</h4>
               <div className="grid gap-3">
                 {SOCIAL_LINKS.map((link) => (
                   <a 
                     key={link.name} 
                     href={link.url} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="flex items-center justify-between p-5 bg-slate-950 border border-slate-800 rounded-2xl hover:border-teal-500/40 hover:bg-teal-500/5 transition-all group"
                   >
                     <div className="flex items-center gap-4">
                        <span className="text-slate-500 group-hover:text-teal-400 transition-colors">{link.icon}</span>
                        <span className="font-bold text-white text-sm">{link.name}</span>
                     </div>
                     <ExternalLink className="w-4 h-4 text-slate-700 group-hover:text-teal-400 transition-colors" />
                   </a>
                 ))}
               </div>
               
               <div className="pt-8 mt-4 text-center border-t border-slate-800">
                 <p className="text-xs text-slate-500 italic">"I usually respond to project inquiries within 24 hours."</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
