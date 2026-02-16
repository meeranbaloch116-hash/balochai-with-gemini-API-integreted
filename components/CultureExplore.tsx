
import React, { useState } from 'react';
import { balochiService } from '../geminiService.ts';

const CultureExplore: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<string>('Balochistan-e-Ahwál');
  const [content, setContent] = useState<string>('Yek májaray intikháb kanit ta Balochistanay bárwá hál barit.');
  const [isLoading, setIsLoading] = useState(false);

  const topics = [
    { id: 'History', label: 'Tawárich o Bunjáh', icon: 'fa-timeline' },
    { id: 'Food', label: 'Warág o Saji', icon: 'fa-utensils' },
    { id: 'Poetry', label: 'Shayari o Labzank', icon: 'fa-feather-pointed' },
    { id: 'Clothing', label: 'Poshák o Doch', icon: 'fa-shirt' },
    { id: 'Landscapes', label: 'Daryá o Koh', icon: 'fa-mountain-sun' },
  ];

  const explore = async (topic: string) => {
    setActiveTopic(topic);
    setIsLoading(true);
    try {
      const res = await balochiService.getCultureExploration(topic);
      setContent(res.text);
    } catch (error) {
      setContent("Hál maysar nabit.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-4 gap-6 h-full">
      <div className="md:col-span-1 space-y-3">
        <h2 className="text-lg font-bold text-slate-800 px-2 mb-4">Shóház</h2>
        {topics.map((t) => (
          <button
            key={t.id}
            onClick={() => explore(t.label)}
            className={`w-full p-4 rounded-2xl border transition-all flex items-center gap-3 ${
              activeTopic === t.label 
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg' 
                : 'bg-white border-slate-100 text-slate-600 hover:border-emerald-200'
            }`}
          >
            <i className={`fa-solid ${t.icon}`}></i>
            <span className="text-sm font-bold">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="md:col-span-3 bg-white rounded-3xl shadow-xl border border-slate-100 flex flex-col overflow-hidden">
        <div className="h-48 bg-emerald-900 relative overflow-hidden shrink-0">
          <img 
            src={`https://picsum.photos/seed/${activeTopic}/1200/600`} 
            className="w-full h-full object-cover opacity-60"
            alt="Culture"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 to-transparent"></div>
          <div className="absolute bottom-6 left-8">
            <h3 className="text-3xl font-bold text-white mb-1">{activeTopic}</h3>
            <p className="text-emerald-300 text-sm font-medium">Rabédag-e-Tawárich</p>
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto max-w-none">
          {isLoading ? (
            <div className="space-y-4 py-8">
              <div className="h-4 bg-slate-100 rounded-full w-3/4 animate-pulse"></div>
              <div className="h-4 bg-slate-100 rounded-full w-full animate-pulse"></div>
              <div className="h-4 bg-slate-100 rounded-full w-5/6 animate-pulse"></div>
              <div className="h-4 bg-slate-100 rounded-full w-4/5 animate-pulse"></div>
            </div>
          ) : (
            <div className="balochi-font balochi-content text-slate-700 whitespace-pre-wrap">
              {content}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CultureExplore;
