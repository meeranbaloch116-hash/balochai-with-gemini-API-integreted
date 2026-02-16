
import React, { useState } from 'react';
import { balochiService } from '../geminiService.ts';
import { TranslationResult } from '../types.ts';

const Translator: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [toBalochi, setToBalochi] = useState(true);

  const handleTranslate = async () => {
    if (!text.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const res = await balochiService.translate(text, toBalochi);
      setResult(res);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const swap = () => {
    setToBalochi(!toBalochi);
    setText(result ? (toBalochi ? result.balochi : result.english) : '');
    setResult(null);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-4">
            <div className="text-sm font-bold bg-slate-100 px-4 py-2 rounded-full text-slate-600">
              {toBalochi ? 'English' : 'Balóchi'}
            </div>
            <button onClick={swap} className="w-10 h-10 rounded-full hover:bg-emerald-50 text-emerald-600 transition-colors flex items-center justify-center">
              <i className="fa-solid fa-right-left"></i>
            </button>
            <div className="text-sm font-bold bg-emerald-50 px-4 py-2 rounded-full text-emerald-700">
              {toBalochi ? 'Balóchi' : 'English'}
            </div>
          </div>
          <h2 className="text-lg font-bold text-slate-800">Zobán Badlókk</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Tawárich-e-Labz</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={toBalochi ? "English edá likit..." : "Balochi (Arabic script) edá likit..."}
              className={`w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-lg resize-none ${!toBalochi ? 'balochi-font' : ''}`}
            />
            <button
              onClick={handleTranslate}
              disabled={isLoading || !text.trim()}
              className="w-full py-4 balochi-gradient text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <><i className="fa-solid fa-wand-magic-sparkles"></i> Badlókk Kan</>
              )}
            </button>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Natijah</label>
            <div className="w-full h-48 p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl overflow-y-auto">
              {!result && !isLoading && (
                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                  <i className="fa-solid fa-language text-4xl mb-2 opacity-20"></i>
                  <p className="text-sm">Natijah edá káyit</p>
                </div>
              )}
              {result && (
                <div className="space-y-4">
                  <div>
                    <p className={`text-2xl font-bold text-emerald-900 ${toBalochi ? 'balochi-font' : ''}`}>
                      {toBalochi ? result.balochi : result.english}
                    </p>
                  </div>
                  {toBalochi && (
                    <div className="bg-white/60 p-3 rounded-xl border border-emerald-200">
                      <p className="text-xs font-bold text-emerald-600 mb-1 uppercase">Wánag-e-Tawár</p>
                      <p className="text-sm text-slate-700 italic">{result.romanization}</p>
                    </div>
                  )}
                </div>
              )}
              {isLoading && (
                <div className="h-full flex items-center justify-center">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-emerald-300 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-emerald-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-emerald-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              )}
            </div>
            
            {result && (
              <div className="flex gap-2">
                <button 
                  onClick={() => navigator.clipboard.writeText(toBalochi ? result.balochi : result.english)}
                  className="flex-1 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-copy"></i> Nakal
                </button>
                <button 
                  className="flex-1 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-volume-high"></i> Gósh-dár
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Drót o Mayár', text: 'Salam', translation: 'Hello' },
          { label: 'Izzat', text: 'Minatwaraan', translation: 'Thank you' },
          { label: 'Wésh-háli', text: 'Taw washen?', translation: 'Are you well?' }
        ].map((item, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between group hover:border-emerald-200 transition-colors cursor-pointer" onClick={() => setText(item.translation)}>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">{item.label}</p>
              <p className="font-bold text-emerald-700">{item.text}</p>
            </div>
            <p className="text-xs text-slate-500">{item.translation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Translator;
