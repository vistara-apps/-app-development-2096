export interface User {
  userId: string;
  username: string;
  profilePicUrl: string;
  walletAddress?: string;
  listeningHistory: string[];
  followedArtists: string[];
  followers: string[];
  following: string[];
}

export interface Artist {
  artistId: string;
  userId: string;
  name: string;
  bio: string;
  profilePicUrl: string;
  bannerUrl?: string;
  socialLinks?: {
    website?: string;
    twitter?: string;
    instagram?: string;
  };
  musicCatalog: string[];
}

export interface Release {
  releaseId: string;
  artistId: string;
  artistName: string;
  title: string;
  genre: string;
  audioUrl: string;
  coverArtUrl: string;
  releaseDate: string;
  tags: string[];
}

export interface ListeningEvent {
  eventId: string;
  userId: string;
  releaseId: string;
  timestamp: string;
  duration: number;
}

export interface Support {
  supportId: string;
  supporterId: string;
  artistId: string;
  amount: number;
  type: 'oneTime' | 'subscription';
  timestamp: string;
  tier?: string;
}

export interface SocialPost {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  content: string;
  type: 'listening' | 'post';
  timestamp: string;
  likes: number;
  comments: number;
  track?: Release;
}