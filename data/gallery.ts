export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  caption: string;
  type: 'image' | 'video';
  aspectRatio?: number;
}

export const galleryData: GalleryItem[] = [
  {
    id: 1,
    src: '/images/gallery/photo1.jpg',
    alt: 'Random Click',
    caption: 'My world 🌍',
    type: 'image',
    aspectRatio: 1.5,
  },
  {
    id: 2,
    src: '/images/gallery/photo2.jpg',
    alt: 'Beach Diaries',
    caption: 'Sandy toes and salty kisses 🏖️',
    type: 'image',
    aspectRatio: 1.2,
  },
  {
    id: 3,
    src: '/images/gallery/photo3.jpg',
    alt: 'Coffee date',
    caption: 'Candid ☕',
    type: 'image',
    aspectRatio: 0.8,
  },
  {
    id: 4,
    src: '/images/gallery/photo4.jpg',
    alt: 'Laughing together',
    caption: 'We In Traditional A Different Story 💛',
    type: 'image',
    aspectRatio: 1.3,
  },
  {
    id: 5,
    src: '/images/gallery/photo5.jpg',
    alt: 'Beach day',
    caption: 'Apur Sangsar 🏖️',
    type: 'image',
    aspectRatio: 1.5,
  },
  {
    id: 6,
    src: '/images/gallery/photo6.jpg',
    alt: 'Cozy night in',
    caption: 'Movie Dates 🎬',
    type: 'image',
    aspectRatio: 1.0,
  },
  {
    id: 7,
    src: '/images/gallery/photo7.jpg',
    alt: 'Dancing',
    caption: 'Aunty ke Pathai ? 💃',
    type: 'image',
    aspectRatio: 0.9,
  },
  {
    id: 8,
    src: '/images/gallery/photo8.jpg',
    alt: 'Hiking adventure',
    caption: 'Ektu Besi ei Sundor na Meye ta ? 🥹 ',
    type: 'image',
    aspectRatio: 1.4,
  },
  {
    id: 9,
    src: '/images/gallery/photo9.jpg',
    alt: 'City lights',
    caption: 'Urban adventures 🌃',
    type: 'image',
    aspectRatio: 1.1,
  },
  {
    id: 10,
    src: '/images/gallery/photo10.jpg',
    alt: 'Picnic day',
    caption: 'Exploring 🧺',
    type: 'image',
    aspectRatio: 1.6,
  },
  {
    id: 11,
    src: '/images/gallery/photo11.jpg',
    alt: 'Stargazing',
    caption: 'Chunari Chunari ✨',
    type: 'image',
    aspectRatio: 1.2,
  },
  {
    id: 12,
    src: '/images/gallery/photo12.jpg',
    alt: 'Forever us',
    caption: 'You and me, always 💕',
    type: 'image',
    aspectRatio: 1.0,
  },
];
