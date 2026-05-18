import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Loading from './components/Loading';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Innovation from './components/Innovation';
import Workshop from './components/Workshop';
import Values from './components/Values';
import Kits from './components/Kits';
import GetInTouch from './components/GetInTouch';
import Footer from './components/Footer';
import KitsPage from './pages/KitsPage';
import CollabPage from './pages/CollabPage';
import HeadsPage from './pages/HeadsPage';
import './App.css';

// This component ensures the window scrolls to the top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative transition-colors duration-300 bg-white dark:bg-[#000] text-[#111827] dark:text-[#f8fafc]">
        <ScrollToTop />

        (
        <>
          <Navbar theme={theme} toggleTheme={toggleTheme} />

          <main className="flex-grow">
            <Routes>
              {/* 1. THE LANDING PAGE (Main Site) */}
              <Route path="/" element={
                <div className="fade-in">
                  <Hero  />
                  <div id="about"><About /></div>
                  <div id="expertise"><Expertise /></div>
                  <div id="innovation"><Innovation /></div>
                  <div id="workshop"><Workshop /></div>
                  <div id="values"><Values /></div>
                  <div id="contact"><GetInTouch /></div>
                </div>
              } />

              {/* 2. THE SEPARATE PAGE (Kits Showcase) */}
              <Route path="/kits" element={<KitsPage />} />

              {/* 3. THE COLLABORATION PAGE */}
              <Route path="/collaboration" element={<CollabPage />} />

              {/* 4. THE TEAM PAGE */}
              <Route path="/team" element={<HeadsPage />} />

              {/* 4. 404 PAGE (Safety Catch) */}
              <Route path="*" element={
                <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
                  <h1 className="text-9xl font-black text-[#ffbc0d] mb-4">404</h1>
                  <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-widest">
                    Page Not Found
                  </h2>
                  <a href="/" className="px-12 py-5 bg-black dark:bg-white text-white dark:text-black font-black rounded-full hover:scale-105 transition-all tracking-widest text-xs">
                    BACK TO HOME
                  </a>
                </div>
              } />
            </Routes>
          </main>

          <Footer />
        </>
        )
      </div>
    </Router>
  );
}

export default App;
