export type Language = 'es' | 'en';

export interface TranslationDict {
  nav: {
    bio: string;
    music: string;
    radio: string;
    tour: string;
    videos: string;
    gallery: string;
    booking: string;
  };
  hero: {
    subtitle: string;
    cta_music: string;
    cta_booking: string;
  };
  bio: {
    title: string;
    p1: string;
    p2: string;
    p3: string;
    cta_read_more: string;
  };
  music: {
    title: string;
    subtitle: string;
    dj_console: string;
    play_interactive: string;
    stop_interactive: string;
    now_playing: string;
    unmute: string;
    mute: string;
  };
  radio: {
    title: string;
    subtitle: string;
    description: string;
    next_show: string;
    countdown_days: string;
    countdown_hours: string;
    countdown_minutes: string;
    countdown_seconds: string;
    next_date: string;
    schedule: string;
  };
  tour: {
    title: string;
    subtitle: string;
    btn_follow: string;
    date: string;
    location: string;
    venue: string;
    tickets: string;
    sold_out: string;
  };
  videos: {
    title: string;
    subtitle: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    filter_all: string;
  };
  physio: {
    title: string;
    subtitle: string;
    quote: string;
    cta: string;
  };
  booking: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    btn_send: string;
    btn_sending: string;
    btn_success: string;
    copy_email: string;
    copied: string;
  };
  footer: {
    tagline: string;
    dev: string;
  };
}

export interface TourEvent {
  id: string;
  date: string;
  city: string;
  venue: string;
  ticketUrl: string;
  soldOut?: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  embedId: string;
  type: 'instagram' | 'youtube';
  thumbnail: string;
}

export interface GalleryItem {
  id: string;
  category: 'afrohouse' | 'reggae' | 'rototom' | 'backstage';
  imageUrl: string;
  title: string;
}
