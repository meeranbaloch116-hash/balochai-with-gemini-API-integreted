
import React from 'react';
import { AppTab } from '../types';

interface HomeProps {
  setActiveTab: (tab: AppTab) => void;
}

const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  return (
    <div className="space-y-16 py-10">
      {/* Hero Section */}
      <section className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold border border-emerald-100 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Balóchi Zobánay Nókén Dastag
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">
          Balóchi AI <span className="text-emerald-600 italic">Labz</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Wati zobán o rabédagay mírásá AI ay komaká zindag bidárit. Gón Chakar AI a gapp o trán kanit o Balóchi labzankay tary aksán sház kanit.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => setActiveTab('chat')}
            className="px-8 py-4 balochi-gradient text-white rounded-2xl font-bold shadow-xl shadow-emerald-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <i className="fa-solid fa-comments"></i> Gapp o Trán
          </button>
          <button 
            onClick={() => setActiveTab('explore')}
            className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold shadow-lg hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            <i className="fa-solid fa-compass"></i> Rabédag Shóház
          </button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:border-emerald-200 transition-all group">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:balochi-gradient group-hover:text-white transition-all">
            <i className="fa-solid fa-language"></i>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Zobán Badlókk</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            English o Balóchi zobánáni tahá badlókk kanit. Roman Balóchi phonetics ham maysar ant.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:border-emerald-200 transition-all group">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:balochi-gradient group-hover:text-white transition-all">
            <i className="fa-solid fa-palette"></i>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Aks Sház</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Balóchi doch o rabédagay báz bahaén aksán AI ay komaká tayár kanit.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:border-emerald-200 transition-all group">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:balochi-gradient group-hover:text-white transition-all">
            <i className="fa-solid fa-book-open"></i>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Labzank o Shayar</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Mast Tawakali o Mulla Fazulay shayaráni bárwá hál o ahwál barit.
          </p>
        </div>
      </section>

      {/* Cultural Showcase */}
      <section className="bg-emerald-900 rounded-[3rem] overflow-hidden relative shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-10"></div>
        <div className="grid md:grid-cols-2">
          <div className="p-12 md:p-20 space-y-6 relative z-10">
            <h2 className="text-4xl font-black text-white leading-tight">Balóchi Rabédagay<br/>Tawárich</h2>
            <p className="text-emerald-100 text-lg leading-relaxed">
              Balóchistánay daryá, koh o desertáni báz bahaén tawárich int. AI ay komaká ey mírásá shóház kanit.
            </p>
            <button 
              onClick={() => setActiveTab('explore')}
              className="bg-white text-emerald-900 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-50 transition-all"
            >
              Hál o Ahwál Barit
            </button>
          </div>
          <div className="h-full min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1541410965313-d53b3c16ef17?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" 
              alt="Balochistan Landscape"
            />
          </div>
        </div>
      </section>
      
      {/* Footer / Stats */}
      <footer className="pt-10 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-sm font-medium">Balóchi AI Labz © 2025 • Mírás o Nókén Tékno-lóji</p>
      </footer>
    </div>
  );
};

export default Home;
