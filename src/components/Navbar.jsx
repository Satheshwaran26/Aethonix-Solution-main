import React, { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar({ theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky border-b border-black/5 dark:border-white/5 top-0 z-[100] w-full px-6 md:px-[4vw] py-[1rem] bg-white/80 dark:bg-[#0b0c10]/80 backdrop-blur-xl transition-all duration-500">
      <div className="relative flex items-center justify-between w-full mx-auto max-w-7xl">

        {/* LEFT - LOGO */}
        <a href="#" className="flex items-center z-[110]">
          <img
            src={logoImg}
            alt="Aethonix Logo"
            className="h-8 md:h-12 w-auto object-contain mix-blend-multiply transition-all duration-500 dark:invert dark:brightness-150 dark:mix-blend-screen"
          />
        </a>

        {/* CENTER - LINKS (DESKTOP) */}
        <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {['Services', 'Solutions', 'Company'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-[0.9rem] font-semibold text-slate-500 dark:text-slate-400 transition-colors duration-300 hover:text-slate-900 dark:hover:text-white group no-underline"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-slate-900 dark:bg-white transition-all duration-300 group-hover:w-full rounded-full"></span>
            </a>
          ))}
        </div>

        {/* RIGHT - ACTIONS (DESKTOP) */}
        <div className="hidden md:flex items-center gap-4 md:gap-6 z-10">
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-all duration-300 hover:scale-110 active:scale-95 border-none cursor-pointer text-slate-600 dark:text-slate-300"
            onClick={toggleTheme}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button className="relative overflow-hidden group bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg border-none cursor-pointer">
            <span className="relative z-10">Contact</span>
          </button>
        </div>

        {/* MOBILE - HAMBURGER CONTROLS */}
        <div className="flex md:hidden items-center gap-3 z-[110]">
          <button
            className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 dark:bg-white/5 border-none cursor-pointer text-slate-600 dark:text-slate-300"
            onClick={toggleTheme}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <button 
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/5 border-none cursor-pointer text-slate-900 dark:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN TRAY */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-[#0b0c10]/95 backdrop-blur-2xl border-b border-black/5 dark:border-white/5 shadow-xl transition-all duration-300 ease-in-out origin-top ${mobileMenuOpen ? 'opacity-100 scale-y-100 py-6' : 'opacity-0 scale-y-0 py-0 overflow-hidden'}`}
      >
        <div className="flex flex-col items-center gap-6 px-6">
          {['Services', 'Solutions', 'Company'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[1.15rem] font-bold tracking-wide text-slate-700 dark:text-slate-300 no-underline hover:text-black dark:hover:text-white transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="w-full mt-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3.5 rounded-xl font-bold text-[1rem] border-none shadow-md cursor-pointer">
            Contact Sales
          </button>
        </div>
      </div>
    </nav>
  );
}