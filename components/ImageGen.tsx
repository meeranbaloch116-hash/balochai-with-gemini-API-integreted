
import React, { useState } from 'react';
import { balochiService } from '../geminiService.ts';

const ImageGen: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generate = async () => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const url = await balochiService.generateHeritageArt(prompt);
      setImageUrl(url);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "Balochi traditional male dress with Bugti turban",
    "Detailed Balochi female embroidery patterns",
    "Hingol National Park at sunset",
    "Traditional Balochi Saji preparation outdoors",
    "Majestic camels in the Makran desert"
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-800">Rabédag-e-Aks Sház</h2>
        <p className="text-slate-500">Balóchi rabédagay báz bahaén aksán AI a tayár kanit</p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 space-y-6">
        <div className="flex gap-4">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Yek májaray bárwá likit (e.g. 'Balochi nomadic family')..."
            className="flex-1 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
          <button
            onClick={generate}
            disabled={isLoading || !prompt.trim()}
            className="px-8 balochi-gradient text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <><i className="fa-solid fa-sparkles"></i> Aks Sház Kan</>
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => setPrompt(s)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-emerald-50 text-slate-500 hover:text-emerald-700 text-xs font-medium rounded-full border border-slate-200 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="aspect-video w-full bg-slate-200 rounded-3xl overflow-hidden border-4 border-white shadow-2xl relative">
        {imageUrl ? (
          <img src={imageUrl} alt="Generated Art" className="w-full h-full object-cover" />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center">
            {isLoading ? (
              <div className="space-y-6 flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-emerald-600 font-bold animate-pulse">Aks tayár bayagá int...</p>
              </div>
            ) : (
              <>
                <i className="fa-solid fa-palette text-6xl mb-4 opacity-10"></i>
                <p className="max-w-xs">Tary aks edá káyit. Lotfan yek balóchi májar likit.</p>
              </>
            )}
          </div>
        )}
      </div>

      {imageUrl && (
        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 flex items-center gap-2 transition-all shadow-sm">
            <i className="fa-solid fa-download"></i> Lair kan
          </button>
          <button className="px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 flex items-center gap-2 transition-all shadow-sm">
            <i className="fa-solid fa-share"></i> Share kan
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageGen;
