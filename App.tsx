
import React, { useState } from 'react';
import { AppTab } from './types.ts';
import Sidebar from './components/Sidebar.tsx';
import Chat from './components/Chat.tsx';
import Translator from './components/Translator.tsx';
import CultureExplore from './components/CultureExplore.tsx';
import ImageGen from './components/ImageGen.tsx';
import Home from './components/Home.tsx';
import GrammarFix from './components/GrammarFix.tsx';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home setActiveTab={setActiveTab} />;
      case 'chat': return <Chat />;
      case 'translate': return <Translator />;
      case 'grammar': return <GrammarFix />;
      case 'explore': return <CultureExplore />;
      case 'art': return <ImageGen />;
      default: return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 overflow-hidden">
      {/* Sidebar for Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className="h-16 border-b bg-white flex items-center px-8 justify-between shrink-0 z-50">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <h1 className="font-bold text-xl text-slate-900 tracking-tight">Balóchi AI <span className="text-emerald-600 font-normal">Labz</span></h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
            <span className="flex items-center gap-1"><i className="fa-solid fa-globe"></i> Balóchi / English</span>
            <span className="flex items-center gap-1"><i className="fa-solid fa-shield-halved"></i> Rázdári</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
