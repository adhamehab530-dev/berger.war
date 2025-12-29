
import React, { useState } from 'react';
import { getBattleRecommendation } from '../services/geminiService';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../constants';

interface CommanderPanelProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

const CommanderPanel: React.FC<CommanderPanelProps> = ({ lang, isOpen, onClose }) => {
  const [mood, setMood] = useState('');
  const [hunger, setHunger] = useState(5);
  const [recommendation, setRecommendation] = useState<{title: string, ration: string, commanderMessage: string} | null>(null);
  const [loading, setLoading] = useState(false);
  const t = (key: string) => UI_TRANSLATIONS[key]?.[lang] || key;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const rec = await getBattleRecommendation(mood, hunger, lang);
    setRecommendation(rec);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-2xl bg-zinc-900 border-2 border-yellow-500 p-8 shadow-[0_0_50px_rgba(234,179,8,0.2)]">
        <button onClick={onClose} className="absolute top-4 left-4 text-zinc-500 hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {!recommendation ? (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-black text-yellow-500 uppercase italic">{t('hq_command')}</h2>
              <p className="text-zinc-400 uppercase text-xs font-bold tracking-widest">Identify status, soldier</p>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold uppercase tracking-widest text-zinc-500">{t('commander_mood')}</label>
              <input 
                type="text" 
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder={t('commander_mood_placeholder')}
                className="w-full bg-zinc-950 border border-zinc-800 p-4 text-white focus:border-yellow-500 outline-none transition-all italic"
                required
              />
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold uppercase tracking-widest text-zinc-500">{t('commander_fuel')}: {hunger}</label>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={hunger}
                onChange={(e) => setHunger(parseInt(e.target.value))}
                className="w-full accent-yellow-500"
              />
              <div className="flex justify-between text-[10px] text-zinc-600 font-bold uppercase">
                <span>{t('commander_snacks')}</span>
                <span>{t('commander_brutal')}</span>
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-yellow-500 text-black font-black py-4 uppercase tracking-widest hover:bg-yellow-400 transition-all flex items-center justify-center gap-3"
            >
              {loading ? t('commander_calling') : t('commander_call')}
            </button>
          </form>
        ) : (
          <div className="space-y-8 animate-in fade-in zoom-in duration-300">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-yellow-500 uppercase">{recommendation.title}</h2>
              <div className="h-px w-20 bg-yellow-500 mx-auto"></div>
            </div>

            <div className="bg-zinc-950 p-6 border-r-4 border-yellow-500 italic">
              <p className="text-lg text-white mb-4 leading-relaxed">"{recommendation.commanderMessage}"</p>
              <p className="text-yellow-500 font-bold uppercase text-xs">Unit: {recommendation.ration}</p>
            </div>

            <button 
              onClick={() => setRecommendation(null)}
              className="w-full border border-yellow-500 text-yellow-500 font-bold py-3 uppercase text-xs tracking-widest hover:bg-yellow-500 hover:text-black transition-all"
            >
              {t('commander_new_orders')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommanderPanel;
