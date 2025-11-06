import { Theme, SoundOption, Preset } from '@/types';

export const DEFAULT_POMODORO_SETTINGS = {
  workDuration: 25 * 60, // 25 minutes in seconds
  shortBreak: 5 * 60,    // 5 minutes
  longBreak: 10 * 60,    // 10 minutes
  longBreakInterval: 4,  // Long break after 4 work sessions
};

export const THEMES: Theme[] = [
  // Nature & Scenic Themes
  {
    id: 'forest-sunrise',
    name: 'Forest Sunrise',
    locked: false,
    unlockCost: 0,
    className: 'theme-forest-sunrise',
    preview: { primary: '#f59e0b', background: 'linear-gradient(135deg, #15803d, #f59e0b)' }
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    locked: false,
    unlockCost: 0,
    className: 'theme-ocean-breeze',
    preview: { primary: '#06b6d4', background: 'linear-gradient(135deg, #0c4a6e, #06b6d4)' }
  },
  {
    id: 'mountain-aurora',
    name: 'Mountain Aurora',
    locked: false,
    unlockCost: 0,
    className: 'theme-mountain-aurora',
    preview: { primary: '#a855f7', background: 'linear-gradient(135deg, #1e293b, #a855f7)' }
  },
  {
    id: 'lavender-fields',
    name: 'Lavender Fields',
    locked: false,
    unlockCost: 0,
    className: 'theme-lavender-fields',
    preview: { primary: '#c084fc', background: 'linear-gradient(135deg, #fef3ff, #c084fc)' }
  },
  {
    id: 'desert-bloom',
    name: 'Desert Bloom',
    locked: false,
    unlockCost: 0,
    className: 'theme-desert-bloom',
    preview: { primary: '#f97316', background: 'linear-gradient(135deg, #fb923c, #fef3c7)' }
  },
  {
    id: 'cherry-blossom',
    name: 'Cherry Blossom',
    locked: false,
    unlockCost: 0,
    className: 'theme-cherry-blossom',
    preview: { primary: '#f472b6', background: 'linear-gradient(135deg, #fdf2f8, #f472b6)' }
  },
  // Beautiful Gradient Themes
  {
    id: 'cosmic-nebula',
    name: 'Cosmic Nebula',
    locked: false,
    unlockCost: 0,
    className: 'theme-cosmic-nebula',
    preview: { primary: '#8b5cf6', background: 'linear-gradient(135deg, #1e1b4b, #8b5cf6, #ec4899)' }
  },
  {
    id: 'sunset-dreams',
    name: 'Sunset Dreams',
    locked: false,
    unlockCost: 0,
    className: 'theme-sunset-dreams',
    preview: { primary: '#f97316', background: 'linear-gradient(135deg, #fed7aa, #f97316, #dc2626)' }
  },
  {
    id: 'emerald-mist',
    name: 'Emerald Mist',
    locked: false,
    unlockCost: 0,
    className: 'theme-emerald-mist',
    preview: { primary: '#10b981', background: 'linear-gradient(135deg, #ecfdf5, #10b981, #059669)' }
  },
  {
    id: 'midnight-glow',
    name: 'Midnight Glow',
    locked: false,
    unlockCost: 0,
    className: 'theme-midnight-glow',
    preview: { primary: '#06b6d4', background: 'linear-gradient(135deg, #0f172a, #1e293b, #06b6d4)' }
  },
  // Minimalist Options
  {
    id: 'soft-cream',
    name: 'Soft Cream',
    locked: false,
    unlockCost: 0,
    className: 'theme-soft-cream',
    preview: { primary: '#a3a3a3', background: 'linear-gradient(135deg, #fefefe, #f5f5f5)' }
  },
  {
    id: 'dark-elegance',
    name: 'Dark Elegance',
    locked: false,
    unlockCost: 0,
    className: 'theme-dark-elegance',
    preview: { primary: '#64748b', background: 'linear-gradient(135deg, #0f172a, #1e293b)' }
  },
];

