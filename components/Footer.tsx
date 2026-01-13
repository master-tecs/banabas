
import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-12 pb-12 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <a href="#" className="text-xl font-bold tracking-tighter flex items-center gap-2 group">
            <span className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-slate-950 group-hover:rotate-12 transition-transform">BM</span>
            <span className="font-display text-white">BARNABAS MICHAEL</span>
          </a>
          
          <nav className="flex flex-wrap justify-center gap-8">
            <a href="#about" className="text-sm font-medium text-slate-500 hover:text-teal-400 transition-colors">About</a>
            <a href="#projects" className="text-sm font-medium text-slate-500 hover:text-teal-400 transition-colors">Case Studies</a>
            <a href="#skills" className="text-sm font-medium text-slate-500 hover:text-teal-400 transition-colors">Expertise</a>
            <a href="#contact" className="text-sm font-medium text-slate-500 hover:text-teal-400 transition-colors">Contact</a>
          </nav>

          <div className="flex gap-4">
            {SOCIAL_LINKS.slice(0, 2).map((link) => (
              <a 
                key={link.name} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center text-slate-500 hover:text-teal-400 hover:border-teal-500/30 transition-all"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Barnabas Michael. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-slate-600 text-[10px] uppercase tracking-widest font-bold">
            <span className="w-1 h-1 rounded-full bg-teal-500"></span>
            Performance & Strategy Hybrid
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
