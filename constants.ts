import { Category, Post, ContentType, MatchStatus } from './types';

export const CATEGORIES: Category[] = [
  { id: 'soulmate', label: 'Your Soulmate', color: 'bg-pink-500' },
  { id: 'community', label: 'Your community', color: 'bg-blue-500' },
  { id: 'lostfound', label: 'Lost and found', color: 'bg-yellow-500' },
  { id: 'cars', label: 'Second hand cars', color: 'bg-red-500' },
  { id: 'jobs', label: 'Hiring for jobs', color: 'bg-green-500' },
  { id: 'activity', label: 'Activity', color: 'bg-purple-500' },
  { id: 'lease', label: 'Lease and rent', color: 'bg-indigo-500' },
  { id: 'coworker', label: 'Co-worker', color: 'bg-teal-500' },
  { id: 'parking', label: 'Parking lots', color: 'bg-gray-500' },
  { id: 'towing', label: 'Towing service', color: 'bg-orange-500' },
  { id: 'garage', label: 'Garage / Space', color: 'bg-zinc-500' },
  { id: 'mentor', label: 'Mentor', color: 'bg-cyan-500' },
];

// Categories that fall under "My Shop"
export const SHOP_CATEGORIES = ['cars', 'lease', 'parking', 'garage', 'jobs', 'towing'];

// Helper to generate posts for other users
const generatePosts = (): Post[] => {
  const posts: Post[] = [];
  let counter = 1;

  CATEGORIES.forEach((cat) => {
    // Generate 10 posts per category
    for (let i = 0; i < 10; i++) {
      const isEven = i % 2 === 0;
      posts.push({
        id: `auto-${cat.id}-${i}`,
        userId: `u-${cat.id}-${i}`,
        userName: `${cat.label} User ${i + 1}`,
        userAvatar: `https://picsum.photos/seed/user${counter}/100/100`,
        category: cat.id,
        title: `${cat.label} Opportunity #${i + 1}`,
        content: `This is a detailed description for ${cat.label}. We are looking for connections in this area. Please connect if interested! #${cat.id} #opportunity`,
        type: isEven ? ContentType.IMAGE : ContentType.TEXT,
        mediaUrl: isEven ? `https://picsum.photos/seed/post${counter}/400/${i % 3 === 0 ? 600 : 400}` : undefined,
        timestamp: Date.now() - (counter * 1000000),
        likes: Math.floor(Math.random() * 500),
        aiTags: [cat.id, 'opportunity', 'connect'],
        status: MatchStatus.NONE,
        visibility: 'PUBLIC'
      });
      counter++;
    }
  });

  // Add a specific video post example
  posts.push({
    id: 'video-demo',
    userId: 'vid-user',
    userName: 'Action Star',
    userAvatar: 'https://picsum.photos/seed/vid/100/100',
    category: 'activity',
    title: 'Weekend Hiking Trip',
    content: 'Join us for a hike!',
    type: ContentType.VIDEO,
    mediaUrl: 'https://picsum.photos/seed/hike/400/600',
    timestamp: Date.now(),
    likes: 1200,
    aiTags: ['hiking', 'video'],
    status: MatchStatus.NONE,
    visibility: 'PUBLIC'
  });

  return posts;
};

// Helper to generate posts for the 'Me' (Logged in) user
const generateMePosts = (): Post[] => {
    return [
        {
            id: 'me-1',
            userId: 'me',
            userName: 'My Account',
            userAvatar: 'https://picsum.photos/seed/me/100/100',
            category: 'activity',
            title: 'My Morning Yoga Group',
            content: 'Looking for more people to join our morning yoga sessions in the park. It is completely free and beginner friendly!',
            type: ContentType.IMAGE,
            mediaUrl: 'https://picsum.photos/seed/yoga/400/500',
            timestamp: Date.now() - 100000000,
            likes: 24,
            aiTags: ['yoga', 'health'],
            status: MatchStatus.NONE,
            visibility: 'PUBLIC'
        },
        {
            id: 'me-2',
            userId: 'me',
            userName: 'My Account',
            userAvatar: 'https://picsum.photos/seed/me/100/100',
            category: 'cars',
            title: 'Selling my old bike',
            content: 'Red mountain bike in good condition. DM for details.',
            type: ContentType.IMAGE,
            mediaUrl: 'https://picsum.photos/seed/bike/400/600',
            timestamp: Date.now() - 200000000,
            likes: 12,
            aiTags: ['bike', 'sale'],
            status: MatchStatus.NONE,
            visibility: 'PUBLIC'
        },
         {
            id: 'me-3',
            userId: 'me',
            userName: 'My Account',
            userAvatar: 'https://picsum.photos/seed/me/100/100',
            category: 'soulmate',
            title: 'Looking for a tennis partner',
            content: 'Intermediate level player looking for someone to play with on weekends. I usually play at the downtown courts.',
            type: ContentType.TEXT,
            timestamp: Date.now() - 300000000,
            likes: 5,
            aiTags: ['tennis', 'sports'],
            status: MatchStatus.NONE,
            visibility: 'PUBLIC'
        },
        {
            id: 'me-4',
            userId: 'me',
            userName: 'My Account',
            userAvatar: 'https://picsum.photos/seed/me/100/100',
            category: 'jobs',
            title: 'Graphic Designer for Hire',
            content: 'I specialize in logo design and branding. Check out my portfolio link in bio.',
            type: ContentType.IMAGE,
            mediaUrl: 'https://picsum.photos/seed/design/400/300',
            timestamp: Date.now() - 400000000,
            likes: 89,
            aiTags: ['design', 'job'],
            status: MatchStatus.NONE,
            visibility: 'PUBLIC'
        },
        {
            id: 'me-5',
            userId: 'me',
            userName: 'My Account',
            userAvatar: 'https://picsum.photos/seed/me/100/100',
            category: 'mentor',
            title: 'My Personal Journal',
            content: 'Reflecting on the last year of growth. This is a private post just for me to track my progress.',
            type: ContentType.TEXT,
            timestamp: Date.now() - 500000000,
            likes: 0,
            aiTags: ['journal', 'growth'],
            status: MatchStatus.NONE,
            visibility: 'PRIVATE'
        }
    ];
};

// Combine and Shuffle
const allPosts = [...generatePosts(), ...generateMePosts()];
export const MOCK_POSTS: Post[] = allPosts.sort(() => Math.random() - 0.5);