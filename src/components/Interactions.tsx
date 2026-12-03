import React, { useState } from 'react';
import { MessageCircle, X, Send, User, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Merhaba! Ben Nova Prestij Gayrimenkul asistanıyım. Size en uygun portföyü bulmamda yardımcı olabilirim. Nasıl bir mülk arıyorsunuz?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = message;
    setMessage('');
    setChat(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, context: chat }),
      });
      const data = await response.json();
      setChat(prev => [...prev, { role: 'bot', text: data.text }]);
    } catch (error) {
      setChat(prev => [...prev, { role: 'bot', text: 'Üzgünüm, şu an bağlantı kuramıyorum. Lütfen daha sonra tekrar deneyin.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(true)}
        className="bg-white shadow-xl rounded-full p-3 flex items-center gap-3 border border-gray-100 group cursor-pointer transition-all hover:bg-gray-50"
      >
        <span className="text-xs font-bold text-[#0B172A] max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-300 whitespace-nowrap">
          Portföy Asistanı
        </span>
        <div className="w-10 h-10 bg-[#0B172A] rounded-full flex items-center justify-center text-white transition-transform group-hover:scale-105">
          <Bot size={20} />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-[350px] md:w-[400px] h-[500px] bg-white shadow-2xl flex flex-col border border-gray-100 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#0B172A] p-6 text-white flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-[#B9915B] rounded-full">
                  <Bot size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-lg leading-none mb-1 italic">Portföy Asistanı</h4>
                  <p className="text-[10px] uppercase tracking-widest text-[#B9915B]">Çevrimiçi</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
                <X size={24} />
              </button>
            </div>

            {/* Chat Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {chat.map((msg, idx) => (
                <div key={idx} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[80%] p-4 text-sm shadow-sm",
                    msg.role === 'user' 
                      ? "bg-[#0B172A] text-white rounded-l-xl rounded-tr-xl" 
                      : "bg-white text-gray-700 rounded-r-xl rounded-tl-xl border border-gray-100"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-4 rounded-r-xl rounded-tl-xl border border-gray-100 flex items-center space-x-2">
                    <Loader2 size={16} className="animate-spin text-[#B9915B]" />
                    <span className="text-xs text-gray-400 italic">Düşünüyor...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100 flex items-center space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Nasıl yardımcı olabilirim?"
                className="flex-1 bg-gray-50 border-none px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#B9915B]/30"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="p-3 bg-[#B9915B] text-white hover:bg-[#a6804d] transition-colors disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const options = [
    { label: 'Satılık ilanlarla ilgileniyorum', message: 'Merhaba, satılık ilanlarınız hakkında bilgi almak istiyorum.' },
    { label: 'Gayrimenkulümü satmak istiyorum', message: 'Merhaba, mülkümü satmak için danışmanlık almak istiyorum.' },
    { label: 'Ücretsiz değerleme istiyorum', message: 'Merhaba, mülküm için ücretsiz değerleme hizmeti almak istiyorum.' },
    { label: 'Danışmanla görüşmek istiyorum', message: 'Merhaba, bir danışmanınızla görüşmek istiyorum.' },
  ];

  const handleWhatsApp = (msg: string) => {
    const url = `https://wa.me/905555555555?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-72 bg-white shadow-2xl rounded-xl overflow-hidden border border-gray-100 z-50"
          >
            <div className="bg-[#25D366] p-4 text-white">
              <h4 className="font-bold flex items-center"><MessageCircle size={18} className="mr-2" /> WhatsApp Hattı</h4>
              <p className="text-[10px] opacity-80 uppercase tracking-wider">Anlık Cevap Veriyoruz</p>
            </div>
            <div className="p-4 space-y-2">
              {options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleWhatsApp(opt.message)}
                  className="w-full text-left p-3 text-xs text-gray-700 hover:bg-gray-50 border border-gray-50 rounded-lg transition-colors flex items-center justify-between"
                >
                  {opt.label}
                  <span className="text-gray-300">→</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#25D366] shadow-xl rounded-full p-3 flex items-center gap-3 group cursor-pointer transition-all hover:bg-green-600"
      >
        <span className="text-xs font-bold text-white max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-300 whitespace-nowrap">
          Bize Ulaşın
        </span>
        <div className="w-10 h-10 flex items-center justify-center text-white transition-transform group-hover:scale-105">
          <MessageCircle size={28} />
        </div>
      </button>
    </div>
  );
};

export const Interactions = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 items-end z-[999]">
      <AIAssistant />
      <WhatsAppButton />
    </div>
  );
};

export default Interactions;
