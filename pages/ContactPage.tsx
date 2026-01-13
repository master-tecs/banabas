
import React from 'react';
import { Mail, Linkedin, Youtube, MessageCircle, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 animate-in fade-in duration-700">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-24">
            <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-8">Let's <span className="text-teal-400 text-italic italic">Connect.</span></h1>
            <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed">
              Available for high-stakes Product Strategy, Data Governance, or AI Ops consultations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* Direct Links */}
            <div className="space-y-12">
               <div>
                  <h3 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-8">Primary Channels</h3>
                  <div className="space-y-6">
                    <a href="mailto:iam@barnabasmichael.com" className="flex items-center gap-6 group">
                       <div className="w-16 h-16 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all">
                          <Mail className="w-7 h-7" />
                       </div>
                       <div>
                          <div className="text-xs text-slate-600 font-bold uppercase tracking-widest mb-1">Email Directly</div>
                          <div className="text-xl text-white font-medium group-hover:text-teal-400 transition-colors">iam@barnabasmichael.com</div>
                       </div>
                    </a>
                    
                    <a href="https://www.linkedin.com/in/barnabas-michael/" target="_blank" className="flex items-center gap-6 group">
                       <div className="w-16 h-16 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all">
                          <Linkedin className="w-7 h-7" />
                       </div>
                       <div>
                          <div className="text-xs text-slate-600 font-bold uppercase tracking-widest mb-1">Professional Network</div>
                          <div className="text-xl text-white font-medium group-hover:text-teal-400 transition-colors">Barnabas Michael</div>
                       </div>
                    </a>
                  </div>
               </div>

               <div>
                  <h3 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-8">Location</h3>
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-teal-400">
                       <MapPin className="w-7 h-7" />
                    </div>
                    <div>
                       <div className="text-xs text-slate-600 font-bold uppercase tracking-widest mb-1">Based In</div>
                       <div className="text-xl text-white font-medium">Paris Metropolitan Area, FR</div>
                    </div>
                  </div>
               </div>
            </div>

            {/* Social / Research Links */}
            <div className="p-12 bg-slate-900/50 border border-slate-800 rounded-[3rem] space-y-8">
               <h3 className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-4 text-center">Elsewhere</h3>
               <div className="grid gap-4">
                 {SOCIAL_LINKS.map((link) => (
                   <a 
                     key={link.name} 
                     href={link.url} 
                     target="_blank" 
                     className="flex items-center justify-between p-6 bg-slate-950 border border-slate-800 rounded-2xl hover:border-teal-500/40 hover:bg-teal-500/5 transition-all group"
                   >
                     <div className="flex items-center gap-4">
                        <span className="text-slate-500 group-hover:text-teal-400">{link.icon}</span>
                        <span className="font-bold text-white">{link.name}</span>
                     </div>
                     <ExternalLink className="w-4 h-4 text-slate-700 group-hover:text-teal-400" />
                   </a>
                 ))}
               </div>
               
               <div className="pt-8 text-center border-t border-slate-800">
                 <p className="text-sm text-slate-500 italic">"I usually reply within 24 hours for project inquiries."</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