export const SOUND_OPTIONS: SoundOption[] = [
  // Free sounds
  { id: 'rain', name: 'Rain', category: 'Nature', url: '/sounds/rain.mp3', locked: false, unlockCost: 0 },
  { id: 'thunder', name: 'Thunder', category: 'Nature', url: '/sounds/thunder.mp3', locked: false, unlockCost: 0 },
  { id: 'cafe', name: 'Café Chatter', category: 'Urban', url: '/sounds/cafe.mp3', locked: false, unlockCost: 0 },
  { id: 'lofi', name: 'Lo-fi Beats', category: 'Music', url: '/sounds/lofi.mp3', locked: false, unlockCost: 0 },
  { id: 'typing', name: 'Keyboard Typing', category: 'Work', url: '/sounds/typing.mp3', locked: false, unlockCost: 0 },
  { id: 'ocean', name: 'Ocean Waves', category: 'Nature', url: '/sounds/ocean.mp3', locked: false, unlockCost: 0 },
  
  // Locked sounds
  { id: 'wind-trees', name: 'Wind in Trees', category: 'Nature', url: '/sounds/wind-trees.mp3', locked: true, unlockCost: 50 },
  { id: 'crickets', name: 'Night Crickets', category: 'Nature', url: '/sounds/crickets.mp3', locked: true, unlockCost: 50 },
  { id: 'birds', name: 'Birds', category: 'Nature', url: '/sounds/birds.mp3', locked: true, unlockCost: 50 },
  { id: 'fireplace', name: 'Fireplace', category: 'Cozy', url: '/sounds/fireplace.mp3', locked: true, unlockCost: 75 },
  { id: 'train', name: 'Train/Metro', category: 'Urban', url: '/sounds/train.mp3', locked: true, unlockCost: 75 },
  { id: 'fan', name: 'Fan/AC', category: 'White Noise', url: '/sounds/fan.mp3', locked: true, unlockCost: 50 },
  { id: 'brook', name: 'Brook/Stream', category: 'Nature', url: '/sounds/brook.mp3', locked: true, unlockCost: 75 },
  { id: 'chimes', name: 'Wind Chimes', category: 'Peaceful', url: '/sounds/chimes.mp3', locked: true, unlockCost: 100 },
  { id: 'instrumental', name: 'Soft Instrumental', category: 'Music', url: '/sounds/instrumental.mp3', locked: true, unlockCost: 100 },
  { id: 'library', name: 'Library Ambience', category: 'Work', url: '/sounds/library.mp3', locked: true, unlockCost: 75 },
  { id: 'vinyl', name: 'Vinyl Crackle', category: 'Ambient', url: '/sounds/vinyl.mp3', locked: true, unlockCost: 50 },
  { id: 'city', name: 'City Hum', category: 'Urban', url: '/sounds/city.mp3', locked: true, unlockCost: 75 },
];

export const SOUND_PRESETS: Preset[] = [
  {
    id: 'forest-night',
    name: 'Forest Night',
    description: 'Peaceful night in the forest',
    mix: {
      'wind-trees': 0.6,
      'crickets': 0.8,
      'chimes': 0.3,
    }
  },
  {
    id: 'cozy-library',
    name: 'Cozy Library',
    description: 'Warm library with fireplace',
    mix: {
      'library': 0.7,
      'fireplace': 0.5,
      'rain': 0.4,
    }
  },
  {
    id: 'galaxy-dreams',
    name: 'Galaxy Dreams',
    description: 'Cosmic ambient soundscape',
    mix: {
      'chimes': 0.6,
      'instrumental': 0.5,
      'vinyl': 0.3,
    }
  },
  {
    id: 'rainy-cafe',
    name: 'Rainy Café',
    description: 'Coffee shop on a rainy day',
    mix: {
      'rain': 0.8,
      'cafe': 0.6,
      'lofi': 0.4,
    }
  },
];

export const LEVEL_TITLES = [
  { level: 1, title: 'Beginner' },
  { level: 5, title: 'Focused' },
  { level: 10, title: 'Dedicated' },
  { level: 20, title: 'Disciplined' },
  { level: 30, title: 'Master' },
  { level: 50, title: 'Zen Master' },
];

export const POINTS_PER_SESSION = 10;
export const POINTS_PER_MINUTE = 1;