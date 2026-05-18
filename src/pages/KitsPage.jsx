import React from 'react';
import Kits from '../components/Kits';
import GetInTouch from '../components/GetInTouch';
import Footer from '../components/Footer';

const KitsPage = () => {
  return (
    <main className="bg-white dark:bg-[#000] min-h-screen transition-colors duration-500 pt-32 pb-20">
      {/* Elegant Header */}
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <div className="max-w-2xl">
          <h4 className="text-[#ffbc0d] font-bold tracking-[0.3em] uppercase text-[10px] mb-6">Equipment</h4>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            Our Bootcamp <span className="text-[#ffbc0d] dark:text-[#ffbc0d]">Hardware</span>
          </h1>
          <div className="h-1 w-20 bg-[#ffbc0d] mt-8 mb-8" />
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">
            Professional kits engineered for hands-on innovation. We provide the tools you need to bridge the gap between concept and reality.
          </p>
        </div>
      </div>

      {/* Simple Grid */}
      <section className="mb-40">
        <Kits />
      </section>

      {/* Final CTA & Footer */}
      <GetInTouch />
      
    </main>
  );
};

export default KitsPage;
