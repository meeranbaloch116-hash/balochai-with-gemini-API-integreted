
import React, { useState, useEffect } from 'react';
import { balochiService } from '../geminiService.ts';

interface CorrectionPair {
  incorrect: string;
  correct: string;
}

const GrammarFix: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [correctedText, setCorrectedText] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Training Data states
  const [trainingPairs, setTrainingPairs] = useState<CorrectionPair[]>([]);
  const [newIncorrect, setNewIncorrect] = useState('');
  const [newCorrect, setNewCorrect] = useState('');
  const [showTrainingPanel, setShowTrainingPanel] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('balochi_training_data');
    if (saved) setTrainingPairs(JSON.parse(saved));
  }, []);

  const saveTrainingData = () => {
    if (!newIncorrect.trim() || !newCorrect.trim()) return;
    const updated = [...trainingPairs, { incorrect: newIncorrect, correct: newCorrect }];
    setTrainingPairs(updated);
    localStorage.setItem('balochi_training_data', JSON.stringify(updated));
    setNewIncorrect('');
    setNewCorrect('');
  };

  const removeTrainingPair = (index: number) => {
    const updated = trainingPairs.filter((_, i) => i !== index);
    setTrainingPairs(updated);
    localStorage.setItem('balochi_training_data', JSON.stringify(updated));
  };

  const handleFix = async () => {
    if (!inputText.trim() || isLoading) return;
    setIsLoading(true);
    try {
      // We pass the training pairs to the service to "teach" it
      const result = await balochiService.fixGrammar(inputText, trainingPairs);
      setCorrectedText(result.corrected);
      setExplanation(result.explanation);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Zobán-e-Dastóor</h2>
          <p className="text-slate-500">Balóchi grammar o galkhuray badlókk kanit</p>
        </div>
        <button 
          onClick={() => setShowTrainingPanel(!showTrainingPanel)}
          className={`px-6 py-2 rounded-xl font-bold transition-all flex items-center gap-2 border ${
            showTrainingPanel ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-emerald-600 border-emerald-100 hover:bg-emerald-50'
          }`}
        >
          <i className="fa-solid fa-brain"></i> AI Training Data
        </button>
      </div>

      {showTrainingPanel && (
        <div className="bg-emerald-900 text-white p-8 rounded-3xl shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold">Training Data Contribute</h3>
              <p className="text-emerald-200 text-sm">AI a balóchi zobánay badal o rástiay bárwá hél dehókk kanit</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-emerald-300 uppercase">Ghalat (Incorrect)</label>
              <input 
                value={newIncorrect}
                onChange={(e) => setNewIncorrect(e.target.value)}
                placeholder="Ghalat Balóchi..."
                className="w-full bg-white/10 border border-white/20 rounded-xl p-3 outline-none focus:bg-white/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-emerald-300 uppercase">Rást (Correct)</label>
              <div className="flex gap-2">
                <input 
                  value={newCorrect}
                  onChange={(e) => setNewCorrect(e.target.value)}
                  placeholder="Rást Balóchi..."
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl p-3 outline-none focus:bg-white/20"
                />
                <button 
                  onClick={saveTrainingData}
                  className="px-4 bg-white text-emerald-900 rounded-xl font-bold hover:bg-emerald-50 transition-all"
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
            </div>
          </div>

          {trainingPairs.length > 0 && (
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs font-bold text-emerald-300 uppercase mb-3">Saved Context</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-32 overflow-y-auto pr-2">
                {trainingPairs.map((pair, idx) => (
                  <div key={idx} className="bg-white/5 p-3 rounded-lg border border-white/10 flex justify-between items-center group">
                    <div className="text-xs">
                      <span className="text-red-300 line-through mr-2">{pair.incorrect}</span>
                      <i className="fa-solid fa-arrow-right text-[10px] mx-2 opacity-30"></i>
                      <span className="text-emerald-300 font-bold">{pair.correct}</span>
                    </div>
                    <button onClick={() => removeTrainingPair(idx)} className="opacity-0 group-hover:opacity-100 text-white/50 hover:text-red-300 transition-all">
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <i className="fa-solid fa-pen-to-square text-emerald-600"></i> Likit
            </h3>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Wati balóchi gapp o tráná edá likit ta AI ey rásti o grammará check kanit..."
              className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-lg resize-none balochi-font"
            />
            <button
              onClick={handleFix}
              disabled={isLoading || !inputText.trim()}
              className="w-full py-4 balochi-gradient text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <><i className="fa-solid fa-wand-magic-sparkles"></i> Grammar Rást Kan</>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 min-h-[300px] flex flex-col">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
              <i className="fa-solid fa-check-double text-emerald-600"></i> Rásti o Galkhur
            </h3>
            
            {!correctedText && !isLoading ? (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 opacity-50">
                <i className="fa-solid fa-spell-check text-5xl mb-4"></i>
                <p>Natijah edá káyit</p>
              </div>
            ) : (
              <div className="space-y-6 flex-1">
                {isLoading ? (
                  <div className="space-y-4 animate-pulse">
                    <div className="h-6 bg-slate-100 rounded-full w-3/4"></div>
                    <div className="h-20 bg-slate-50 rounded-2xl w-full"></div>
                  </div>
                ) : (
                  <>
                    <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                      <p className="text-xs font-bold text-emerald-600 uppercase mb-2">Rástén Balóchi</p>
                      <p className="text-2xl font-bold text-emerald-900 balochi-font leading-relaxed">
                        {correctedText}
                      </p>
                    </div>
                    {explanation && (
                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-2">Chayá Rást Bot?</p>
                        <p className="text-sm text-slate-600 leading-relaxed italic">
                          {explanation}
                        </p>
                      </div>
                    )}
                    <button 
                      onClick={() => navigator.clipboard.writeText(correctedText)}
                      className="w-full py-3 border border-slate-200 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <i className="fa-solid fa-copy"></i> Nakal Kan
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrammarFix;
