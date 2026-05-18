import React from 'react';
import { Cpu, Bot, HeartPulse, ArrowRight } from 'lucide-react';

const Expertise = () => {
    const expertise = [
        {
            title: "Electronics & IoT",
            description: "Specializing in embedded systems and connected technologies for industrial and medical applications.",
            icon: <Cpu className="w-8 h-8 text-[#ffbc0d]" />,
            gradient: "from-[#ffbc0d]/20 to-orange-500/10",
            border: "group-hover:border-[#ffbc0d]/50"
        },
        {
            title: "Robotics",
            description: "Designing advanced robotic solutions that enhance human capabilities and streamline processes.",
            icon: <Bot className="w-8 h-8 text-[#ffbc0d]" />,
            gradient: "from-[#ffbc0d]/20 to-yellow-600/10",
            border: "group-hover:border-[#ffbc0d]/50"
        },
        {
            title: "Biomedical",
            description: "Innovating in the medical field with precision devices and bionic technologies.",
            icon: <HeartPulse className="w-8 h-8 text-[#ffbc0d]" />,
            gradient: "from-[#ffbc0d]/20 to-amber-500/10",
            border: "group-hover:border-[#ffbc0d]/50"
        }
    ];

    return (
        <section id="expertise" className="py-14 px-6 relative bg-white dark:bg-[#000] transition-colors duration-500 overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#ffbc0d]/10 dark:bg-[#ffbc0d]/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20 animate-fade-in">
                    <h4 className="text-[#ffbc0d] font-semibold tracking-widest uppercase text-sm mb-3">Our Expertise</h4>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">Technological Excellence</h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg md:text-xl font-medium">
                        Pushing the boundaries of what's possible through innovation in interconnected domains.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {expertise.map((item, index) => (
                        <div 
                            key={index}
                            className={`group relative p-8 rounded-3xl border border-slate-100 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 hover:bg-white transition-all duration-500 hover:-translate-y-2 dark:hover:bg-white/[0.08] shadow-sm hover:shadow-xl dark:hover:shadow-[#ffbc0d]/5 ${item.border}`}
                        >
                            {/* Glow Effect on Hover */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-2xl -z-10`} />
                            
                            <div className="mb-8 p-4 rounded-2xl bg-white dark:bg-black/40 border border-slate-100 dark:border-white/5 inline-block group-hover:scale-110 transition-transform duration-500 shadow-sm dark:shadow-inner">
                                {item.icon}
                            </div>
                            
                            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white group-hover:text-[#ffbc0d] transition-colors">
                                {item.title}
                            </h3>
                            
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors font-medium">
                                {item.description}
                            </p>

                            <div className="flex items-center text-sm font-bold text-[#ffbc0d] group-hover:gap-3 transition-all">
                                LEARN MORE <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>


    );
};

export default Expertise;
