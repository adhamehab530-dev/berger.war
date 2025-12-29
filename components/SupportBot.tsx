
import React, { useState, useRef, useEffect } from 'react';
import { getSupportChatResponse } from '../services/geminiService';
import { ChatMessage, Language, Order } from '../types';
import { UI_TRANSLATIONS } from '../constants';

interface SupportBotProps {
  lang: Language;
  orders: Order[];
}

const SupportBot: React.FC<SupportBotProps> = ({ lang, orders }) => {
  const t = (key: string) => UI_TRANSLATIONS[key]?.[lang] || key;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: t('tsu_ready'), timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 1 && messages[0].role === 'model') {
       setMessages([{ role: 'model', text: t('tsu_ready'), timestamp: new Date() }]);
    }
  }, [lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));
    history.push({ role: 'user', parts: [{ text: input }] });

    const response = await getSupportChatResponse(history, lang, orders);
    
    setMessages(prev => [...prev, { role: 'model', text: response || '', timestamp: new Date() }]);
    setIsTyping(false);
  };

  return (
    <div className={`fixed bottom-6 ${lang === 'ar' ? 'left-6' : 'right-6'} z-[150] font-sans`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-16 h-16 rounded-full bg-black border-2 border-yellow-500 shadow-[0_0_20px_rgba(250,204,21,0.4)] flex items-center justify-center transition-transform hover:scale-110 active:scale-95 ${isOpen ? 'rotate-90' : ''}`}
      >
        <div className="absolute inset-0 rounded-full border border-yellow-500/20 animate-ping"></div>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {isOpen && (
        <div className={`absolute bottom-20 ${lang === 'ar' ? 'left-0' : 'right-0'} w-[350px] sm:w-[400px] h-[500px] bg-black border-2 border-yellow-500 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-300`}>
          <div className="p-4 bg-yellow-500 text-black flex justify-between items-center">
            <div>
              <h3 className="font-black text-sm uppercase tracking-tighter">{t('tsu_header')}</h3>
              <p className="text-[10px] font-bold opacity-80 uppercase">{t('tsu_sector')}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black uppercase">Live</span>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjUwLDIwNCwyMSwwLjA1KSIvPjwvc3ZnPg==')]">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? (lang === 'ar' ? 'justify-start' : 'justify-end') : (lang === 'ar' ? 'justify-end' : 'justify-start')}`}>
                <div className={`max-w-[85%] p-3 text-xs leading-relaxed ${
                  msg.role === 'user' 
                  ? 'bg-zinc-800 text-white border-l-2 border-zinc-600' 
                  : 'bg-yellow-500/10 text-yellow-500 border-r-2 border-yellow-500'
                }`}>
                  <p className="font-bold">{msg.text}</p>
                  <span className="text-[8px] opacity-40 mt-1 block uppercase">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className={`flex ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className="bg-yellow-500/5 text-yellow-500 p-2 text-[10px] font-black uppercase italic animate-pulse">
                  {t('tsu_decoding')}
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-4 border-t border-yellow-500/20 bg-zinc-950 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('tsu_placeholder')}
              className="flex-1 bg-black border border-zinc-800 p-2 text-xs text-white outline-none focus:border-yellow-500 transition-colors italic"
            />
            <button 
              type="submit"
              disabled={isTyping}
              className="bg-yellow-500 text-black p-2 hover:bg-white transition-colors disabled:opacity-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default SupportBot;
