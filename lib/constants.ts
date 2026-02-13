// Relationship start date - UPDATE THIS WITH YOUR ACTUAL DATE
export const RELATIONSHIP_START_DATE = new Date('2025-11-23T00:25:00');

// Navigation items
export const NAV_ITEMS = [
  { name: 'Home', href: '/', icon: '🏠' },
  { name: 'Timeline', href: '/timeline', icon: '📅' },
  { name: 'Songs', href: '/songs', icon: '🎵' },
  { name: 'Gallery', href: '/gallery', icon: '📸' },
] as const;

// Color palette
export const COLORS = {
  primary: {
    bg: '#FFF6FA',
    secondary: '#FFE9F3',
  },
  accent: {
    pink: '#FF9ECF',
    rose: '#FFC1DA',
    blush: '#FADADD',
    lavender: '#E8C3FF',
  },
  text: {
    primary: '#5C4A57',
    secondary: '#8A6F7C',
  },
} as const;

// Animation durations
export const ANIMATION = {
  fast: 200,
  normal: 300,
  slow: 500,
  verySlow: 1000,
} as const;

// Breakpoints
export const BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
} as const;
