import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { CategoryFilter } from './components/CategoryFilter';
import { Feed } from './components/Feed';
import { Navbar } from './components/Navbar';
import { CreatePost } from './components/CreatePost';
import { Profile } from './components/Profile';
import { AiSearch } from './components/AiSearch';
import { ChatInterface } from './components/ChatInterface';
import { ConnectionsList } from './components/ConnectionsList';
import { MOCK_POSTS } from './constants';
import { Post, AiMatchResult, MatchStatus, Connection } from './types';
import { Plus, MapPin, Bell } from 'lucide-react';

interface ProfileData {
    userId: string;
    name: string;
    avatar: string;
    bio?: string;
    location?: string;
}

function App() {
    const [view, setView] = useState<'home' | 'profile' | 'search' | 'connections'>('home');

    // Tracks which user profile we are looking at. Null means 'me' (logged in user).
    const [viewingProfile, setViewingProfile] = useState<ProfileData | null>(null);

    // My Profile State
    const [myProfile, setMyProfile] = useState<ProfileData>({
        userId: 'me',
        name: 'My Account',
        avatar: 'https://picsum.photos/seed/me/150/150',
        bio: 'Digital Creator',
        location: 'San Francisco, CA'
    });

    // Home Sub-tabs
    const [homeTab, setHomeTab] = useState<'place' | 'matching' | 'matched'>('place');

    const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [isCreatingPost, setIsCreatingPost] = useState(false);
    const [searchResults, setSearchResults] = useState<AiMatchResult[] | null>(null);

    // Connections / Contacts
    const [connections, setConnections] = useState<Connection[]>([
        // Mock initial connections
        {
            id: 'init-1',
            userId: 'u-init-1',
            userName: 'Sarah Miller',
            userAvatar: 'https://picsum.photos/seed/sarah/100/100',
            connectedFor: 'Salsa Dance Partner',
            category: 'activity',
            timestamp: Date.now() - 86400000
        },
        {
            id: 'init-2',
            userId: 'u-init-2',
            userName: 'Mike Ross',
            userAvatar: 'https://picsum.photos/seed/mike/100/100',
            connectedFor: 'Legal Intern Job',
            category: 'jobs',
            timestamp: Date.now() - 172800000
        }
    ]);

    // Chat State
    const [activeChatPost, setActiveChatPost] = useState<Post | null>(null);

    // Notification State
    const [matchNotification, setMatchNotification] = useState<{ show: boolean, name: string, postId: string } | null>(null);
    const [unseenMatches, setUnseenMatches] = useState(0);

    // Mock Location
    const [location, setLocation] = useState("Locating...");

    useEffect(() => {
        // Simulate getting location
        setTimeout(() => setLocation("San Francisco, CA"), 1500);
    }, []);

    // Auto-Match Simulation (Randomly match one every minute)
    useEffect(() => {
        const interval = setInterval(() => {
            setPosts(currentPosts => {
                const pendingPosts = currentPosts.filter(p => p.status === MatchStatus.MATCHING);
                // Filter out private posts for random matching in place
                const availablePosts = currentPosts.filter(p => (p.status === MatchStatus.NONE || !p.status) && p.visibility === 'PUBLIC');

                let targetPostId: string | null = null;
                let targetUserName = '';

                if (pendingPosts.length > 0) {
                    const target = pendingPosts[Math.floor(Math.random() * pendingPosts.length)];
                    targetPostId = target.id;
                    targetUserName = target.userName;
                } else if (availablePosts.length > 0) {
                    const target = availablePosts[Math.floor(Math.random() * availablePosts.length)];
                    targetPostId = target.id;
                    targetUserName = target.userName;
                }

                if (targetPostId) {
                    setMatchNotification({
                        show: true,
                        name: targetUserName,
                        postId: targetPostId
                    });

                    // Increment unseen count when a new match happens
                    setUnseenMatches(prev => prev + 1);

                    setTimeout(() => {
                        setMatchNotification(prev => prev?.postId === targetPostId ? { ...prev, show: false } : prev);
                    }, 4000);

                    return currentPosts.map(p =>
                        p.id === targetPostId
                            ? { ...p, status: MatchStatus.MATCHED }
                            : p
                    );
                }
                return currentPosts;
            });
        }, 60000);

        return () => clearInterval(interval);
    }, []);

    // Filter logic based on Tab AND Category
    const visiblePosts = useMemo(() => {
        if (view === 'search' && searchResults) {
            return searchResults.map(r => r.post);
        }

        let filteredByStatus = posts;
        if (homeTab === 'place') {
            // Filter out private posts from the public place
            filteredByStatus = posts.filter(p => (p.status === MatchStatus.NONE || !p.status) && p.visibility === 'PUBLIC');
        } else if (homeTab === 'matching') {
            filteredByStatus = posts.filter(p => p.status === MatchStatus.MATCHING);
        } else if (homeTab === 'matched') {
            filteredByStatus = posts.filter(p => p.status === MatchStatus.MATCHED);
        }

        if (selectedCategory) {
            return filteredByStatus.filter(p => p.category === selectedCategory);
        }
        return filteredByStatus;
    }, [posts, selectedCategory, view, searchResults, homeTab]);

    const handlePostCreated = (newPost: Post) => {
        setPosts([newPost, ...posts]);
        setIsCreatingPost(false);
        // If it's a public post, go to feed. If private, maybe stay or go to profile?
        // For simplicity, always go to home, user can check profile for private.
        if (newPost.visibility === 'PUBLIC') {
            setView('home');
            setHomeTab('place');
            setSelectedCategory(null);
        } else {
            setView('profile');
            setViewingProfile(null); // Go to my profile
        }
    };

    const handleConnect = (postId: string) => {
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, status: MatchStatus.MATCHING } : p));
    };

    const handleAcceptMatch = (postId: string) => {
        // 1. Update Post Status
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, status: MatchStatus.MATCHED } : p));

        // 2. Add to Connections List
        const post = posts.find(p => p.id === postId);
        if (post) {
            // Check if already connected to avoid duplicates
            if (!connections.find(c => c.userId === post.userId && c.connectedFor === (post.title || post.category))) {
                const newConnection: Connection = {
                    id: Date.now().toString(),
                    userId: post.userId,
                    userName: post.userName,
                    userAvatar: post.userAvatar,
                    connectedFor: post.title || post.category,
                    category: post.category,
                    timestamp: Date.now()
                };
                setConnections(prev => [newConnection, ...prev]);
            }
        }
    };

    const handleChat = (post: Post) => {
        setActiveChatPost(post);
    };

    const handleSearchResults = (results: AiMatchResult[]) => {
        setSearchResults(results);
    };

    const handleUserClick = (userId: string, userName: string, userAvatar: string) => {
        setActiveChatPost(null);
        if (userId === 'me') {
            setViewingProfile(null);
        } else {
            setViewingProfile({ userId, name: userName, avatar: userAvatar });
        }
        setView('profile');
    };

    const handleViewChange = (newView: 'home' | 'profile' | 'search' | 'connections') => {
        if (newView === 'profile') {
            setViewingProfile(null);
        }
        setView(newView);
    };

    const handleTabChange = (tab: 'place' | 'matching' | 'matched') => {
        setHomeTab(tab);
        if (tab === 'matched') {
            // Clear the notification badge when user visits the matched tab
            setUnseenMatches(0);
        }
    };

    const profilePosts = useMemo(() => {
        if (view !== 'profile') return [];
        if (!viewingProfile) {
            return posts.filter(p => p.userId === 'me');
        }
        return posts.filter(p => p.userId === viewingProfile.userId);
    }, [view, viewingProfile, posts]);

    const myPosts = useMemo(() => posts.filter(p => p.userId === 'me'), [posts]);

    const matchingCount = posts.filter(p => p.status === MatchStatus.MATCHING).length;
    const handleUpdateProfile = (updatedData: Partial<ProfileData>) => {
        setMyProfile(prev => ({ ...prev, ...updatedData }));
    };

    const matchedCount = posts.filter(p => p.status === MatchStatus.MATCHED).length;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900 relative">
            {matchNotification?.show && (
                <div
                    className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[100] bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 cursor-pointer animate-bounce"
                    onClick={() => {
                        handleTabChange('matched');
                        setMatchNotification(prev => prev ? { ...prev, show: false } : null);
                    }}
                >
                    <div className="bg-green-500 p-1 rounded-full"><Bell size={16} fill="white" /></div>
                    <span className="font-semibold text-sm">Matched with {matchNotification.name}!</span>
                </div>
            )}

            {activeChatPost && (
                <ChatInterface
                    post={activeChatPost}
                    onBack={() => setActiveChatPost(null)}
                    onUserClick={handleUserClick}
                />
            )}

            {view !== 'profile' && <Header />}

            <main className="flex-1 flex flex-col max-w-6xl mx-auto w-full">

                {view === 'home' && (
                    <>
                        <div className="flex items-center justify-between px-4 py-2 bg-white/50 backdrop-blur text-sm mb-2 border-b border-gray-100">
                            <div className="flex items-center text-gray-600">
                                <MapPin size={14} className="mr-1 text-purple-600" />
                                <span className="font-medium">Current Location:</span>
                                <span className="ml-1 text-gray-900">{location}</span>
                            </div>
                            <div className="text-xs text-purple-600 font-semibold bg-purple-50 px-2 py-1 rounded-full">
                                24 people near you
                            </div>
                        </div>

                        <div className="flex justify-center space-x-4 mb-4 px-4">
                            {[
                                { id: 'place', label: 'Matchazon Place', count: 0 },
                                { id: 'matching', label: 'Matching', count: matchingCount }, // Matching still shows total pending
                                { id: 'matched', label: 'Matched', count: unseenMatches } // Matched now shows unseen count
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => handleTabChange(tab.id as any)}
                                    className={`relative px-4 py-2 rounded-full text-sm font-bold transition-all shadow-sm ${homeTab === tab.id
                                        ? 'bg-gray-900 text-white scale-105'
                                        : 'bg-white text-gray-500 hover:bg-gray-100'
                                        }`}
                                >
                                    {tab.label}
                                    {tab.count > 0 && (
                                        <span className={`absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 rounded-full border-2 border-white ${tab.id === 'matched' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                                            }`}>
                                            {tab.count}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="px-4">
                            <AiSearch allPosts={posts} onResultsFound={(results) => {
                                handleSearchResults(results);
                                setView('search');
                            }} />
                        </div>

                        <CategoryFilter
                            selectedCategory={selectedCategory}
                            onSelect={setSelectedCategory}
                        />

                        <div className="mt-4">
                            <Feed
                                posts={visiblePosts}
                                currentTab={homeTab}
                                onConnect={handleConnect}
                                onAcceptMatch={handleAcceptMatch}
                                onChat={handleChat}
                                onUserClick={handleUserClick}
                            />
                        </div>
                    </>
                )}

                {view === 'search' && (
                    <div className="px-4 mt-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-gray-800">Search Results</h2>
                            <button onClick={() => setView('home')} className="text-purple-600 text-sm hover:underline">Clear Search</button>
                        </div>
                        <Feed
                            posts={searchResults ? searchResults.map(r => r.post) : []}
                            currentTab="place"
                            onConnect={handleConnect}
                            onAcceptMatch={() => { }}
                            onChat={() => { }}
                            onUserClick={handleUserClick}
                        />
                    </div>
                )}

                {view === 'connections' && (
                    <ConnectionsList
                        connections={connections}
                        onChat={handleChat}
                        onUserClick={handleUserClick}
                    />
                )}

                {view === 'profile' && (
                    <Profile
                        userPosts={profilePosts}
                        isOwnProfile={!viewingProfile}
                        profileData={viewingProfile || myProfile}
                        onBack={() => setView('home')}
                        onConnect={handleConnect}
                        onChat={handleChat}
                        onUserClick={handleUserClick}
                        onUpdateProfile={!viewingProfile ? handleUpdateProfile : undefined}
                    />
                )}
            </main>

            <button
                onClick={() => setIsCreatingPost(true)}
                className="fixed bottom-20 right-6 md:bottom-10 md:right-10 w-14 h-14 bg-black text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-40 border-2 border-white"
            >
                <Plus size={28} />
            </button>

            {isCreatingPost && (
                <CreatePost
                    userPosts={myPosts}
                    onPostCreated={handlePostCreated}
                    onCancel={() => setIsCreatingPost(false)}
                />
            )}

            <Navbar setView={handleViewChange} activeView={view} />
        </div>
    );
}

export default App;