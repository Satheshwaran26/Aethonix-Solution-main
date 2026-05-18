import React from 'react';
import { Phone, Mail, Globe, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-[#000] border-t border-slate-100 dark:border-white/10 pt-20 pb-10 transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
                    
                    {/* Branding - 6 columns */}
                    <div className="md:col-span-6 space-y-6">
                        <div className="flex items-center gap-4">
                            <img src={logo} alt="Aethonix Logo" className="h-10 w-auto object-contain dark:brightness-110" />
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Aethonix Solutions
                            </h2>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 max-w-lg text-base leading-relaxed">
                            <span className="font-bold">Aethonix Solutions</span> is a technology startup based in Coimbatore, Tamil Nadu, India, specializing in robotics, Internet of Things (IoT), and assistive technology. Founded around 2025 by Anush Rajasekar, the company develops purpose-driven innovations such as bionic arms and smart automation systems aimed at improving rehabilitation and enhancing everyday life.
                        </p>
                    </div>

                    {/* Products - 3 columns */}
                    <div className="md:col-span-3">
                        <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-8">
                            PRODUCTS / SOLUTIONS
                        </h3>
                        <ul className="space-y-4">
                            {['Robotics Systems', 'Internet of Things (IoT) Solutions', 'Bionic Arms', 'Educational Robotics Kits'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-base text-slate-600 dark:text-slate-400 hover:text-[#ffbc0d] transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact - 3 columns */}
                    <div className="md:col-span-3">
                        <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-8">
                            CONTACT
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                                <Phone size={18} strokeWidth={1.5} className="text-slate-400" />
                                <span className="text-base">89036 56036</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                                <Mail size={18} strokeWidth={1.5} className="text-slate-400" />
                                <span className="text-base">aethonixsolutions@gmail.com</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                                <Globe size={18} strokeWidth={1.5} className="text-slate-400" />
                                <span className="text-base">_aethonix_solutions</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                                <MapPin size={18} strokeWidth={1.5} className="text-slate-400 mt-1" />
                                <span className="text-base">Coimbatore, TamilNadu, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-100 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-400 dark:text-slate-500">
                        &copy; 2026 Aethonix Solutions. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4 text-sm text-slate-400 dark:text-slate-500">
                        <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms & Conditions</a>
                        <span className="opacity-30">|</span>
                        <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy Policy</a>
                        <span className="opacity-30">|</span>
                        <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Return Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
