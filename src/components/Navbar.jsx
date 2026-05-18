import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo.png';

export default function Navbar({ theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', isRoute: true },
    { name: 'Kits', path: '/kits', isRoute: true },
    { name: 'Collaboration', path: '/collaboration', isRoute: true },
    { name: 'Team', path: '/team', isRoute: true },
  ];

  return (
    <nav className={`fixed top-0 z-[100] w-full transition-all duration-500 ${scrolled ? 'py-3 bg-white/80 dark:bg-[#000]/80 backdrop-blur-2xl border-b border-slate-200/50 dark:border-white/10 shadow-sm dark:shadow-none' : 'py-5 bg-transparent border-transparent'}`}>
      <div className="relative flex items-center justify-between w-full mx-auto max-w-7xl px-6 md:px-[4vw]">

        {/* LEFT - LOGO */}
        <Link to="/" className="flex items-center gap-3 z-[110] group no-underline">
          <img
            src={logoImg}
            alt="Aethonix Logo"
            className="h-8 md:h-10 w-auto object-contain transition-transform duration-500 dark:brightness-110 group-hover:scale-105"
          />
          <span className="text-sm md:text-base font-black tracking-tight leading-tight text-slate-900 dark:text-white transition-colors uppercase">
            Aethonix<br />Solutions
          </span>
        </Link>

        {/* CENTER - LINKS (DESKTOP) */}
        <div className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2 bg-slate-100/50 dark:bg-white/[0.03] p-1.5 rounded-full border border-slate-200/50 dark:border-white/5 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            const Component = link.isRoute ? Link : 'a';
            return (
              <Component
                key={link.name}
                to={link.isRoute ? link.path : undefined}
                href={!link.isRoute ? link.path : undefined}
                className={`relative px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${isActive ? 'bg-white dark:bg-[#ffbc0d]/10 text-[#ffbc0d] shadow-sm dark:shadow-none' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-[#ffbc0d] hover:bg-slate-200/50 dark:hover:bg-white/5'}`}
              >
                {link.name}
              </Component>
            );
          })}
        </div>

        {/* RIGHT - ACTIONS (DESKTOP) */}
        <div className="hidden md:flex items-center gap-3 z-10">
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 dark:bg-white/5 hover:bg-[#ffbc0d]/10 dark:hover:bg-[#ffbc0d]/10 transition-all duration-300 hover:scale-105 active:scale-95 border border-slate-200/50 dark:border-white/5 cursor-pointer text-slate-600 dark:text-[#ffbc0d] shadow-sm dark:shadow-none"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <a href="/#contact" className="group bg-[#ffbc0d] text-black px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105 shadow-md flex items-center gap-2 no-underline">
            Connect
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* MOBILE - HAMBURGER CONTROLS */}
        <div className="flex lg:hidden items-center gap-3 z-[110]">
          <button
            className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-50 dark:bg-white/5 border border-slate-200/50 dark:border-white/5 cursor-pointer text-slate-600 dark:text-slate-300 shadow-sm"
            onClick={toggleTheme}
          >
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 dark:bg-white/5 border border-slate-200/50 dark:border-white/5 cursor-pointer text-slate-900 dark:text-white shadow-sm"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN TRAY */}
      <div
        className={`lg:hidden fixed top-[76px] left-4 right-4 rounded-3xl bg-white/95 dark:bg-[#111]/95 backdrop-blur-3xl border border-slate-200/50 dark:border-white/10 shadow-2xl transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top ${mobileMenuOpen ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-4 invisible'}`}
      >
        <div className="flex flex-col p-4 gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            const Component = link.isRoute ? Link : 'a';
            return (
              <Component
                key={link.name}
                to={link.isRoute ? link.path : undefined}
                href={!link.isRoute ? link.path : undefined}
                className={`p-4 rounded-2xl text-base font-bold transition-all ${isActive ? 'bg-[#ffbc0d]/10 text-[#ffbc0d]' : 'text-slate-600 dark:text-slate-400 hover:text-[#ffbc0d] active:bg-slate-50 dark:active:bg-white/5'} no-underline`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Component>
            );
          })}
          <a href="/#contact" onClick={() => setMobileMenuOpen(false)} className="mt-2 w-full bg-[#ffbc0d] text-black py-4 rounded-2xl text-base font-bold text-center shadow-md no-underline">
            Get in Touch
          </a>
        </div>
      </div>
    </nav>
  );
}