export enum ContentType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO',
  TEXT = 'TEXT'
}

export enum MatchStatus {
  NONE = 'NONE',
  MATCHING = 'MATCHING', // Pending
  MATCHED = 'MATCHED'    // Accepted/Connected
}

export type Visibility = 'PUBLIC' | 'PRIVATE';

export interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  bio: string;
  skills: string[];
  sellingItems: Post[];
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  category: string;
  content: string;
  title?: string;
  scheduledTime?: string; // New optional field for service time/schedule
  type: ContentType;
  mediaUrl?: string;
  timestamp: number;
  likes: number;
  aiTags?: string[];
  status?: MatchStatus;
  visibility: Visibility; // New field for Public vs Growth
}

export interface Connection {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  connectedFor: string;
  category: string;
  timestamp: number;
}

export interface Category {
  id: string;
  label: string;
  color: string;
}

export interface AiMatchResult {
  matchScore: number;
  reason: string;
  post: Post;
}