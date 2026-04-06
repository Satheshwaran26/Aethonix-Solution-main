import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './App.css';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    // Explicitly toggle Tailwind's global HTML strict 'dark' class
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="h-screen flex flex-col relative overflow-hidden transition-colors duration-300 bg-white dark:bg-[#0b0c10] text-[#111827] dark:text-[#f8fafc]">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
    </div>
  );
}

export default App;
