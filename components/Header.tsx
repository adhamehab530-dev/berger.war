
import React from 'react';
import { UI_TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  cartCount: number;
  onOpenCart: () => void;
  onOpenCommander: () => void;
}

const Header: React.FC<HeaderProps> = ({ lang, cartCount, onOpenCart, onOpenCommander }) => {
  const t = (key: string) => UI_TRANSLATIONS[key]?.[lang] || key;

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b-2 border-yellow-500/30 px-4 py-2 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-4">
        {/* Tactical Text Logo: [WAR BERGER] */}
        <div className="relative group cursor-pointer select-none">
          <div className={`flex flex-col ${lang === 'ar' ? 'items-start md:items-center' : 'items-start'}`}>
            <span className="text-[9px] text-yellow-500 font-black tracking-[0.5em] uppercase mb-[-2px] opacity-70 ml-1">
              {t('hq_command')}
            </span>
            <h1 className="text-2xl md:text-4xl font-black italic tracking-tighter uppercase font-stencil text-white flex items-center group-hover:drop-shadow-[0_0_15px_rgba(250,204,21,0.4)] transition-all">
              <span className="text-yellow-500">[</span>
              <span className="text-yellow-500 px-1">WAR</span>
              <span className="text-white px-1">BERGER</span>
              <span className="text-yellow-500">]</span>
            </h1>
          </div>
          <div className="absolute -inset-1 bg-yellow-500/5 blur-xl group-hover:bg-yellow-500/10 transition-all rounded-full"></div>
        </div>
        
        <div className="hidden sm:block border-r border-zinc-800 h-10 mx-2"></div>
        
        <div className="hidden md:block">
          <p className="text-[10px] text-zinc-500 font-black tracking-[0.4em] uppercase leading-none">{t('elite_rations')}</p>
          <p className="text-[9px] text-zinc-600 font-bold uppercase mt-1">{t('active_service')}</p>
        </div>
      </div>

      <nav className="flex items-center gap-4">
        <button 
          onClick={onOpenCommander}
          className="hidden lg:flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-yellow-500 px-5 py-2.5 rounded-sm border border-yellow-500/40 transition-all text-xs font-black uppercase tracking-widest"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
          </span>
          {t('ops_center')}
        </button>
        <button 
          onClick={onOpenCart}
          className="relative p-3 bg-yellow-500 text-black rounded-sm hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(250,204,21,0.3)] active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {cartCount > 0 && (
            <span className={`absolute -top-2 -right-2 bg-red-600 text-white text-[11px] font-black px-2 py-0.5 rounded-full border-2 border-black animate-bounce`}>
              {cartCount}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
};

export default Header;
