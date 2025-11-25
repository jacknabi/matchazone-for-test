import React, { useMemo, useState } from 'react';
import { User, MapPin, Briefcase, Link as LinkIcon, Settings, Edit3, ArrowLeft, UserPlus, MessageCircle, Play, Image as ImageIcon, Globe, Lock, ShoppingBag } from 'lucide-react';
import { Post, ContentType, MatchStatus } from '../types';
import { Feed } from './Feed';
import { SHOP_CATEGORIES } from '../constants';

interface ProfileProps {
    userPosts: Post[];
    isOwnProfile: boolean;
    profileData: {
        userId: string;
        name: string;
        avatar: string;
        bio?: string;
        location?: string;
    };
    onBack?: () => void;
    onConnect: (postId: string) => void;
    onChat: (post: Post) => void;
    onUserClick: (userId: string, name: string, avatar: string) => void;
    onUpdateProfile?: (data: Partial<{ name: string; bio: string; location: string }>) => void;
}

type ProfileTab = 'public' | 'growth' | 'shop';

export const Profile: React.FC<ProfileProps> = ({
    userPosts,
    isOwnProfile,
    profileData,
    onBack,
    onConnect,
    onChat,
    onUserClick,
    onUpdateProfile
}) => {

    const [activeTab, setActiveTab] = useState<ProfileTab>('public');
    const [isEditing, setIsEditing] = useState(false);
    const [editFormData, setEditFormData] = useState({
        name: profileData.name,
        bio: profileData.bio || '',
        location: profileData.location || ''
    });

    // Update form data when profileData changes (if not editing)
    React.useEffect(() => {
        if (!isEditing) {
            setEditFormData({
                name: profileData.name,
                bio: profileData.bio || '',
                location: profileData.location || ''
            });
        }
    }, [profileData, isEditing]);

    const handleSave = () => {
        if (onUpdateProfile) {
            onUpdateProfile(editFormData);
        }
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditFormData({
            name: profileData.name,
            bio: profileData.bio || '',
            location: profileData.location || ''
        });
        setIsEditing(false);
    };

    // Ensure we always have at least 10 posts to show for ANY profile
    const displayPosts = useMemo(() => {
        const posts = [...userPosts];
        const needed = 10 - posts.length;

        if (needed > 0) {
            for (let i = 0; i < needed; i++) {
                posts.push({
                    id: `filler-${profileData.userId}-${i}`,
                    userId: profileData.userId,
                    userName: profileData.name,
                    userAvatar: profileData.avatar,
                    category: 'activity',
                    title: `Previous Activity #${i + 1}`,
                    content: `This is a past update from ${profileData.name}. We love staying active in the community!`,
                    type: i % 3 === 0 ? ContentType.IMAGE : ContentType.TEXT,
                    mediaUrl: i % 3 === 0 ? `https://picsum.photos/seed/${profileData.userId}-filler-${i}/400/500` : undefined,
                    timestamp: Date.now() - (10000000 * (i + 1)),
                    likes: Math.floor(Math.random() * 200),
                    aiTags: ['history', 'archive'],
                    status: MatchStatus.NONE,
                    visibility: 'PUBLIC'
                });
            }
        }
        return posts;
    }, [userPosts, profileData]);

    const filteredPosts = useMemo(() => {
        return displayPosts.filter(post => {
            if (activeTab === 'growth') {
                return post.visibility === 'PRIVATE';
            } else if (activeTab === 'shop') {
                return post.visibility === 'PUBLIC' && SHOP_CATEGORIES.includes(post.category);
            } else {
                // Public tab shows all public posts
                return post.visibility === 'PUBLIC';
            }
        });
    }, [displayPosts, activeTab]);

    const handleMessageClick = () => {
        const contextPost: Post = displayPosts.length > 0 ? displayPosts[0] : {
            id: `dm-${profileData.userId}-${Date.now()}`,
            userId: profileData.userId,
            userName: profileData.name,
            userAvatar: profileData.avatar,
            category: 'general',
            content: 'Direct Profile Connection',
            title: `Chat with ${profileData.name}`,
            type: ContentType.TEXT,
            timestamp: Date.now(),
            likes: 0,
            status: undefined,
            visibility: 'PUBLIC'
        };

        onChat(contextPost);
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Top Cover & Header */}
            <div className="h-64 bg-gradient-to-r from-purple-800 via-indigo-800 to-blue-900 w-full relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-20">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-10 right-10 w-64 h-64 bg-pink-500 rounded-full blur-3xl"></div>
                </div>

                {!isOwnProfile && onBack && (
                    <button
                        onClick={onBack}
                        className="absolute top-4 left-4 z-20 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full backdrop-blur-sm transition-all"
                    >
                        <ArrowLeft size={24} />
                    </button>
                )}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50 via-gray-50/60 to-transparent"></div>
            </div>

            <div className="max-w-5xl mx-auto px-4 -mt-20 relative">

                {/* Identity Section */}
                <div className="flex flex-col md:flex-row items-start md:items-end gap-6 mb-8">
                    <div className="relative group flex-shrink-0">
                        <img
                            src={profileData.avatar}
                            alt={profileData.name}
                            className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-2xl object-cover bg-white"
                        />
                        {isOwnProfile && (
                            <button className="absolute bottom-2 right-2 bg-purple-600 text-white p-2 rounded-full shadow-lg hover:bg-purple-700 transition-transform hover:scale-110 border-2 border-white">
                                <Edit3 size={16} />
                            </button>
                        )}
                    </div>

                    <div className="flex-1 pt-2 md:pb-4 w-full">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
                            <div className="flex-1">
                                {isEditing ? (
                                    <div className="space-y-3 bg-white/50 p-4 rounded-xl border border-purple-100">
                                        <input
                                            type="text"
                                            value={editFormData.name}
                                            onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                                            className="text-2xl font-bold text-gray-900 w-full bg-white border border-gray-200 rounded-lg px-3 py-1 focus:ring-2 focus:ring-purple-500 outline-none"
                                            placeholder="Your Name"
                                        />
                                        <input
                                            type="text"
                                            value={editFormData.bio}
                                            onChange={(e) => setEditFormData({ ...editFormData, bio: e.target.value })}
                                            className="text-lg text-purple-600 font-medium w-full bg-white border border-gray-200 rounded-lg px-3 py-1 focus:ring-2 focus:ring-purple-500 outline-none"
                                            placeholder="Your Bio / Tagline"
                                        />
                                        <div className="flex items-center gap-2">
                                            <MapPin size={14} className="text-gray-500" />
                                            <input
                                                type="text"
                                                value={editFormData.location}
                                                onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                                                className="text-sm text-gray-600 w-full bg-white border border-gray-200 rounded-lg px-3 py-1 focus:ring-2 focus:ring-purple-500 outline-none"
                                                placeholder="Location"
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <h2 className="text-3xl font-bold text-gray-900">{profileData.name}</h2>
                                        <p className="text-lg text-purple-600 font-medium mt-1">
                                            {isOwnProfile ? (profileData.bio || 'Digital Creator & Entrepreneur') : profileData.bio || 'Personal Google Member'}
                                        </p>
                                        <div className="flex flex-wrap gap-3 text-gray-500 text-sm mt-2">
                                            <span className="flex items-center gap-1"><MapPin size={14} /> {profileData.location || 'San Francisco, CA'}</span>
                                            <span className="flex items-center gap-1"><LinkIcon size={14} /> personal.google/u/{profileData.userId}</span>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="flex gap-3 mt-2 md:mt-0 w-full md:w-auto">
                                {isOwnProfile ? (
                                    <>
                                        {isEditing ? (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={handleSave}
                                                    className="px-6 py-2.5 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 shadow-md transition-all"
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    onClick={handleCancel}
                                                    className="px-6 py-2.5 bg-gray-200 text-gray-700 font-semibold rounded-full hover:bg-gray-300 shadow-md transition-all"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <button className="flex-1 md:flex-none px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 shadow-md transition-all">
                                                    Dashboard
                                                </button>
                                                <button
                                                    onClick={() => setIsEditing(true)}
                                                    className="px-3 py-2.5 bg-white text-gray-700 rounded-full hover:bg-gray-50 shadow-md border border-gray-100"
                                                >
                                                    <Edit3 size={20} />
                                                </button>
                                                <button className="px-3 py-2.5 bg-white text-gray-700 rounded-full hover:bg-gray-50 shadow-md border border-gray-100">
                                                    <Settings size={20} />
                                                </button>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <button className="flex-1 md:flex-none px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 shadow-lg transition-all flex items-center justify-center gap-2">
                                            <UserPlus size={18} /> Connect
                                        </button>
                                        <button
                                            onClick={handleMessageClick}
                                            className="flex-1 md:flex-none px-6 py-2.5 bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 font-medium flex items-center justify-center gap-2 transition-colors"
                                        >
                                            <MessageCircle size={18} /> Message
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Full Width About Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="bg-purple-100 p-2 rounded-lg">
                            <User className="text-purple-600" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">My Story</h3>
                    </div>

                    <div className="space-y-6">
                        <p className="text-gray-600 text-lg leading-relaxed">
                            {isOwnProfile
                                ? "Hi there! I'm passionate about connecting people and opportunities. I use this Personal Google unit to manage my freelance creative work, sell unique hand-crafted items, and find local community events. I believe in the power of AI to bring us closer together."
                                : `${profileData.name} is an active member of the Personal Google community. They are looking for new connections in the local area and have several active listings available below.`}
                        </p>

                        <div className="grid grid-cols-3 gap-3 md:gap-4 h-48 md:h-64">
                            <div className="col-span-2 relative rounded-xl overflow-hidden group cursor-pointer">
                                <img
                                    src={`https://picsum.photos/seed/${profileData.userId}-cover/800/600`}
                                    alt="Cover"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50">
                                        <Play size={24} className="text-white fill-white ml-1" />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3 md:space-y-4">
                                <div className="h-[calc(50%-6px)] md:h-[calc(50%-8px)] rounded-xl overflow-hidden relative">
                                    <img src={`https://picsum.photos/seed/${profileData.userId}-1/400/400`} className="w-full h-full object-cover" alt="Gallery 1" />
                                </div>
                                <div className="h-[calc(50%-6px)] md:h-[calc(50%-8px)] rounded-xl overflow-hidden relative bg-gray-100 flex items-center justify-center text-gray-400">
                                    <ImageIcon size={24} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Profile Tabs */}
                <div className="mb-6 border-b border-gray-200">
                    <div className="flex gap-8 overflow-x-auto no-scrollbar">
                        <button
                            onClick={() => setActiveTab('public')}
                            className={`pb-4 text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'public' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500 hover:text-gray-800'}`}
                        >
                            <Globe size={18} /> My Post for Public
                        </button>

                        {/* Only show 'Growth' (Private) to the owner */}
                        {isOwnProfile && (
                            <button
                                onClick={() => setActiveTab('growth')}
                                className={`pb-4 text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'growth' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500 hover:text-gray-800'}`}
                            >
                                <Lock size={18} /> My Growth (Private)
                            </button>
                        )}

                        <button
                            onClick={() => setActiveTab('shop')}
                            className={`pb-4 text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'shop' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500 hover:text-gray-800'}`}
                        >
                            <ShoppingBag size={18} /> My Shop
                        </button>
                    </div>
                </div>

                {/* Posts Grid */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">
                            {activeTab === 'public' ? 'Public Activity' : activeTab === 'growth' ? 'Private Journal' : 'Items for Sale'}
                        </h3>
                        <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-full">
                            {filteredPosts.length} Items
                        </span>
                    </div>

                    <div className="bg-white/50 p-2 rounded-2xl">
                        <Feed
                            posts={filteredPosts}
                            currentTab="place"
                            onConnect={onConnect}
                            onAcceptMatch={() => { }}
                            onChat={onChat}
                            onUserClick={onUserClick}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};