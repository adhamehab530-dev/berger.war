
import React, { useState, useMemo, useEffect } from 'react';
import { MenuItem, Language, Ingredient } from '../types';
import { UI_TRANSLATIONS } from '../constants';

interface ItemDetailsProps {
  item: MenuItem | null;
  lang: Language;
  onClose: () => void;
  onAddToCart: (item: MenuItem, removedIngredients: string[], addedIngredients: Record<string, number>) => void;
}

const ItemDetails: React.FC<ItemDetailsProps> = ({ item, lang, onClose, onAddToCart }) => {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const t = (key: string) => UI_TRANSLATIONS[key]?.[lang] || key;

  useEffect(() => {
    if (item && item.ingredients) {
      const initial: Record<string, number> = {};
      item.ingredients.forEach(ing => {
        initial[ing.id] = 1;
      });
      setQuantities(initial);
    }
  }, [item]);

  const currentTotalPrice = useMemo(() => {
    if (!item) return 0;
    let total = item.price;
    Object.entries(quantities).forEach(([id, qty]) => {
      const ing = item.ingredients?.find(i => i.id === id);
      if (ing && ing.pricePerExtra && qty > 1) {
        total += ing.pricePerExtra * (qty - 1);
      }
    });
    return total;
  }, [item, quantities]);

  if (!item) return null;

  const updateQuantity = (id: string, delta: number, isCore: boolean) => {
    setQuantities(prev => {
      const current = prev[id] !== undefined ? prev[id] : 1;
      let next = current + delta;
      
      if (isCore && next < 1) next = 1;
      if (!isCore && next < 0) next = 0;
      if (next > 4) next = 4;
      
      return { ...prev, [id]: next };
    });
  };

  const removeIngredient = (id: string) => {
    setQuantities(prev => ({ ...prev, [id]: 0 }));
  };

  const restoreIngredient = (id: string) => {
    setQuantities(prev => ({ ...prev, [id]: 1 }));
  };

  const handleConfirmOrder = () => {
    const removedIngredients: string[] = [];
    const addedIngredients: Record<string, number> = {};

    Object.entries(quantities).forEach(([id, qty]) => {
      if (qty === 0) {
        removedIngredients.push(id);
      } else if (qty > 1) {
        addedIngredients[id] = qty - 1;
      }
    });

    onAddToCart(item, removedIngredients, addedIngredients);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300" 
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-4xl bg-zinc-950 border border-yellow-500/30 shadow-[0_0_100px_rgba(250,204,21,0.1)] overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-black/50 border border-white/10 hover:border-yellow-500 text-white hover:text-yellow-500 transition-all rounded-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="md:w-1/2 h-64 md:h-auto relative overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name[lang]} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
          <div className="absolute top-8 left-8 border-t border-l border-yellow-500 w-12 h-12 opacity-50"></div>
          <div className="absolute bottom-8 right-8 border-b border-r border-yellow-500 w-12 h-12 opacity-50"></div>
        </div>

        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center space-y-8 max-h-[90vh] overflow-y-auto">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-yellow-500 text-[10px] font-black uppercase tracking-[0.4em]">{item.category}</span>
              <div className="h-px flex-1 bg-yellow-500/20"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-black italic uppercase font-stencil text-white tracking-tighter">
              {item.name[lang]}
            </h2>
            <div className="flex items-baseline gap-2">
              <p className="text-yellow-500 font-black text-3xl transition-all duration-300 transform scale-110">
                {currentTotalPrice} {lang === 'ar' ? 'ج.م' : 'EGP'}
              </p>
              {currentTotalPrice > item.price && (
                <p className="text-zinc-600 text-xs line-through font-bold">{item.price}</p>
              )}
            </div>
          </div>

          <p className="text-zinc-400 font-bold leading-relaxed text-sm border-l-2 border-yellow-500 pl-4 py-1 italic">
            {item.description[lang]}
          </p>

          {item.ingredients && item.ingredients.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-white font-black uppercase text-xs tracking-[0.3em] flex items-center gap-2">
                <span className="w-1 h-3 bg-yellow-500"></span>
                {t('item_components')}
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {item.ingredients.map((ing) => {
                  const qty = quantities[ing.id] !== undefined ? quantities[ing.id] : 1;
                  const isRemoved = qty === 0;
                  const isExtra = qty > 1;
                  
                  return (
                    <div 
                      key={ing.id} 
                      className={`flex items-center justify-between p-3 border transition-all ${
                        isRemoved 
                          ? 'border-red-900/50 bg-red-900/10 opacity-60' 
                          : isExtra
                            ? 'border-yellow-500/50 bg-yellow-500/5 shadow-[inset_0_0_10px_rgba(250,204,21,0.05)]'
                            : 'border-zinc-800 bg-zinc-900/50'
                      }`}
                    >
                      <div className="flex flex-col flex-1">
                        <div className="flex items-center gap-2">
                           <span className={`text-xs font-black uppercase tracking-wider ${
                            isRemoved ? 'text-zinc-600 line-through' : 'text-zinc-300'
                          }`}>
                            {ing.name[lang]}
                          </span>
                          {!ing.isCore && (
                             <button 
                               onClick={() => isRemoved ? restoreIngredient(ing.id) : removeIngredient(ing.id)}
                               className={`p-1 rounded transition-colors ${isRemoved ? 'text-green-500 hover:text-green-400' : 'text-red-500 hover:text-red-400 opacity-40 hover:opacity-100'}`}
                               title={isRemoved ? (lang === 'ar' ? 'استرجاع' : 'Restore') : (lang === 'ar' ? 'حذف' : 'Remove')}
                             >
                               {isRemoved ? (
                                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                 </svg>
                               ) : (
                                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                 </svg>
                               )}
                             </button>
                          )}
                        </div>
                        {ing.isCore && (
                          <span className="text-[8px] text-yellow-500/60 font-black uppercase tracking-[0.2em] mt-1">
                             [ {t('mandatory_component')} ]
                          </span>
                        )}
                        {isExtra && (
                          <span className="text-[10px] text-yellow-500 font-black uppercase mt-1">
                            +{qty - 1} {t('extra_tag')} ({ing.pricePerExtra! * (qty - 1)} {lang==='ar'?'ج.م':'EGP'})
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="flex items-center bg-black/50 border border-zinc-800 p-1">
                          <button 
                            disabled={(ing.isCore && qty <= 1) || (!ing.isCore && qty <= 0)}
                            onClick={() => updateQuantity(ing.id, -1, ing.isCore)}
                            className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-white disabled:opacity-20 transition-colors"
                          >-</button>
                          
                          <div className="w-8 h-8 flex items-center justify-center relative">
                            <span className={`text-sm font-black transition-all ${
                                qty > 1 ? 'text-yellow-500 scale-125' : 
                                qty === 0 ? 'text-red-500' : 'text-zinc-400'
                            }`}>
                              {qty}
                            </span>
                          </div>

                          <button 
                            disabled={qty >= 4}
                            onClick={() => updateQuantity(ing.id, 1, ing.isCore)}
                            className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-yellow-500 disabled:opacity-20 transition-colors"
                          >+</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-4 flex flex-col gap-4">
            <button 
              onClick={handleConfirmOrder}
              className="w-full bg-yellow-500 hover:bg-white text-black font-black py-4 px-8 transition-all uppercase text-sm tracking-[0.2em] shadow-[0_10px_30px_rgba(250,204,21,0.2)]"
            >
              {t('add_to_arsenal')}
            </button>
            <button 
              onClick={onClose}
              className="w-full border border-zinc-800 hover:border-white text-zinc-500 hover:text-white font-black py-3 uppercase text-[10px] tracking-[0.3em] transition-all"
            >
              {t('back_to_armory')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
