import React from 'react';
import { Handshake, ArrowRight, Building2, Globe2 } from 'lucide-react';
import GetInTouch from '../components/GetInTouch';

// Assets
import aicraiseLogo from '../assets/aicraise.png.png';
import srcasLogo from '../assets/srcas.png.jpg';
import dhyanalabLogo from '../assets/dhyanalab.png.jpg';
import motolinkLogo from '../assets/motolink.png.jpg';

const CollabPage = () => {
    const incubationHubs = [
        {
            title: "Incubated at",
            name: "AIC RAISE",
            sub: "Rathinam College of Arts and Science",
            image: aicraiseLogo,
            accent: "#f59e0b" // amber
        },
        {
            title: "Pre-Incubation",
            name: "Established Space",
            sub: "Sri Ramakrishna College of Arts and Science",
            image: srcasLogo,
            accent: "#3b82f6" // blue
        }
    ];

    const collaborations = [
        {
            name: "Dhyana Lab",
            role: "Research Partner",
            image: dhyanalabLogo,
            accent: "#10b981" // emerald
        },
        {
            name: "Moto Link",
            role: "Connectivity Ally",
            image: motolinkLogo,
            accent: "#8b5cf6" // violet
        }
    ];

    return (
        <main className="bg-white dark:bg-[#000] min-h-screen transition-colors duration-500 pt-32 fade-in">
            {/* ── HERO ── */}
            <section className="max-w-7xl mx-auto px-6 mb-20 text-center">
                <h4 className="text-[#ffbc0d] font-bold tracking-[0.3em] uppercase text-[10px] mb-6">
                    Aethonix Network
                </h4>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-8">
                    Incubation & <span className="text-[#ffbc0d]">Collaborations</span>
                </h1>
                <div className="w-16 h-1 bg-[#ffbc0d] mx-auto mb-8" />
                <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed max-w-2xl mx-auto">
                    Driving innovation through strategic alliances, research partnerships, and world-class incubation programs.
                </p>
            </section>

            {/* ── INCUBATION HUBS ── */}
            <section className="max-w-5xl mx-auto px-6 mb-32">
                <div className="flex items-center gap-4 mb-12 justify-center">
                    <Building2 className="text-slate-400 dark:text-slate-500" size={24} />
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Incubation Hubs</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {incubationHubs.map((hub) => (
                        <div key={hub.name} className="group relative bg-slate-50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/10 rounded-3xl p-8 hover:border-slate-300 dark:hover:border-white/30 transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                                {/* Image Container (always white for logo visibility) */}
                                <div className="w-24 h-24 flex-shrink-0 bg-white rounded-2xl p-4 shadow-md border border-slate-100 group-hover:scale-105 transition-transform duration-500">
                                    <img src={hub.image} alt={hub.name} className="w-full h-full object-contain" />
                                </div>
                                
                                <div className="flex-1 mt-2 sm:mt-0">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] mb-2 block" style={{ color: hub.accent }}>
                                        {hub.title}
                                    </span>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{hub.name}</h3>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{hub.sub}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── PARTNERS ── */}
            <section className="max-w-5xl mx-auto px-6 mb-32">
                <div className="flex items-center gap-4 mb-12 justify-center">
                    <Globe2 className="text-slate-400 dark:text-slate-500" size={24} />
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Strategic Partners</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {collaborations.map((collab) => (
                        <div key={collab.name} className="group bg-white dark:bg-[#111] border border-slate-100 dark:border-white/10 rounded-3xl p-8 text-center hover:border-slate-300 dark:hover:border-white/30 transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                            {/* Always white container for logos */}
                            <div className="w-20 h-20 mx-auto mb-6 bg-white rounded-full p-4 shadow-md border border-slate-100 group-hover:scale-105 transition-transform duration-500">
                                <img src={collab.image} alt={collab.name} className="w-full h-full object-contain" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{collab.name}</h3>
                            <div className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: collab.accent }}>
                                {collab.role}
                            </div>
                        </div>
                    ))}

                    {/* Join Network Card */}
                    <a href="/#contact" className="group bg-[#ffbc0d]/5 dark:bg-[#ffbc0d]/5 border border-[#ffbc0d]/30 dark:border-[#ffbc0d]/20 rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-all duration-500 hover:bg-[#ffbc0d]/10 hover:border-[#ffbc0d]/50 cursor-pointer no-underline">
                        <div className="w-16 h-16 rounded-full bg-[#ffbc0d]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                            <Handshake size={28} className="text-[#d9a00b] dark:text-[#ffbc0d]" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Join Our Network</h3>
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#d9a00b] dark:text-[#ffbc0d]">
                            Partner With Us <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                    </a>
                </div>
            </section>

            {/* ── FOOTER SECTION ── */}
            <div className="border-t border-slate-100 dark:border-white/5">
                <GetInTouch />
            </div>

        </main>
    );
};

export default CollabPage;
