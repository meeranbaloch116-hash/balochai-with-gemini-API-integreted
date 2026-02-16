
import React from 'react';
import { AppTab } from '../types.ts';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems: { id: AppTab; label: string; icon: string; desc: string }[] = [
    { id: 'home', label: 'Bunjáh', icon: 'fa-house', desc: 'Log' },
    { id: 'chat', label: 'Gapp o Trán', icon: 'fa-message', desc: 'AI Góngal' },
    { id: 'translate', label: 'Zobánmát', icon: 'fa-language', desc: 'English o Balóchi' },
    { id: 'grammar', label: 'Zobán-e-Dastóor', icon: 'fa-spell-check', desc: 'Grammar o Galkhur' },
    { id: 'explore', label: 'Rabédag Hub', icon: 'fa-landmark', desc: 'Tawárich o Dastóor' },
    { id: 'art', label: 'Aks Sház', icon: 'fa-palette', desc: 'Sankat o Labz' },
  ];

  return (
    <aside className="w-20 md:w-72 border-r bg-white h-full flex flex-col shrink-0 z-[60]">
      <div className="p-6 hidden md:block">
        <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
          <p className="text-emerald-800 text-xs font-bold uppercase tracking-widest mb-1">Balochi Zoban</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <p className="text-emerald-900 font-semibold text-sm">Zindag o Páyandah</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
                : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${
              activeTab === item.id ? 'bg-white/20' : 'bg-slate-100 group-hover:bg-white'
            }`}>
              <i className={`fa-solid ${item.icon} text-lg`}></i>
            </div>
            <div className="hidden md:block text-left">
              <p className="font-bold text-sm">{item.label}</p>
              <p className={`text-[10px] ${activeTab === item.id ? 'text-emerald-100' : 'text-slate-400'}`}>
                {item.desc}
              </p>
            </div>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t">
        <div className="hidden md:flex flex-col gap-2 p-4 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-xs text-slate-500 text-center">"Balóchi zobán o rabédagay báz bahaén mírás."</p>
        </div>
        <div className="flex justify-center md:justify-start gap-4 mt-4 px-2">
          <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors"><i className="fa-brands fa-github text-xl"></i></a>
          <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors"><i className="fa-brands fa-twitter text-xl"></i></a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
