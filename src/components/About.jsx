import React from 'react';
import { Calendar, MapPin, Rocket } from 'lucide-react';

const About = () => {
    const stats = [
        {
            label: "Founded",
            value: "2025",
            icon: <Calendar className="w-5 h-5 text-[#ffbc0d]" />,
            description: "Established with a vision for the future."
        },
        {
            label: "Based in",
            value: "CBE",
            icon: <MapPin className="w-5 h-5 text-[#ffbc0d]" />,
            description: "Innovating from Coimbatore, India."
        },
        {
            label: "Active Projects",
            value: "3+",
            icon: <Rocket className="w-5 h-5 text-[#ffbc0d]" />,
            description: "Pioneering solutions in the works."
        }
    ];

    return (
        <section id="about" className="py-15 px-6 relative bg-white dark:bg-[#000] transition-colors duration-500 overflow-hidden">
            {/* Ambient Background Light */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#ffbc0d]/10 dark:bg-[#ffbc0d]/5 blur-[150px] rounded-full pointer-events-none" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    {/* Content Side */}
                    <div className="space-y-8 animate-fade-in">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#ffbc0d]/30 dark:border-[#ffbc0d]/20 bg-[#ffbc0d]/10 dark:bg-[#ffbc0d]/5 text-[#ffbc0d] text-sm font-bold tracking-widest uppercase shadow-sm">
                            Who We Are
                        </div>
                        
                        <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
                            Known For <span className="text-[#ffbc0d]">Innovation</span>
                        </h2>
                        
                        <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl leading-relaxed max-w-xl font-medium">
                            Aethonix Solutions is a technology startup specializing in robotics, IoT, and assistive technology — 
                            <span className="text-slate-900 dark:text-white"> purpose-driven innovations</span> designed to improve lives and expand human potential.
                        </p>
                        
                        <div className="pt-4">
                            <div className="h-1.5 w-24 bg-gradient-to-r from-[#ffbc0d] to-transparent rounded-full" />
                        </div>
                    </div>

                    {/* Stats Side */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {stats.map((stat, index) => (
                            <div 
                                key={index} 
                                className={`p-8 rounded-3xl border border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/5 backdrop-blur-sm hover:bg-white dark:hover:bg-white/[0.08] transition-all duration-500 group shadow-sm hover:shadow-xl dark:hover:shadow-[#ffbc0d]/5 ${index === 2 ? 'sm:col-span-2' : ''}`}
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-white/10 group-hover:border-[#ffbc0d]/50 transition-colors shadow-sm">
                                        {stat.icon}
                                    </div>
                                    <div>
                                        <div className="text-3xl font-black text-slate-900 dark:text-white group-hover:text-[#ffbc0d] transition-colors">{stat.value}</div>
                                        <div className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">{stat.label}</div>
                                    </div>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
                                    {stat.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};


export default About;
