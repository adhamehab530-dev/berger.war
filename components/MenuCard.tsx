
import React from 'react';
import { MenuItem, Language } from '../types';
import { UI_TRANSLATIONS } from '../constants';

interface MenuCardProps {
  item: MenuItem;
  lang: Language;
  onAddToCart: (item: MenuItem) => void;
  onShowDetails: (item: MenuItem) => void;
}

const MenuCard: React.FC<MenuCardProps> = ({ item, lang, onAddToCart, onShowDetails }) => {
  const t = (key: string) => UI_TRANSLATIONS[key]?.[lang] || key;

  return (
    <div className="group relative bg-zinc-900 border border-zinc-800 hover:border-yellow-500/50 transition-all duration-300 overflow-hidden shadow-lg flex flex-col h-full">
      <div 
        className="h-48 overflow-hidden relative cursor-pointer"
        onClick={() => onShowDetails(item)}
      >
        <img 
          src={item.image} 
          alt={item.name[lang]} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 grayscale-[0.2] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className={`absolute bottom-2 ${lang === 'ar' ? 'right-3' : 'left-3'}`}>
          <span className="text-yellow-500 font-black text-xl">{item.price} {lang === 'ar' ? 'ج.م' : 'EGP'}</span>
        </div>
        {item.spicyLevel !== undefined && item.spicyLevel > 0 && (
          <div className={`absolute top-2 ${lang === 'ar' ? 'left-2' : 'right-2'} bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase rounded flex items-center gap-1`}>
            <span>🔥</span> {item.spicyLevel > 1 ? (lang === 'ar' ? 'خطر' : 'Danger') : (lang === 'ar' ? 'حار' : 'Hot')}
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <h3 
          className="text-lg font-bold uppercase tracking-tight text-white mb-1 font-stencil cursor-pointer hover:text-yellow-500 transition-colors"
          onClick={() => onShowDetails(item)}
        >
          {item.name[lang]}
        </h3>
        <p className="text-zinc-400 text-sm mb-4 h-10 line-clamp-2 leading-relaxed">
          {item.description[lang]}
        </p>
        
        <div className="mt-auto">
          <button 
            onClick={() => onAddToCart(item)}
            className="w-full bg-zinc-800 hover:bg-yellow-500 hover:text-black text-white font-bold py-2 px-4 transition-colors uppercase text-sm font-bold"
          >
            {t('add_to_arsenal')}
          </button>
        </div>
      </div>
      
      <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl group-hover:bg-yellow-500/20 transition-all pointer-events-none"></div>
    </div>
  );
};

export default MenuCard;
