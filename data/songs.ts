export interface Song {
  title: string;
  artist: string;
  audioUrl: string;
  coverImage: string;
  dedication: string;
}

export const songsData: Song[] = [
  {
    title: 'Our Song',
    artist: 'Your Favourite',
    audioUrl: '/audio/song1.mpeg',
    coverImage: '/images/songs/cover1.jpg',
    dedication: 'My Proposal ... 💕',
  },
  {
    title: 'Dekhechi Rupsagorer',
    artist: 'Your Elegance in Saree ',
    audioUrl: '/audio/song2.mpeg',
    coverImage: '/images/songs/cover2.jpg',
    dedication: 'We in Traditional a different story ...',
  },
  {
    title: 'Tumhe Jo Maine Dekha',
    artist: 'Your Eyes ',
    audioUrl: '/audio/song3.mpeg',
    coverImage: '/images/songs/cover3.jpg',
    dedication: 'Tumhare in Aankhon mein main kab ka doob chuka hoon 💕',
  },
];

export interface VoiceMessage {
  title: string;
  audioUrl: string;
  date: string;
  duration: string;
}

export const voiceMessages: VoiceMessage[] = [
  {
    title: 'Good Morning',
    audioUrl: '/audio/voice1.mpeg',
    date: 'February 10, 2026',
    duration: '2:00',
  },
  {
    title: 'I Love You',
    audioUrl: '/audio/voice2.mpeg',
    date: 'February 14, 2026',
    duration: '1:27',
  },
];
