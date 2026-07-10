export interface SiteSettings {
  siteName: string;
  heroTitle: string;
  heroSubtitle: string;
  noticeBanner: string;
  instagramUrl: string;
  youtubeUrl: string;
  kakaoUrl: string;
  contactEmail: string;
  primaryColor: string; // Hex color e.g. '#0052a5'
}

export interface Post {
  id: string;
  category: 'announcement' | 'review' | 'gallery';
  title: string;
  content: string;
  author: string;
  createdAt: string;
  views: number;
  imageUrl?: string;
}

export interface Application {
  id: string;
  name: string;
  birthdate: string;
  phone: string;
  age: string;
  motivation: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Chant {
  id: string;
  title: string;
  lyrics: string;
  description?: string;
  audioDuration?: string;
}

export interface MatchSchedule {
  id: string;
  opponent: string; // For matches. For events, can store main title or organizer.
  opponentLogoUrl?: string;
  date: string; // format "2026.07.15 19:30"
  stadium: string; // location/venue
  isHome: boolean;
  ticketLink?: string;
  
  // Extended fields for Event Management
  type?: 'match' | 'gathering' | 'special'; // Default is 'match'
  title?: string; // Event title if not a match
  description?: string; // Event description
  maxParticipants?: number; // Optional attendee limit
  participants?: string[]; // Array of registered user emails who RSVP'd
}

export interface User {
  email: string;
  nickname: string;
  name: string;
  age: string;
  phone: string;
  profilePic?: string;
  passwordQuestion?: string;
  passwordAnswer?: string;
  createdAt: string;
}
