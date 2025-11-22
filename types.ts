export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: 'limited' | 'custom' | 'merch';
  isNew?: boolean;
}

export interface RadioState {
  isPlaying: boolean;
  volume: number;
  currentTrack: string;
  listeners: number;
}

export interface GeneratedDesign {
  id: string;
  imageUrl: string;
  prompt: string;
  createdAt: Date;
}
