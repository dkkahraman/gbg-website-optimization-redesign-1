import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { cn } from './OrbMotif';

import { LoadingOrbs } from './ui/LoadingOrbs';

type Message = {
  role: 'user' | 'model';
  text: string;
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<Message[]>([
    { role: 'model', text: 'Hallo! Ich bin Ihr digitaler bAV-Assistent von GBG Consulting. Wie kann ich Ihnen helfen?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isLoading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setHistory(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage, history })
      });

      if (!res.ok) {
        throw new Error('Netzwerk-Antwort war nicht ok');
      }

      if (res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let modelText = '';
        
        setHistory(prev => [...prev, { role: 'model', text: '' }]);

        let done = false;
        while (!done) {
          const { value, done: doneReading } = await reader.read();
          done = doneReading;
          if (value) {
            const chunkValue = decoder.decode(value);
            const lines = chunkValue.split('\n');
            for (const line of lines) {
              if (line.startsWith('data: ') && line !== 'data: [DONE]') {
                try {
                  const data = JSON.parse(line.substring(6));
                  if (data.text) {
                    modelText += data.text;
                    setHistory(prev => {
                      const newHistory = [...prev];
                      newHistory[newHistory.length - 1] = { role: 'model', text: modelText };
                      return newHistory;
                    });
                  }
                } catch(e) {}
              }
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
      setHistory(prev => [...prev, { role: 'model', text: 'Entschuldigung, es gab ein Problem bei der Verbindung.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-20 right-4 md:bottom-6 md:right-6 w-14 h-14 bg-gbg-navy text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(27,58,122,0.3)] hover:scale-110 transition-transform z-50 group border border-white/20"
          >
            <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <div className="absolute top-1 right-1 w-3 h-3 bg-gbg-magenta rounded-full border-2 border-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-20 right-4 md:bottom-6 md:right-6 w-[92vw] sm:w-[380px] h-[550px] max-h-[80vh] bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] flex flex-col z-50 overflow-hidden border border-gbg-gray-light"
          >
            {/* Header */}
            <div className="bg-gbg-navy p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center relative">
                   <div className="w-4 h-4 bg-gbg-magenta rounded-full shadow-[0_0_10px_rgba(201,41,122,0.5)]" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm">Ihr bAV-Berater</div>
                  <div className="text-[11px] text-white/70 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> KI-Assistent
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gbg-white">
              {history.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={cn(
                    "max-w-[85%] rounded-2xl p-3 text-sm shadow-sm",
                    msg.role === 'user' 
                      ? "bg-gbg-magenta text-white ml-auto rounded-br-sm" 
                      : "bg-white text-gbg-navy border border-gbg-gray-light mr-auto rounded-bl-sm"
                  )}
                >
                  {msg.text}
                </div>
              ))}
              
              {isLoading && (
                <div className="bg-white border border-gbg-gray-light w-16 h-10 rounded-2xl rounded-bl-sm flex items-center justify-center gap-1.5 shadow-sm">
                  <LoadingOrbs size="sm" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Line */}
            <div className="p-3 bg-white border-t border-gbg-gray-light flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  placeholder="Ihre Frage zur bAV..."
                  className="flex-1 bg-gbg-white border border-gbg-gray-light rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gbg-violet-light transition-colors"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                />
                <button 
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading}
                  className="w-10 h-10 rounded-full bg-gbg-navy text-white flex items-center justify-center shrink-0 hover:bg-gbg-navy-light transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4 ml-[-2px]" />
                </button>
              </div>
              <div className="text-[9px] text-gbg-gray/70 text-center px-2 leading-tight">
                Bitte keine personenbezogenen Daten eingeben. Chat wird zur Qualitätssicherung anonymisiert. Weitere Infos im <a href="/datenschutz" className="underline hover:text-gbg-navy">Datenschutz</a>.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
