import React from 'react';
import { Zap } from 'lucide-react';

const Loading = () => {
    return (
        <div className="fixed inset-0 z-[200] bg-white dark:bg-[#000] flex flex-col items-center justify-center transition-all duration-500">
            <div className="relative">
                {/* Animated Logo Container */}
                <div className="w-24 h-24 bg-[#ffbc0d] rounded-[2rem] flex items-center justify-center shadow-2xl shadow-[#ffbc0d]/20 animate-pulse">
                    <Zap className="text-black fill-black" size={40} />
                </div>
                
                {/* Outer Rotating Ring */}
                <div className="absolute -inset-4 border-2 border-[#ffbc0d]/20 border-t-[#ffbc0d] rounded-[2.5rem] animate-spin" />
            </div>
            
            {/* Loading Text */}
            <div className="mt-12 text-center">
                <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-[0.3em] uppercase">
                    Aethonix
                </h2>
                <div className="mt-2 flex gap-1 justify-center">
                    {[0, 1, 2].map((i) => (
                        <div 
                            key={i} 
                            className="w-1.5 h-1.5 bg-[#ffbc0d] rounded-full animate-bounce" 
                            style={{ animationDelay: `${i * 0.2}s` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Loading;
