import React from 'react';
import workshopHero from '../assets/workshop/workshop.jpg';
import workshop1 from '../assets/workshop/workshop-1.jpg';
import sowreshWorking from '../assets/workshop/sowresh working.jpg';

const Values = () => {
    const valueCards = [
        {
            title: "Our Core Pillars",
            image: workshopHero,
            description: "At Aethonix Solutions, we specialize in Electronics, IoT, Robotics, and Biomedical engineering. Our mission is to bridge the gap between these disciplines to create life-changing technologies.",
            details: "From advanced bionic solutions to smart automation, we push the boundaries of what's possible to solve real-world problems."
        },
        {
            title: "Empowering Education",
            image: workshop1,
            description: "We believe that the future of technology lies in hands-on learning. Through our Student Bootcamp programs, we provide aspiring engineers with practical exposure to industry-grade tools.",
            details: "Our workshops are designed to inspire the next generation of innovators by providing mentorship and resources they need to succeed."
        },
        {
            title: "Innovation at Heart",
            image: sowreshWorking,
            description: "Driven by curiosity and a passion for invention, our team works tirelessly to refine our hardware and software solutions for purpose-driven impact.",
            details: "Whether it's optimizing a bionic hand or developing smart rehab trackers, we ensure every piece of technology is reliable and revolutionary."
        }
    ];

    return (
        <section id="values" className="py-24 bg-white dark:bg-[#000] transition-colors duration-500 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20 animate-fade-in">
                    <h4 className="text-[#ffbc0d] font-bold tracking-[0.3em] uppercase text-xs mb-4">Our Principles</h4>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">What We <span className="text-[#ffbc0d]">Stand For</span></h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg font-medium">
                        Our principles drive every innovation we create and every student we empower.
                    </p>
                </div>

                {/* Values Scroll/Grid */}
                <div className="flex gap-8 overflow-x-auto pb-12 no-scrollbar snap-x snap-mandatory lg:grid lg:grid-cols-3 lg:overflow-visible">
                    {valueCards.map((card, index) => (
                        <div
                            key={index}
                            className="min-w-[85vw] sm:min-w-[400px] lg:min-w-0 snap-center group rounded-[2.5rem] bg-slate-50/50 dark:bg-white/5 border border-slate-100 dark:border-white/10 overflow-hidden hover:shadow-2xl hover:shadow-[#ffbc0d]/5 transition-all duration-700"
                        >
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60" />
                                <div className="absolute bottom-6 left-8">
                                    <div className="h-1 w-12 bg-[#ffbc0d] rounded-full mb-2" />
                                    <h3 className="text-2xl font-black text-white">{card.title}</h3>
                                </div>
                            </div>

                            <div className="p-8 space-y-4">
                                <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                                    {card.description}
                                </p>
                                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed border-l-2 border-[#ffbc0d]/30 pl-4 italic">
                                    {card.details}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center lg:hidden opacity-50 animate-pulse">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Swipe to explore →</span>
                </div>
            </div>
        </section>
    );
};

export default Values;
