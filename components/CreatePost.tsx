import React, { useState, useRef } from 'react';
import { Camera, Image as ImageIcon, X, Trash2, Plus, ChevronLeft, Globe, Lock, Clock } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { Post, ContentType, MatchStatus, Visibility } from '../types';
import { generateAiTags } from '../services/geminiService';

interface CreatePostProps {
  userPosts: Post[];
  onPostCreated: (post: Post) => void;
  onCancel: () => void;
}

type Mode = 'menu' | 'create';

export const CreatePost: React.FC<CreatePostProps> = ({ userPosts, onPostCreated, onCancel }) => {
  const [mode, setMode] = useState<Mode>('menu');

  // Helper to get current formatted time
  const getCurrentTime = () => {
    return new Date().toLocaleString([], { 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    });
  };

  // Create Form State
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  // Initialize with current time
  const [scheduledTime, setScheduledTime] = useState(getCurrentTime());
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [visibility, setVisibility] = useState<Visibility>('PUBLIC');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate AI processing
    const tags = await generateAiTags(content);

    const newPost: Post = {
        id: Date.now().toString(),
        userId: 'me',
        userName: 'My Account', // Simulated logged in user
        userAvatar: 'https://picsum.photos/seed/me/100/100',
        category: category,
        title: title || 'New Update',
        scheduledTime: scheduledTime || undefined,
        content: content,
        type: selectedImage ? ContentType.IMAGE : ContentType.TEXT,
        mediaUrl: selectedImage || undefined,
        timestamp: Date.now(),
        likes: 0,
        aiTags: tags,
        status: MatchStatus.NONE,
        visibility: visibility
    };

    setTimeout(() => {
        onPostCreated(newPost);
        setIsSubmitting(false);
    }, 800);
  };

  const handleRepostClick = (originalPost: Post) => {
    // Pre-fill the form with the original post data
    setContent(originalPost.content);
    setTitle(originalPost.title || '');
    // Use original scheduled time or fallback to current time
    setScheduledTime(originalPost.scheduledTime || getCurrentTime());
    setCategory(originalPost.category);
    setSelectedImage(originalPost.mediaUrl || null);
    setVisibility(originalPost.visibility);
    
    // Switch to create mode to allow editing
    setMode('create');
  };

  // --- RENDER: MENU MODE ---
  if (mode === 'menu') {
    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl animate-fade-in-up max-h-[85vh] flex flex-col">
                <div className="flex justify-between items-center mb-4 flex-shrink-0">
                    <h2 className="text-xl font-bold text-gray-800">Create Content</h2>
                    <button onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                </div>

                {/* Create New Button */}
                <button 
                    onClick={() => {
                        // Reset form for fresh start
                        setContent('');
                        setTitle('');
                        setScheduledTime(getCurrentTime()); // Reset to current time
                        setCategory(CATEGORIES[0].id);
                        setSelectedImage(null);
                        setVisibility('PUBLIC');
                        setMode('create');
                    }}
                    className="flex items-center gap-4 p-4 rounded-xl border-2 border-dashed border-purple-300 hover:border-purple-500 hover:bg-purple-50 transition-all group text-left mb-6 flex-shrink-0 shadow-sm"
                >
                    <div className="bg-purple-100 p-3 rounded-full group-hover:bg-purple-200 transition-colors">
                        <Plus size={24} className="text-purple-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">Create New Post</h3>
                        <p className="text-sm text-gray-500">Start something fresh</p>
                    </div>
                </button>

                {/* Repost Section */}
                <div className="flex-1 overflow-y-auto min-h-0">
                    <div className="flex items-center gap-2 mb-3 sticky top-0 bg-white py-2 z-10">
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Use Past Post as Template</h3>
                        <div className="h-px bg-gray-200 flex-1"></div>
                    </div>
                    
                    {userPosts.length === 0 ? (
                        <div className="text-center py-12 text-gray-400 text-sm bg-gray-50 rounded-xl border border-gray-100 flex flex-col items-center justify-center h-48">
                            <p>No previous posts found.</p>
                            <button onClick={() => setMode('create')} className="text-purple-600 font-bold mt-2 hover:underline">
                                Create your first post!
                            </button>
                        </div>
                    ) : (
                        <div className="columns-2 gap-3 space-y-3 pb-2 block">
                            {userPosts.map(post => (
                                <div 
                                    key={post.id} 
                                    onClick={() => handleRepostClick(post)}
                                    className="break-inside-avoid border border-gray-200 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-orange-500 transition-all relative group shadow-sm bg-white mb-3"
                                >
                                    {post.mediaUrl ? (
                                        <div className="w-full">
                                            <img src={post.mediaUrl} className="w-full h-auto object-cover" alt="Preview" />
                                        </div>
                                    ) : (
                                        <div className="h-32 w-full bg-gradient-to-br from-gray-50 to-gray-100 p-3 flex items-center justify-center text-xs text-gray-500 text-center italic">
                                            "{post.content.substring(0, 50)}..."
                                        </div>
                                    )}
                                    <div className="p-2 bg-white">
                                        <p className="font-bold text-xs truncate text-gray-800">{post.title || post.category}</p>
                                        <div className="flex items-center justify-between mt-1">
                                             <span className="text-[10px] text-gray-400">{new Date(post.timestamp).toLocaleDateString()}</span>
                                             <div className="flex items-center gap-1">
                                                 {post.visibility === 'PRIVATE' && <Lock size={10} className="text-gray-400" />}
                                                 <span className="bg-gray-100 text-gray-600 text-[10px] px-1.5 rounded font-medium">Use</span>
                                             </div>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
  }

  // --- RENDER: CREATE MODE (Standard Form) ---
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl animate-fade-in-up max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
                <button onClick={() => setMode('menu')} className="p-1 hover:bg-gray-100 rounded-full"><ChevronLeft /></button>
                <h2 className="text-xl font-bold text-gray-800">
                    {title ? 'Edit & Post' : 'New Post'}
                </h2>
            </div>
            <button onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Visibility Toggle */}
            <div className="flex bg-gray-100 p-1 rounded-lg">
                <button
                    type="button"
                    onClick={() => setVisibility('PUBLIC')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all ${
                        visibility === 'PUBLIC' 
                        ? 'bg-white text-purple-600 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    <Globe size={16} /> Public Place
                </button>
                <button
                    type="button"
                    onClick={() => setVisibility('PRIVATE')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all ${
                        visibility === 'PRIVATE' 
                        ? 'bg-white text-gray-800 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    <Lock size={16} /> My Growth (Private)
                </button>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input 
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Give your post a short title"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time / Schedule</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <Clock size={16} />
                    </div>
                    <input 
                        type="text"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        placeholder="e.g. Tomorrow at 2 PM"
                        className="w-full pl-10 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                >
                    {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
            </div>

            <div>
                <textarea 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="What's on your mind?"
                    className="w-full p-3 border border-gray-300 rounded-lg h-32 resize-none focus:ring-2 focus:ring-purple-500 outline-none"
                    required
                />
            </div>

            {selectedImage && (
              <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden group">
                <img src={selectedImage} alt="Selected" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )}

            <div className="flex gap-2">
                 <input 
                   type="file" 
                   ref={fileInputRef} 
                   onChange={handleImageSelect} 
                   accept="image/*" 
                   className="hidden" 
                 />
                 <button 
                   type="button" 
                   onClick={() => fileInputRef.current?.click()}
                   className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-600 text-sm active:scale-95 transition-transform"
                 >
                    <ImageIcon size={18} /> Photo
                 </button>
                 <button type="button" className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-600 text-sm opacity-50 cursor-not-allowed" title="Video upload not enabled in this demo">
                    <Camera size={18} /> Video
                 </button>
            </div>

            <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full py-3 font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-70 disabled:cursor-not-allowed ${
                    visibility === 'PUBLIC' 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'bg-gray-800 text-white'
                }`}
            >
                {isSubmitting ? 'Processing...' : visibility === 'PUBLIC' ? 'Post to Matchazon Place' : 'Save to My Growth'}
            </button>
        </form>
      </div>
    </div>
  );
};