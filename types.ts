
export interface Track {
  id: string;
  title: string;
  artist: string;
  previewStartTime?: string;
  songwriters: { name: string; role: string }[];
  priceTier?: string;
  isExplicit?: boolean;
  audioFile?: File | null;
}

export interface Release {
  id: string;
  title: string;
  artist: string;
  type: 'Single' | 'EP' | 'Album';
  releaseDate: string;
  coverArtUrl?: string;
  status: 'draft' | 'processing' | 'distributed' | 'scheduled';
  platforms: string[];
  tracks: Track[];
  genre: string;
  upc?: string;
  stats?: {
    streams: number;
    revenue: number;
  };
}

export interface User {
  email: string;
  name: string;
  earnings: number;
  hasPaymentMethod: boolean;
}

export type ViewState = 'landing' | 'login' | 'signup' | 'dashboard' | 'upload' | 'billing';

export interface UploadFormData {
  type: 'Single' | 'EP' | 'Album';
  title: string;
  artist: string;
  featuredArtists: string[];
  genre: string;
  language: string;
  releaseDate: string;
  description: string;
  coverArt: File | null;
  isExplicit: boolean;
  tracks: Track[];
  selectedPlatforms: Record<string, boolean>;
  addOns: {
    lyrics: boolean;
    canvas: boolean;
    mastering: boolean;
    pitching: boolean;
  };
}

export const PLATFORMS_LIST = [
  { id: 'spotify', name: 'Spotify' },
  { id: 'apple', name: 'Apple Music' },
  { id: 'tiktok', name: 'TikTok' },
  { id: 'youtube', name: 'YouTube Music' },
  { id: 'amazon', name: 'Amazon Music' },
  { id: 'deezer', name: 'Deezer' },
  { id: 'tidal', name: 'TIDAL' },
  { id: 'pandora', name: 'Pandora' },
  { id: 'instagram', name: 'Instagram' },
  { id: 'iheart', name: 'iHeartRadio' },
];
