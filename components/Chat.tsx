
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types.ts';
import { balochiService } from '../geminiService.ts';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Washe mani! Man Balochi AI án. Man tary mardómáni Balóchi zobán o rabédagay bárwá chón komak kot kanán?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await balochiService.chat([...messages, userMessage]);
      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Bakhshit, sarkat nabit. Lotfan wati internet check kanit." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const isRTL = (text: string) => {
    const rtlChars = /[\u0600-\u06FF]/;
    return rtlChars.test(text);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
      {/* Messages List */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5"
      >
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              m.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none' 
                : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
            } shadow-sm transition-all duration-300 hover:shadow-md`}>
              <p className={`text-sm leading-relaxed ${isRTL(m.text) ? 'balochi-font text-lg' : ''}`}>
                {m.text}
              </p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none border border-slate-200 flex gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-200">
          <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-emerald-600 transition-colors">
            <i className="fa-solid fa-microphone"></i>
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Kojén hastén ham balóchi ya english a hál kanit..."
            className="flex-1 bg-transparent border-none outline-none text-sm p-2"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="w-10 h-10 balochi-gradient text-white rounded-xl shadow-md hover:scale-105 transition-all disabled:opacity-50"
          >
            <i className="fa-solid fa-paper-plane text-xs"></i>
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 px-2 text-center">
          Balochi AI Labz - Zobán o Rabédagay mardóm.
        </p>
      </div>
    </div>
  );
};

export default Chat;
