import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const GetInTouch = () => {
    return (
        <section id="contact" className="py-10 bg-white dark:bg-[#000] transition-colors duration-500 relative overflow-hidden">
             <div className="max-w-5xl mx-auto px-6">
                <div className="relative group overflow-hidden  text-center transition-all duration-700">
                    
                   
                    <div className="relative z-10 space-y-8">
                        

                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                            Have an <span className="text-[#ffbc0d]">Idea?</span> <br />
                            Let's Build it <span className="italic font-serif opacity-50">Together.</span>
                        </h2>
 <div className="flex justify-center pt-6">
                            <button className="group relative flex items-center gap-4 px-10 py-5 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-black/10 dark:shadow-white/5 overflow-hidden">
                                <span className="relative z-10">Get in Touch</span>
                                <div className="relative z-10 w-6 h-6 rounded-full bg-[#ffbc0d] flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1">
                                    <ArrowRight size={12} className="text-black" strokeWidth={3} />
                                </div>
                                
                                {/* Professional Liquid Sweep */}
                             </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GetInTouch;
