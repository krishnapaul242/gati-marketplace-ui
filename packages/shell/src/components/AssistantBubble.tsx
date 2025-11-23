import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button, Input } from '@gati/ui';

const AssistantBubble: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: 'Hi! I\'m Gati Assistant. I can help you find modules, install packages, configure plugins, and answer questions about the platform. How can I help you today?',
    },
  ]);
  const [input, setInput] = useState('');
  
  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    
    // Simulate assistant response
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'This is a UI prototype. In production, I would help you with tasks like:\n\n• Finding and installing modules\n• Configuring plugins\n• Debugging errors\n• Deploying applications\n• Generating code\n\nWhat would you like to do?',
        },
      ]);
    }, 1000);
  };
  
  return (
    <>
      {/* Floating Bubble */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 right-24 w-48 h-48 bg-gati-primary text-white rounded-full shadow-lg hover:bg-gati-dark transition-all duration-200 flex items-center justify-center group hover:scale-110 active:scale-95"
        >
          <MessageCircle size={20} />
          <span className="absolute -top-4 -right-4 w-12 h-12 bg-red-500 rounded-full animate-pulse" />
        </button>
      )}
      
      {/* Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-24 right-24 w-[400px] h-[600px] bg-white rounded-card shadow-2xl border border-line flex flex-col animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between p-16 border-b border-line">
            <div className="flex items-center gap-12">
              <div className="w-32 h-32 bg-gati-primary rounded-full flex items-center justify-center text-white">
                <MessageCircle size={18} />
              </div>
              <div>
                <h3 className="text-body-sm font-semibold text-neutral-900">Gati Assistant</h3>
                <p className="text-caption text-neutral-600">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-8 hover:bg-neutral-50 rounded-md transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-16 space-y-16">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-16 py-12 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-gati-primary text-white'
                      : 'bg-neutral-100 text-neutral-900'
                  }`}
                >
                  <p className="text-body-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Input */}
          <div className="p-16 border-t border-line">
            <div className="flex gap-8">
              <Input
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1"
              />
              <Button onClick={handleSend} size="sm">
                <Send size={16} />
              </Button>
            </div>
            
            {/* Suggested Actions */}
            <div className="mt-12 flex flex-wrap gap-8">
              {['Install auth module', 'Setup database', 'Deploy app'].map(suggestion => (
                <button
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  className="px-12 py-8 text-caption bg-neutral-50 hover:bg-neutral-100 rounded-md transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AssistantBubble;
