import React from 'react';
import { Connection, Post, ContentType } from '../types';
import { MessageCircle, User, ExternalLink, Search } from 'lucide-react';

interface ConnectionsListProps {
  connections: Connection[];
  onChat: (post: Post) => void;
  onUserClick: (userId: string, name: string, avatar: string) => void;
}

export const ConnectionsList: React.FC<ConnectionsListProps> = ({ connections, onChat, onUserClick }) => {
  
  const handleStartChat = (conn: Connection) => {
    // Reconstruct a post object to serve as the chat context
    const contextPost: Post = {
        id: `conn-${conn.id}`,
        userId: conn.userId,
        userName: conn.userName,
        userAvatar: conn.userAvatar,
        category: conn.category,
        title: conn.connectedFor,
        content: `Connected regarding: ${conn.connectedFor}`,
        type: ContentType.TEXT,
        timestamp: conn.timestamp,
        likes: 0,
        visibility: 'PUBLIC'
    };
    onChat(contextPost);
  };

  return (
    <div className="pb-24 px-4 pt-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">My Network</h2>
        <p className="text-gray-500 text-sm">People you have connected with and why.</p>
      </div>

      {/* Search Bar for Contacts */}
      <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
          </div>
          <input 
             type="text" 
             placeholder="Search your contacts..." 
             className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none shadow-sm"
          />
      </div>

      {connections.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
           <div className="bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
               <User size={32} className="text-purple-300" />
           </div>
           <h3 className="text-lg font-semibold text-gray-700">No connections yet</h3>
           <p className="text-gray-500 text-sm mt-2 px-8">Go to Matchazon Place or Matching to connect with people!</p>
        </div>
      ) : (
        <div className="space-y-3">
            {connections.map((conn) => (
                <div key={conn.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
                    <div 
                        className="flex items-center gap-3 flex-1 cursor-pointer"
                        onClick={() => onUserClick(conn.userId, conn.userName, conn.userAvatar)}
                    >
                        <img src={conn.userAvatar} alt={conn.userName} className="w-12 h-12 rounded-full object-cover border border-gray-200" />
                        <div>
                            <h4 className="font-bold text-gray-900">{conn.userName}</h4>
                            <div className="flex items-center gap-1 text-xs text-purple-600 font-medium bg-purple-50 px-2 py-0.5 rounded-full w-fit mt-1">
                                <ExternalLink size={10} />
                                <span className="truncate max-w-[150px]">{conn.connectedFor}</span>
                            </div>
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => handleStartChat(conn)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-3 rounded-full transition-colors"
                    >
                        <MessageCircle size={20} />
                    </button>
                </div>
            ))}
        </div>
      )}
    </div>
  );
};