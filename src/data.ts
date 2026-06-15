import { TourEvent, VideoItem, GalleryItem } from './types';

export const tourEvents: TourEvent[] = [
  {
    id: '1',
    date: '2026-06-25',
    city: 'Tenerife, Canarias',
    venue: 'Afrofayah Festival Opening (Headliner)',
    ticketUrl: '#booking',
    soldOut: false
  },
  {
    id: '2',
    date: '2026-07-11',
    city: 'Las Palmas, Gran Canaria',
    venue: 'Bio Ritmos Afro-Beat Stage',
    ticketUrl: 'https://instagram.com/sistah_vibes',
    soldOut: true
  },
  {
    id: '3',
    date: '2026-08-16',
    city: 'Benicàssim, Castellón',
    venue: 'Rototom Sunsplash (Official Stage & Hosting)',
    ticketUrl: 'https://rototomsunsplash.com',
    soldOut: false
  },
  {
    id: '4',
    date: '2026-09-04',
    city: 'San José, Costa Rica',
    venue: 'Pura Vida Roots Session - Club Vertigo',
    ticketUrl: 'https://instagram.com/sistah_vibes',
    soldOut: false
  },
  {
    id: '5',
    date: '2026-10-18',
    city: 'Madrid, España',
    venue: 'Shoko Afrohouse Night',
    ticketUrl: 'https://instagram.com/sistah_vibes',
    soldOut: false
  },
  {
    id: '6',
    date: '2026-11-21',
    city: 'Tenerife, Canarias',
    venue: 'Canarias Jazz & Más (Sound System Stage)',
    ticketUrl: '#booking',
    soldOut: false
  }
];

export const videosList: VideoItem[] = [
  {
    id: 'highlight-instagram',
    title: 'Pura Vida Musical - Live Tenerife (April 30, 2024)',
    embedId: 'C6Xy_e6sn7n', // Simulated or real
    type: 'instagram',
    thumbnail: 'https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'vid-rototom',
    title: 'Rototom Sunsplash Live Vibe & Presentation Highlight',
    embedId: 'l1vj5_Sunsplash',
    type: 'youtube',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'vid-afrofayah',
    title: 'Afrofayah Festival Aftermovie Official Beat',
    embedId: 'afrofayah_after',
    type: 'youtube',
    thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600'
  }
];

// Rich set of images for the masonry gallery
export const galleryItems: GalleryItem[] = [
  {
    id: 'g-1',
    category: 'afrohouse',
    imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=800',
    title: 'Afrohouse Electric Sunrise'
  },
  {
    id: 'g-2',
    category: 'rototom',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800',
    title: 'Rototom Presenter Vibes'
  },
  {
    id: 'g-3',
    category: 'reggae',
    imageUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&q=80&w=800',
    title: 'Roots Reggae Connection'
  },
  {
    id: 'g-4',
    category: 'backstage',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&q=80&w=800',
    title: 'Canary Islands Sunset Backstage'
  },
  {
    id: 'g-5',
    category: 'afrohouse',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800',
    title: 'Late Night Synthesis'
  },
  {
    id: 'g-6',
    category: 'rototom',
    imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=800',
    title: 'Main Stage Radiance'
  },
  {
    id: 'g-7',
    category: 'reggae',
    imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800',
    title: 'Vinyl Selection Ritual'
  },
  {
    id: 'g-8',
    category: 'backstage',
    imageUrl: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?auto=format&fit=crop&q=80&w=800',
    title: 'Sistah Vibes Dynamic Flow'
  }
];
