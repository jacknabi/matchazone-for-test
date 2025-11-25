import React, { useState } from 'react';
import { ArrowLeft, Send, Phone, Video } from 'lucide-react';
import { Post } from '../types';

interface ChatInterfaceProps {
  post: Post;
  onBack: () => void;
  onUserClick: (userId: string, name: string, avatar: string) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ post, onBack, onUserClick }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I saw your post about " + (post.title || "the opportunity") + ". Is it still available?", sender: 'me' },
    { id: 2, text: "Hello! Yes, it is. Thanks for connecting!", sender: 'them' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    setMessages([...messages, { id: Date.now(), text: newMessage, sender: 'me' }]);
    setNewMessage('');
    
    // Simulate reply
    setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now() + 1, text: "Sounds great! Let's meet up.", sender: 'them' }]);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-white z-[60] flex flex-col">
      {/* Chat Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-gray-600 hover:bg-gray-100 p-2 rounded-full">
                <ArrowLeft size={24} />
            </button>
            <div 
                className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 pr-2 rounded-lg transition-colors"
                onClick={() => onUserClick(post.userId, post.userName, post.userAvatar)}
            >
                <div className="relative">
                    <img src={post.userAvatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 text-sm">{post.userName}</h3>
                    <p className="text-xs text-green-600">Online</p>
                </div>
            </div>
        </div>
        <div className="flex gap-4 text-purple-600">
            <Phone size={20} />
            <Video size={20} />
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-4">
          {/* Context Bubble */}
          <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 mb-6 mx-4 flex gap-3 opacity-80">
              {post.mediaUrl && <img src={post.mediaUrl} className="w-12 h-12 rounded object-cover" />}
              <div>
                  <p className="text-xs text-gray-500">Replying to post:</p>
                  <p className="text-sm font-semibold text-gray-800 line-clamp-1">{post.title || post.content}</p>
              </div>
          </div>

          {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${
                      msg.sender === 'me' 
                      ? 'bg-purple-600 text-white rounded-br-none' 
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'
                  }`}>
                      {msg.text}
                  </div>
              </div>
          ))}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-200">
          <form onSubmit={handleSend} className="flex gap-2">
              <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-gray-100 border-0 rounded-full px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              />
              <button type="submit" className="bg-purple-600 text-white p-2 rounded-full hover:bg-purple-700 transition-colors">
                  <Send size={20} />
              </button>
          </form>
      </div>
    </div>
  );
};