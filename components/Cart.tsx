
import React, { useState, useMemo } from 'react';
import { CartItem, Language } from '../types';
import { UI_TRANSLATIONS } from '../constants';

interface CartProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (uniqueId: string, delta: number) => void;
  onRemoveItem: (uniqueId: string) => void;
  onCheckout: (address: string) => void;
}

const Cart: React.FC<CartProps> = ({ lang, isOpen, onClose, items, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const [address, setAddress] = useState('');
  const t = (key: string) => UI_TRANSLATIONS[key]?.[lang] || key;

  const getItemPrice = (item: CartItem) => {
    let price = item.price;
    if (item.addedIngredients) {
      Object.entries(item.addedIngredients).forEach(([id, qty]) => {
        const ing = item.ingredients?.find(i => i.id === id);
        if (ing && ing.pricePerExtra) {
          price += ing.pricePerExtra * qty;
        }
      });
    }
    return price;
  };

  const total = useMemo(() => {
    return items.reduce((acc, item) => acc + getItemPrice(item) * item.quantity, 0);
  }, [items]);

  if (!isOpen) return null;

  const isOrderValid = items.length > 0 && address.trim().length > 5;

  const getItemUniqueKey = (item: CartItem) => {
    const cleanAdded = Object.fromEntries(Object.entries(item.addedIngredients || {}).filter(([_, v]) => v > 0));
    return `${item.id}-${JSON.stringify(item.removedIngredients?.sort())}-${JSON.stringify(Object.entries(cleanAdded).sort())}`;
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-start">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className={`relative w-full max-w-md bg-zinc-950 h-full shadow-2xl flex flex-col border-r border-yellow-500/20 ${lang === 'en' ? 'order-last' : ''}`}>
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
          <h2 className="text-2xl font-black uppercase tracking-widest text-yellow-500">{t('cart_title')}</h2>
          <button onClick={onClose} className="p-2 hover:text-yellow-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-zinc-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <p className="font-black uppercase italic">{t('cart_empty')}</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item, idx) => {
                  const uniqueId = getItemUniqueKey(item);
                  const itemPrice = getItemPrice(item);
                  return (
                    <div key={`${uniqueId}-${idx}`} className="flex gap-4 items-start pb-4 border-b border-zinc-900 group">
                      <img src={item.image} alt={item.name[lang]} className="w-16 h-16 object-cover rounded-sm grayscale group-hover:grayscale-0 transition-all" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <div className="flex flex-col gap-1">
                            <h4 className="font-bold uppercase text-sm">{item.name[lang]}</h4>
                            
                            {item.removedIngredients && item.removedIngredients.length > 0 && (
                              <p className="text-[9px] text-red-500 font-bold uppercase tracking-tighter">
                                {t('removed_tag')} {item.removedIngredients.map(rid => {
                                  const ing = item.ingredients?.find(ig => ig.id === rid);
                                  return ing ? ing.name[lang] : rid;
                                }).join(', ')}
                              </p>
                            )}

                            {item.addedIngredients && Object.entries(item.addedIngredients).length > 0 && (
                               <div className="flex flex-wrap gap-1">
                                 {Object.entries(item.addedIngredients).map(([id, qty]) => {
                                   const ing = item.ingredients?.find(ig => ig.id === id);
                                   if (!ing || qty === 0) return null;
                                   return (
                                     <span key={id} className="text-[9px] text-yellow-500 font-bold uppercase tracking-tighter bg-yellow-500/10 px-1 rounded-sm">
                                       +{qty} {ing.name[lang]}
                                     </span>
                                   );
                                 })}
                               </div>
                            )}
                          </div>
                          <button 
                            onClick={() => onRemoveItem(uniqueId)}
                            className="text-zinc-600 hover:text-red-500 transition-colors p-1"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-3 bg-zinc-900 px-2 py-1 rounded">
                            <button 
                              onClick={() => onUpdateQuantity(uniqueId, -1)}
                              className="text-zinc-400 hover:text-white"
                            >-</button>
                            <span className="text-sm font-bold min-w-[1rem] text-center">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(uniqueId, 1)}
                              className="text-zinc-400 hover:text-white"
                            >+</button>
                          </div>
                          <span className="font-black text-yellow-500">{itemPrice * item.quantity} {lang === 'ar' ? 'ج.م' : 'EGP'}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 space-y-4">
                <label className="block text-xs font-black uppercase tracking-[0.2em] text-zinc-500">{t('delivery_coords')}</label>
                <textarea 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t('delivery_placeholder')}
                  className="w-full bg-zinc-900 border border-zinc-800 p-4 text-white focus:border-yellow-500 outline-none transition-all text-sm h-24 resize-none"
                />
              </div>
            </>
          )}
        </div>

        <div className="p-6 bg-zinc-900 border-t border-yellow-500/20">
          <div className="flex justify-between items-center mb-6">
            <span className="text-zinc-400 uppercase font-bold text-sm">{t('total_ammo')}</span>
            <span className="text-2xl font-black text-yellow-500">{total} {lang === 'ar' ? 'ج.م' : 'EGP'}</span>
          </div>
          <button 
            disabled={!isOrderValid}
            onClick={() => {
              onCheckout(address);
              setAddress('');
            }}
            className="w-full bg-yellow-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-black font-black py-4 uppercase tracking-widest text-lg hover:bg-yellow-400 transition-colors shadow-[0_0_20px_rgba(250,204,21,0.2)]"
          >
            {t('deploy_forces')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
