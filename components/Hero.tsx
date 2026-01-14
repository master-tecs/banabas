import React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-teal-400 text-xs font-semibold tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              AVAILABLE FOR NEW CHALLENGES
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-8 text-white">
              Barnabas Michael <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
                Product & AI Ops.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed max-w-2xl mb-12">
              Bridging the gap between technical system configuration and B2B
              growth. I build data-driven systems that solve user bottlenecks
              and scale impact.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-8 py-4 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-lg transition-all flex items-center gap-2 group shadow-xl shadow-teal-500/10"
              >
                View Case Studies
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-4 border border-slate-700 hover:border-teal-500/50 hover:bg-teal-500/5 text-slate-100 font-bold rounded-lg transition-all"
              >
                Let's Connect
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-[3rem] -rotate-6 scale-95 blur-xl"></div>
              <div className="relative h-full w-full rounded-[3rem] overflow-hidden border border-slate-800 shadow-2xl">
                <img
                  src="/images/barnabas-michael.jpeg"
                  alt="Barnabas Michael"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
              </div>

              <div className="absolute -bottom-6 -left-6 p-6 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl animate-bounce-slow">
                <div className="text-teal-400 font-bold text-2xl mb-1">
                  Growth & Data
                </div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                  Product Strategy
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-slate-600 hover:text-teal-400 transition-colors"
      >
        <span className="text-[10px] uppercase tracking-widest mb-2 font-bold">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5" />
      </button>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
