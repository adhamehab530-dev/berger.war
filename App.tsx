
import React, { useState } from 'react';
import Header from './components/Header';
import MenuCard from './components/MenuCard';
import Cart from './components/Cart';
import CommanderPanel from './components/CommanderPanel';
import SupportBot from './components/SupportBot';
import ItemDetails from './components/ItemDetails';
import { MENU_ITEMS, BRAND_NAME, UI_TRANSLATIONS, CATEGORY_TRANSLATIONS } from './constants';
import { Category, MenuItem, CartItem, Language, Order } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'ALL'>('ALL');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCommanderOpen, setIsCommanderOpen] = useState(false);
  const [selectedItemForDetails, setSelectedItemForDetails] = useState<MenuItem | null>(null);
  const [orderStatus, setOrderStatus] = useState<'idle' | 'completed'>('idle');
  const [lastOrderId, setLastOrderId] = useState<string>('');

  const categories = Object.values(Category);
  const t = (key: string) => UI_TRANSLATIONS[key]?.[lang] || key;

  const filteredItems = selectedCategory === 'ALL' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  const getItemUniqueKey = (item: CartItem | MenuItem, removed: string[] = [], added: Record<string, number> = {}) => {
    const cleanAdded = Object.fromEntries(Object.entries(added).filter(([_, v]) => v > 0));
    return `${item.id}-${JSON.stringify(removed.sort())}-${JSON.stringify(Object.entries(cleanAdded).sort())}`;
  };

  const handleAddToCart = (item: MenuItem, removedIngredients: string[] = [], addedIngredients: Record<string, number> = {}) => {
    const cleanAdded = Object.fromEntries(Object.entries(addedIngredients).filter(([_, v]) => v > 0));
    const uniqueKey = getItemUniqueKey(item, removedIngredients, cleanAdded);

    setCart(prev => {
      const existing = prev.find(i => getItemUniqueKey(i, i.removedIngredients, i.addedIngredients) === uniqueKey);

      if (existing) {
        return prev.map(i => 
          getItemUniqueKey(i, i.removedIngredients, i.addedIngredients) === uniqueKey
            ? { ...i, quantity: i.quantity + 1 } 
            : i
        );
      }
      
      return [...prev, { ...item, quantity: 1, removedIngredients, addedIngredients: cleanAdded }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (uniqueId: string, delta: number) => {
    setCart(prev => {
      return prev.map((item) => {
        const itemKey = getItemUniqueKey(item, item.removedIngredients, item.addedIngredients);
        if (itemKey === uniqueId) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(i => i.quantity > 0);
    });
  };

  const handleRemoveFromCart = (uniqueId: string) => {
    setCart(prev => prev.filter(item => {
      const itemKey = getItemUniqueKey(item, item.removedIngredients, item.addedIngredients);
      return itemKey !== uniqueId;
    }));
  };

  const handleCheckout = (address: string) => {
    const newId = `WB-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = cart.reduce((acc, item) => {
      let price = item.price;
      if (item.addedIngredients) {
        Object.entries(item.addedIngredients).forEach(([id, qty]) => {
          const ing = item.ingredients?.find(i => i.id === id);
          if (ing && ing.pricePerExtra) price += ing.pricePerExtra * qty;
        });
      }
      return acc + (price * item.quantity);
    }, 0);

    const newOrder: Order = {
      id: newId,
      items: [...cart],
      total: total,
      timestamp: new Date(),
      address: address,
      status: 'PREPARING'
    };

    setOrders(prev => [...prev, newOrder]);
    setLastOrderId(newId);
    setOrderStatus('completed');
    setCart([]);
  };

  return (
    <div 
      className={`min-h-screen text-white selection:bg-yellow-500 selection:text-black relative overflow-hidden ${lang === 'ar' ? 'font-sans' : 'font-sans'}`} 
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <Header 
        lang={lang}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCommander={() => setIsCommanderOpen(true)}
      />

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden border-b border-yellow-500/10">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1600&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-[#050505]"></div>
        </div>
        
        <div className="relative z-10 text-center space-y-10 px-4">
          <div className="inline-block px-4 py-1 border border-yellow-500/30 bg-yellow-500/5 text-yellow-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4 animate-pulse">
            {t('hero_tag')}
          </div>
          <h2 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none font-stencil">
            {t('hero_title_1')} <br />
            <span className="text-yellow-500 drop-shadow-[0_0_30px_rgba(250,204,21,0.5)]">WAR</span>
          </h2>
          <p className="max-w-xl mx-auto text-zinc-400 font-bold uppercase tracking-widest text-sm md:text-lg">
            {t('hero_desc')}
          </p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-yellow-500 text-black px-12 py-5 font-stencil uppercase tracking-widest hover:bg-white transition-all overflow-hidden text-xl"
            >
              <span className="relative z-10">{t('open_armory')}</span>
              <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 bg-white transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <main id="menu" className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className={`space-y-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
            <div className="flex items-center gap-2">
              <div className="h-4 w-1 bg-yellow-500"></div>
              <p className="text-yellow-500 font-black uppercase tracking-[0.4em] text-[10px]">{t('strategic_inventory')}</p>
            </div>
            <h3 className="text-6xl font-black text-white uppercase italic font-stencil">
              {lang === 'ar' ? 'المخزن العسكري' : 'Strategic Inventory'}
            </h3>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => setSelectedCategory('ALL')}
              className={`px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all border ${selectedCategory === 'ALL' ? 'bg-yellow-500 text-black border-yellow-500' : 'bg-black/50 border-zinc-800 text-zinc-500 hover:border-yellow-500/50'}`}
            >
              {t('all_units')}
            </button>
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all border ${selectedCategory === cat ? 'bg-yellow-500 text-black border-yellow-500' : 'bg-black/50 border-zinc-800 text-zinc-500 hover:border-yellow-500/50'}`}
              >
                {CATEGORY_TRANSLATIONS[cat][lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <MenuCard 
              key={item.id} 
              item={item} 
              lang={lang} 
              onAddToCart={(it) => handleAddToCart(it)} 
              onShowDetails={(item) => setSelectedItemForDetails(item)}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/80 border-t border-yellow-500/20 py-24 px-4 mt-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16 relative z-10">
          <div className={`space-y-8 text-center ${lang === 'ar' ? 'md:text-right' : 'md:text-left'}`}>
            <div className={`flex flex-col gap-2 justify-center ${lang === 'ar' ? 'md:justify-start' : 'md:justify-start'}`}>
              <div className="relative inline-block">
                <h1 className="text-5xl font-black text-white font-stencil uppercase tracking-tight leading-none italic">
                  <span className="text-yellow-500">WAR</span><br/>BERGER
                </h1>
                <div className={`absolute ${lang === 'ar' ? '-left-4' : '-right-4'} top-0 bottom-0 w-1 bg-yellow-500/50`}></div>
              </div>
              <p className="text-yellow-500 text-[10px] font-black tracking-[0.4em] mt-2">Central Operations Command</p>
            </div>
            <p className="text-zinc-500 text-sm max-w-sm font-bold leading-relaxed italic opacity-80">
              {t('footer_mission')}
            </p>
          </div>
          
          <div className={`flex flex-wrap justify-center ${lang === 'ar' ? 'md:justify-end' : 'md:justify-start'} gap-16 flex-1`}>
            {/* Language Sector */}
            <div className="space-y-6">
              <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] pb-2 border-b border-white/20">{t('language_sector')}</h4>
              <div className="flex gap-2">
                <button 
                  onClick={() => setLang('ar')}
                  className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all border ${lang === 'ar' ? 'bg-yellow-500 text-black border-yellow-500' : 'bg-black/50 border-zinc-800 text-zinc-500'}`}
                >
                  AR
                </button>
                <button 
                  onClick={() => setLang('en')}
                  className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all border ${lang === 'en' ? 'bg-yellow-500 text-black border-yellow-500' : 'bg-black/50 border-zinc-800 text-zinc-500'}`}
                >
                  EN
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-yellow-500 font-black uppercase text-xs tracking-[0.3em] pb-2 border-b border-yellow-500/20">{t('support_sector')}</h4>
              <div className={`flex flex-col gap-4 text-[11px] font-black uppercase tracking-widest text-zinc-400 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <div className="flex flex-col gap-2">
                  <span className="text-white block">{t('hotline')}: <span className="text-yellow-500">19XXX</span></span>
                  <span className="text-white block">{t('whatsapp')}: <span className="text-yellow-500">010XXXXXXXX</span></span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] pb-2 border-b border-white/20">{t('ops_hq')}</h4>
              <div className={`text-[11px] font-black uppercase tracking-widest text-zinc-400 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <p>{t('location')}</p>
                <p className="text-zinc-600 text-[9px] mt-1">Sector: 30.1014N / 31.3324E</p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-zinc-900 text-center opacity-60">
          <p className="text-[9px] text-zinc-700 font-black uppercase tracking-[0.8em]">&copy; 2024 {BRAND_NAME} GLOBAL COMMAND. NO MERCY FOR HUNGER.</p>
          <p className="text-[10px] text-yellow-500/80 font-black uppercase tracking-[0.4em] mt-4 font-stencil">
            Developed by Adham Ehab
          </p>
        </div>
      </footer>

      <Cart 
        lang={lang}
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <CommanderPanel 
        lang={lang}
        isOpen={isCommanderOpen} 
        onClose={() => setIsCommanderOpen(false)} 
      />

      <ItemDetails 
        item={selectedItemForDetails}
        lang={lang}
        onClose={() => setSelectedItemForDetails(null)}
        onAddToCart={handleAddToCart}
      />

      <SupportBot lang={lang} orders={orders} />

      {/* Success Modal */}
      {orderStatus === 'completed' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/98 backdrop-blur-3xl animate-in fade-in duration-500">
          <div className="text-center space-y-12 px-4 max-w-lg border border-yellow-500/20 p-12 bg-black shadow-[0_0_100px_rgba(250,204,21,0.1)]">
            <div className="flex flex-col items-center gap-4 py-8">
               <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase font-stencil text-yellow-500 animate-pulse">
                [ {BRAND_NAME} ]
               </h1>
               <div className="h-px w-full bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-30"></div>
            </div>
            <div className="space-y-4">
              <h2 className="text-7xl font-black text-white italic uppercase font-stencil tracking-tighter leading-none">
                {lang === 'ar' ? 'تمت المهمة' : 'Mission Complete'}
              </h2>
              <div className="h-1 w-20 bg-yellow-500 mx-auto"></div>
              <div className="mt-4 p-4 border border-yellow-500/50 bg-yellow-500/10">
                <p className="text-yellow-500 font-black text-xl uppercase tracking-widest font-stencil">
                  ORDER ID: {lastOrderId}
                </p>
                <p className="text-[10px] text-zinc-500 uppercase mt-2">{lang === 'ar' ? 'استخدم هذا الرقم لتتبع الشحنة' : 'USE THIS ID TO TRACK YOUR SHIPMENT'}</p>
              </div>
            </div>
            <p className="text-zinc-400 font-bold uppercase tracking-[0.2em] text-sm leading-relaxed">
              {t('order_success_msg')} <br /> 
              <span className="text-yellow-500/60 text-[10px] italic block mt-4 tracking-widest">DEPLOYING RATIONS... 100% COMPLETE</span>
            </p>
            <button 
              onClick={() => {
                setOrderStatus('idle');
                setIsCartOpen(false);
              }}
              className="px-16 py-4 bg-yellow-500 text-black hover:bg-white transition-all font-black uppercase text-xs tracking-[0.3em]"
            >
              {t('return_to_front')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
