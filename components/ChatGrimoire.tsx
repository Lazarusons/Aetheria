
import React, { useState, useRef, useEffect } from 'react';
import { getOracleResponse } from '../services/geminiService';
import { Message } from '../types';

const ChatGrimoire: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Welcome, seeker. I am the Aetheria Oracle. What digital shadows do you wish to illuminate today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const stream = await getOracleResponse(input, history);
      
      let fullContent = '';
      setMessages(prev => [...prev, { role: 'model', content: '', isThinking: true }]);

      for await (const chunk of stream) {
        fullContent += chunk.text;
        setMessages(prev => {
          const last = prev[prev.length - 1];
          const newMessages = [...prev.slice(0, -1), { ...last, content: fullContent, isThinking: false }];
          return newMessages;
        });
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "The connection to the veil has been severed. Please retry." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[700px] bg-slate-900 border border-slate-700 rounded-lg overflow-hidden occult-border">
      <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex items-center justify-between">
        <h3 className="cinzel font-bold text-indigo-400">The Oracle's Chamber</h3>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">Veil Active</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 sigil-bg">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-lg border ${
              m.role === 'user' 
                ? 'bg-indigo-900/20 border-indigo-500/30 text-indigo-100' 
                : 'bg-slate-800 border-slate-700 text-slate-300'
            }`}>
              {m.isThinking ? (
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                </div>
              ) : (
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{m.content}</p>
              )}
              <div className="mt-2 text-[9px] text-slate-500 uppercase">
                {m.role === 'user' ? 'Seeker Input' : 'Oracle Transmission'}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-slate-900 border-t border-slate-800">
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-indigo-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Type your question to the void..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            disabled={isTyping}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors font-bold cinzel"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatGrimoire;
