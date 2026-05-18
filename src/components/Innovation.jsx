import React from 'react';
import { School, Activity, GraduationCap, Lightbulb } from 'lucide-react';

const Innovation = () => {
    const impacts = [
        {
            category: "Bootcamp",
            title: "PM Shri Kendri Vidhyala School",
            description: "Successfully completed a bootcamp, empowering students with hands-on robotics and IoT training.",
            icon: <School className="w-6 h-6 text-[#ffbc0d]" />,
            tag: "Impact"
        },
        {
            category: "Upcoming Products",
            title: "Bionic Arm & Rehab Tracker",
            description: "Developing high-precision bionic arms and wearables for real-time recovery monitoring.",
            icon: <Activity className="w-6 h-6 text-[#ffbc0d]" />,
            tag: "Innovation"
        }
    ];

    return (
        <section id="innovation" className="py-24 px-6 relative bg-white dark:bg-[#000] transition-colors duration-500 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#ffbc0d]/5 blur-[120px] rounded-full pointer-events-none" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="mb-16 animate-fade-in">
                    <h4 className="text-[#ffbc0d] font-bold tracking-[0.2em] uppercase text-sm mb-4">Innovation & Impact</h4>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
                        Real-World <span className="text-[#ffbc0d]">Results</span>
                    </h2>
                    <div className="h-1.5 w-20 bg-[#ffbc0d] rounded-full" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {impacts.map((item, index) => (
                        <div 
                            key={index}
                            className="group relative p-10 rounded-[2rem] border border-slate-100 dark:border-white/5 bg-slate-50/30 dark:bg-white/5 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl dark:hover:shadow-[#ffbc0d]/5 overflow-hidden"
                        >
                            {/* Decorative Background Icon */}
                            <div className="absolute -top-10 -right-10 opacity-[0.03] dark:opacity-[0.05] group-hover:scale-125 transition-transform duration-700 pointer-events-none">
                                {index === 0 ? <GraduationCap size={200} /> : <Lightbulb size={200} />}
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="px-4 py-1 rounded-full bg-[#ffbc0d] text-black text-[10px] font-black uppercase tracking-widest">
                                        {item.tag}
                                    </div>
                                    <span className="text-slate-400 dark:text-slate-500 font-bold text-xs uppercase tracking-widest">
                                        {item.category}
                                    </span>
                                </div>

                                <div className="flex flex-col md:flex-row md:items-start gap-6">
                                    <div className="p-4 rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-white/10 shadow-sm group-hover:border-[#ffbc0d]/50 transition-colors shrink-0 self-start">
                                        {item.icon}
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white leading-tight group-hover:text-[#ffbc0d] transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Innovation;
