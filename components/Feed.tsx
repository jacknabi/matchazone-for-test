import React from 'react';
import { Post, ContentType, MatchStatus } from '../types';
import { Heart, MessageCircle, Play, MapPin, Clock } from 'lucide-react';

interface FeedProps {
  posts: Post[];
  currentTab: 'place' | 'matching' | 'matched';
  onConnect: (postId: string) => void;
  onAcceptMatch: (postId: string) => void;
  onChat: (post: Post) => void;
  onUserClick: (userId: string, name: string, avatar: string) => void;
}

export const Feed: React.FC<FeedProps> = ({ posts, currentTab, onConnect, onAcceptMatch, onChat, onUserClick }) => {
  if (posts.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-lg">No posts here yet.</p>
        <p className="text-sm text-gray-400">
            {currentTab === 'matching' ? "Connect with people in Matchazon Place first!" : 
             currentTab === 'matched' ? "Wait for matches to be accepted!" : "Check back later."}
        </p>
      </div>
    );
  }

  return (
    <div className="px-2 pb-24">
      {/* Masonry Layout using Tailwind Columns */}
      <div className="columns-2 gap-2 space-y-2">
        {posts.map((post) => (
          <div key={post.id} className="break-inside-avoid mb-2 bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 relative group">
            
            {/* Image / Media Section */}
            {post.type === ContentType.IMAGE || post.type === ContentType.VIDEO ? (
                 <div className="relative w-full">
                     <img 
                        src={post.mediaUrl} 
                        alt={post.title} 
                        className="w-full h-auto object-cover"
                        loading="lazy"
                     />
                     {post.type === ContentType.VIDEO && (
                        <div className="absolute top-2 right-2 bg-black/30 p-1 rounded-full backdrop-blur-sm">
                            <Play size={12} className="text-white fill-current" />
                        </div>
                     )}
                 </div>
            ) : (
                // Text only placeholder gradient
                <div className="h-32 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center p-4">
                    <p className="text-gray-500 text-xs italic text-center line-clamp-3">{post.content}</p>
                </div>
            )}

            {/* Content Section */}
            <div className="p-3">
                <h3 className="font-bold text-gray-900 text-sm leading-tight mb-1 line-clamp-2">
                    {post.title || post.content.substring(0, 30)}
                </h3>

                {/* Display Time if exists */}
                {post.scheduledTime && (
                    <div className="flex items-center gap-1 text-xs text-purple-600 font-medium mb-2">
                        <Clock size={12} />
                        <span>{post.scheduledTime}</span>
                    </div>
                )}
                
                <div className="flex items-center justify-between mt-2">
                    <div 
                        className="flex items-center gap-1.5 overflow-hidden cursor-pointer hover:bg-gray-50 rounded p-0.5 transition-colors"
                        onClick={(e) => { e.stopPropagation(); onUserClick(post.userId, post.userName, post.userAvatar); }}
                    >
                        <img src={post.userAvatar} alt="" className="w-5 h-5 rounded-full border border-gray-200 flex-shrink-0" />
                        <span className="text-[10px] text-gray-500 truncate max-w-[60px] hover:text-purple-600 hover:underline">{post.userName}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-400">
                        <Heart size={12} className={post.likes > 100 ? "fill-red-500 text-red-500" : ""} />
                        <span className="text-[10px]">{post.likes}</span>
                    </div>
                </div>

                {/* Action Buttons Logic */}
                <div className="mt-3 pt-2 border-t border-gray-50">
                    {currentTab === 'place' && (
                        <button 
                            onClick={(e) => { e.stopPropagation(); onConnect(post.id); }}
                            className="w-full bg-gray-900 text-white text-xs py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                        >
                            Connect
                        </button>
                    )}

                    {currentTab === 'matching' && (
                        <div className="space-y-2">
                             <div className="w-full bg-yellow-100 text-yellow-800 text-xs py-1 px-2 rounded text-center">
                                 Pending Approval...
                             </div>
                             {/* Simulation Button */}
                             <button 
                                onClick={(e) => { e.stopPropagation(); onAcceptMatch(post.id); }}
                                className="w-full border border-green-600 text-green-600 text-xs py-1 rounded hover:bg-green-50"
                             >
                                (Simulate Accept)
                             </button>
                        </div>
                    )}

                    {currentTab === 'matched' && (
                        <button 
                            onClick={(e) => { e.stopPropagation(); onChat(post); }}
                            className="w-full bg-purple-600 text-white text-xs py-2 rounded-lg font-semibold hover:bg-purple-700 flex items-center justify-center gap-2"
                        >
                            <MessageCircle size={14} /> Chat
                        </button>
                    )}
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};