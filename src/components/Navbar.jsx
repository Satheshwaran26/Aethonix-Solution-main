import React from 'react';
import { Sun, Moon } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="sticky border-b border-black/5 dark:border-white/5 top-0 z-[100] w-full px-[4vw] py-[1.25rem] bg-transparent transition-colors duration-500">

      <div className="relative flex items-center justify-between w-full mx-auto max-w-7xl">

        {/* LEFT - LOGO */}
        <a href="#" className="flex items-center z-10">
          <img
            src={logoImg}
            alt="Aethonix Logo"
            className="h-10 md:h-14 w-auto object-contain mix-blend-multiply transition-all duration-500 dark:invert dark:brightness-150 dark:mix-blend-screen"
          />
        </a>

        {/* CENTER - PREMIUM GLASS CAPSULE LINKS */}
        <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2 bg-slate-500/5 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 p-1.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.03)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
          {['Services', 'Solutions', 'Company'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative px-6 py-2 text-[0.8rem] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400 transition-all duration-300 hover:text-slate-900 dark:hover:text-white rounded-full hover:bg-white dark:hover:bg-white/10 no-underline"
            >
              {item}
            </a>
          ))}
        </div>

        {/* RIGHT - ACTIONS */}
        <div className="flex items-center gap-4 md:gap-6 z-10">
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-all duration-300 hover:scale-110 active:scale-95"
            onClick={toggleTheme}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button className="relative overflow-hidden group bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-3 md:px-4 py-3 rounded-full font-bold text-md transition-all duration-300 hover:-translate-y-0.5">
            <span className="relative z-10">Contact </span>

          </button>
        </div>

      </div>
    </nav>
  );
}