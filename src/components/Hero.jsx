import React from 'react';
import roboImg from '../assets/robo.png';

export default function Hero() {
  return (
    <main className="relative border-b border-black/5 dark:border-white/5 flex-1 flex flex-col items-center justify-center pt-8 pb-16 px-6 md:px-12 overflow-hidden min-h-[max(calc(100vh-80px),80vh)]">
     
      {/* Grid Overlay with Enhanced Radial Masking for 3D Depth */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,rgba(0,0,0,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.07)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:60px_60px] md:bg-[size:80px_80px]"
        style={{
          maskImage: 'radial-gradient(circle at center, black 15%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 15%, transparent 85%)'
        }}
      ></div>

      {/* Majestic Typographical Watermark with Dynamic Gradients */}
      <h1 className="absolute top-[48%] md:top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[18vw] md:text-[14vw] font-black m-0 leading-[0.8] tracking-tighter whitespace-nowrap text-center z-[1] pointer-events-none select-none">
        
        {/* Subtle premium gradient applied on core text instead of flat color */}
        <span className="block text-transparent bg-clip-text bg-gradient-to-b from-slate-700 to-black dark:from-white dark:to-slate-400 drop-shadow-sm">AETHONIX</span>
        
        {/* Softer monolithic faded sub-watermark */}
        <span className="block text-[15vw] md:text-[13vw] text-slate-900/5 dark:text-white/5 mt-1 md:mt-2">SOLUTIONS</span>
      </h1>

      <div className="flex items-center justify-center w-full max-w-7xl mx-auto min-h-[70vh] gap-8 relative z-10">
        
        {/* Center Column - Holographic Base */}
        <div className="flex-1 flex justify-center items-center relative w-full">
          
          
          {/* Robot Subject */}
          <img 
            src={roboImg} 
            alt="Futuristic AI Robot" 
            className="w-full max-w-[600px] object-contain z-[5] animate-[float-epic_8s_ease-in-out_infinite] filter drop-shadow-[0_30px_60px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_30px_60px_rgba(255,255,255,0.05)]"
          />
        </div>
      </div>
      
      {/* Optimized Spatial Keyframes */}
      <style>{`
        @keyframes float-epic {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.02); }
        }
        @keyframes spin-reverse {
          100% { transform: translate(-50%, -50%) rotate(-360deg); }
        }
      `}</style>
    </main>
  );
}
