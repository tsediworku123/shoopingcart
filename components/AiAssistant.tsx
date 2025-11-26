import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { getShoppingAdvice } from '../services/geminiService';
import { ChatMessage, ChatRole } from '../types';

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: ChatRole.MODEL, text: "Hi! I'm your ZamaZone Assistant. Looking for something specific or need a gift idea?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: ChatRole.USER, text: userMsg }]);
    setIsLoading(true);

    try {
      // Build simple history for context
      const historyStrings = messages.slice(-4).map(m => `${m.role}: ${m.text}`);
      
      const response = await getShoppingAdvice(userMsg, historyStrings);
      
      setMessages(prev => [...prev, { role: ChatRole.MODEL, text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: ChatRole.MODEL, text: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 bg-white w-80 sm:w-96 rounded-lg shadow-2xl border border-gray-200 overflow-hidden flex flex-col" style={{ height: '500px' }}>
          {/* Header */}
          <div className="bg-[#232f3e] text-white p-3 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2">
              <Bot size={20} className="text-orange-400" />
              <span className="font-bold text-sm">ZamaZone Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-orange-400">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-grow overflow-y-auto p-4 bg-gray-50 space-y-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === ChatRole.USER ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-2 max-w-[85%] ${msg.role === ChatRole.USER ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === ChatRole.USER ? 'bg-orange-500' : 'bg-blue-600'}`}>
                    {msg.role === ChatRole.USER ? <User size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
                  </div>
                  <div className={`p-2 rounded-lg text-sm ${msg.role === ChatRole.USER ? 'bg-orange-100 text-gray-800' : 'bg-white text-gray-800 border border-gray-200 shadow-sm'}`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex gap-2 items-center text-gray-500 text-xs ml-8">
                  <Loader2 size={14} className="animate-spin" /> Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about products..."
                className="flex-grow text-sm border border-gray-300 rounded-full px-3 py-2 focus:outline-none focus:border-orange-500"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-orange-400 text-white rounded-full p-2 hover:bg-orange-500 disabled:opacity-50 transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#232f3e] text-white p-4 rounded-full shadow-lg hover:bg-slate-700 transition-all transform hover:scale-105 flex items-center justify-center"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};

export default AiAssistant;