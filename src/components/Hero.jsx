import React from 'react';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import roboImg from '../assets/robo.png';

const InstagramIcon = ({ size = 24, strokeWidth = 2, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative border-b  border-black/5 dark:border-white/5 flex-1 flex flex-col items-center justify-center pt-20 pb-16 px-4 sm:px-6 md:px-12 overflow-hidden min-h-[max(calc(100vh-80px),80vh)]">

      {/* Grid Overlay with Enhanced Radial Masking for 3D Depth */}
      <div
        className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,rgba(0,0,0,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.07)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:40px_40px] sm:bg-[size:60px_60px] md:bg-[size:80px_80px]"
        style={{
          maskImage: 'radial-gradient(circle at center, black 15%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 15%, transparent 85%)'
        }}
      ></div>

      {/* Majestic Typographical Watermark heavily optimized for Mobile text-scaling */}
      <h1 className="absolute top-[48%] md:top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] sm:text-[18vw] md:text-[14vw] font-black m-0 leading-[0.8] tracking-tighter whitespace-nowrap text-center z-[1] pointer-events-none select-none w-full px-4 overflow-hidden">

        <span className="block text-transparent bg-clip-text bg-gradient-to-b from-slate-700 to-black dark:from-white dark:to-[#ffbc0d] drop-shadow-sm">AETHONIX</span>

        <span className="block text-[18vw] sm:text-[16vw] md:text-[13vw] text-slate-900/5 dark:text-[#ffbc0d]/15 mt-0.5 sm:mt-1 md:mt-2">SOLUTIONS</span>
      </h1>

      <div className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto min-h-[60vh] md:min-h-[70vh] gap-8 relative z-10">

        {/* Center Column - Holographic Base */}
        <div className="flex justify-center items-center relative w-full mt-10 md:mt-16">

          {/* Robot Subject */}
          <img
            src={roboImg}
            alt="Futuristic AI Robot"
            className="w-[85vw] sm:w-[65vw] md:w-[50vw] max-w-[500px] object-contain z-[5] animate-[float-epic_8s_ease-in-out_infinite] filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)] md:drop-shadow-[0_30px_60px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_30px_60px_rgba(255,188,13,0.15)]"
          />
        </div>

        {/* Contact Information Cards */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 z-20 w-full px-4 max-w-6xl mx-auto h-16">
          
          <a href="tel:+918903656036" className="flex items-center rounded-full bg-white/70 dark:bg-black/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-[#ffbc0d]/50 dark:hover:border-[#ffbc0d]/50 hover:bg-white dark:hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg group no-underline overflow-hidden">
            <div className="p-4 text-[#ffbc0d] dark:text-[#ffbc0d] group-hover:text-[#ffbc0d] transition-colors flex-shrink-0">
              <Phone size={20} strokeWidth={2.5} />
            </div>
            <div className="max-w-0 opacity-0 group-hover:max-w-[200px] group-hover:opacity-100 group-hover:pr-6 transition-all duration-500 ease-in-out whitespace-nowrap overflow-hidden flex items-center">
              <span className="text-[13px] md:text-sm font-bold text-slate-900 dark:text-white">
                +91 89036 56036
              </span>
            </div>
          </a>

          <a href="mailto:aethonixsolutions@gmail.com" className="flex items-center rounded-full bg-white/70 dark:bg-black/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-[#ffbc0d]/50 dark:hover:border-[#ffbc0d]/50 hover:bg-white dark:hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg group no-underline overflow-hidden">
            <div className="p-4 text-[#ffbc0d] dark:text-[#ffbc0d] group-hover:text-[#ffbc0d] transition-colors flex-shrink-0">
              <Mail size={20} strokeWidth={2.5} />
            </div>
            <div className="max-w-0 opacity-0 group-hover:max-w-[250px] group-hover:opacity-100 group-hover:pr-6 transition-all duration-500 ease-in-out whitespace-nowrap overflow-hidden flex items-center">
              <span className="text-[13px] md:text-sm font-bold text-slate-900 dark:text-white">
                aethonixsolutions@gmail.com
              </span>
            </div>
          </a>

          <a href="https://instagram.com/_aethonix_solutions" target="_blank" rel="noreferrer" className="flex items-center rounded-full bg-white/70 dark:bg-black/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-[#ffbc0d]/50 dark:hover:border-[#ffbc0d]/50 hover:bg-white dark:hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg group no-underline overflow-hidden">
            <div className="p-4 text-[#ffbc0d] dark:text-[#ffbc0d] group-hover:text-[#ffbc0d] transition-colors flex-shrink-0">
              <InstagramIcon size={20} strokeWidth={2.5} />
            </div>
            <div className="max-w-0 opacity-0 group-hover:max-w-[200px] group-hover:opacity-100 group-hover:pr-6 transition-all duration-500 ease-in-out whitespace-nowrap overflow-hidden flex items-center">
              <span className="text-[13px] md:text-sm font-bold text-slate-900 dark:text-white">
                _aethonix_solutions
              </span>
            </div>
          </a>

          <div className="flex items-center rounded-full bg-white/70 dark:bg-black/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-[#ffbc0d]/50 dark:hover:border-[#ffbc0d]/50 hover:bg-white dark:hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg group cursor-default overflow-hidden">
            <div className="p-4 text-[#ffbc0d] dark:text-[#ffbc0d] group-hover:text-[#ffbc0d] transition-colors flex-shrink-0">
              <MapPin size={20} strokeWidth={2.5} />
            </div>
            <div className="max-w-0 opacity-0 group-hover:max-w-[250px] group-hover:opacity-100 group-hover:pr-6 transition-all duration-500 ease-in-out whitespace-nowrap overflow-hidden flex items-center">
              <span className="text-[13px] md:text-sm font-bold text-slate-900 dark:text-white">
                Coimbatore, TamilNadu, India
              </span>
            </div>
          </div>
          
        </div>
      </div>


      {/* Optimized Spatial Keyframes */}
      <style>{`
        @keyframes float-epic {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-15px) scale(1.02); }
        }
      `}</style>
    </main>
  );
}
