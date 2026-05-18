import React, { useState } from 'react';
import basicKit from '../assets/kits/basic-kit.jpg';
import advancedKit from '../assets/kits/advanced-kit.jpg';
import { ArrowUpRight, Check, ShoppingCart } from 'lucide-react';

const Kits = () => {
    const [view, setView] = useState('hardware'); // 'hardware' or 'pricing'

    const kits = [
        {
            id: 1,
            title: "Essential Bootcamp Kit",
            image: basicKit,
            badge: "Fundamental",
            price: "₹2,499",
            description: "Perfect for starting your journey in electronics. Includes everything you need for the basics.",
            features: ["Digital Multimeter", "Breadboard & Jumpers", "Basic Sensors Pack", "Getting Started Guide"],
            buttonText: "Buy Basic Kit",
            isBestValue: false
        },
        {
            id: 2,
            title: "Pro Innovation Kit",
            image: advancedKit,
            badge: "Professional",
            price: "₹5,999",
            description: "Professional grade prototyping. The ultimate hardware package for serious builders.",
            features: ["Professional Soldering Station", "Advanced Microcontrollers", "Pro Modules & Expansion Boards", "High-grade Tool Set"],
            buttonText: "Buy Pro Kit",
            isBestValue: true
        }
    ];

    if (view === 'pricing') {
        return (
            <div className="animate-fade-in ">
                <div className="text-center mb-16">
                    <h4 className="text-[#ffbc0d] font-bold tracking-[0.3em] uppercase text-xs mb-4">Pricing Details</h4>
                    <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Choose Your Kit</h2>
                    <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">Unlock your potential in robotics and electronics with our professional bootcamp kits.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto px-6" style={{zoom: 0.9}}>
                    {kits.map((kit) => (
                        <div 
                            key={kit.id} 
                            className={`relative p-10 rounded-[2.5rem] border-2 transition-all duration-500 flex flex-col ${kit.isBestValue ? 'border-[#ffbc0d] bg-[#ffbc0d]/5 shadow-2xl shadow-[#ffbc0d]/10' : 'border-slate-100 dark:border-white/10 bg-slate-50/50 dark:bg-white/5'}`}
                        >
                            {kit.isBestValue && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#ffbc0d] text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg">
                                    Best Value
                                </div>
                            )}

                            <div className="text-center mb-10">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{kit.title}</h3>
                                <div className="flex items-end justify-center gap-2">
                                    <span className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white">{kit.price}</span>
                                    <span className="text-slate-400 dark:text-slate-500 font-bold text-sm mb-2">/kit</span>
                                </div>
                            </div>

                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed mb-10 text-center px-4">
                                {kit.description}
                            </p>

                            <ul className="space-y-4 mb-12 flex-grow">
                                {kit.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-4 text-slate-600 dark:text-slate-300 font-bold text-sm">
                                        <div className="w-5 h-5 rounded-full bg-[#ffbc0d]/20 flex items-center justify-center">
                                            <Check size={12} className="text-[#ffbc0d]" strokeWidth={4} />
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-3 ${kit.isBestValue ? 'bg-[#ffbc0d] text-black hover:scale-[1.02]' : 'bg-black dark:bg-white text-white dark:text-black hover:scale-[1.02]'}`}>
                                {kit.buttonText} <ShoppingCart size={18} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <button 
                        onClick={() => setView('hardware')}
                        className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-[#ffbc0d] transition-colors border-b border-dashed border-slate-300 dark:border-white/10 pb-1"
                    >
                        Back to Hardware Details
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto px-6">
                {kits.map((kit) => (
                    <div key={kit.id} onClick={() => setView('pricing')} className="group cursor-pointer">
                        {/* Minimalist Image Container with Border */}
                        <div className="relative overflow-hidden rounded-2xl bg-slate-50 dark:bg-white/5 mb-8 border border-slate-100 dark:border-white/10 group-hover:border-[#ffbc0d]/50 transition-all duration-500 p-2">
                            <div className="relative overflow-hidden rounded-xl">
                                <img 
                                    src={kit.image} 
                                    alt={kit.title} 
                                    className="w-full aspect-[4/3] object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-md text-[9px] font-black uppercase tracking-widest text-slate-900 dark:text-white rounded-md border border-slate-200 dark:border-white/10 shadow-sm">
                                        {kit.badge}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Simple Text Content */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between group-hover:text-[#ffbc0d] transition-colors duration-300">
                                <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                                    {kit.title}
                                </h3>
                                <div className="flex items-center gap-2 text-[10px] font-black text-[#ffbc0d] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                                    View Pricing <ArrowUpRight size={14} />
                                </div>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-sm">
                                {kit.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-16 text-center">
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em]">
                    Click any kit to see pricing and features
                </p>
            </div>
        </div>
    );
};

export default Kits;
