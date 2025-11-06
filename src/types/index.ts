export interface PomodoroSettings {
  workDuration: number;
  shortBreak: number;
  longBreak: number;
  longBreakInterval: number;
}

export interface Session {
  id: string;
  type: 'work' | 'short-break' | 'long-break';
  duration: number;
  completedAt: Date;
  date: string;
}

export interface UserStats {
  totalSessions: number;
  totalFocusTime: number;
  level: number;
  points: number;
  unlockedThemes: string[];
  unlockedSounds: string[];
  currentStreak: number;
  longestStreak: number;
  lastSessionDate: string;
}

export interface Theme {
  id: string;
  name: string;
  locked: boolean;
  unlockCost: number;
  className: string;
  preview: {
    primary: string;
    background: string;
  };
}

export interface SoundOption {
  id: string;
  name: string;
  category: string;
  url: string;
  locked: boolean;
  unlockCost: number;
}

export interface SoundMix {
  [soundId: string]: number; // volume 0-1
}

export interface Preset {
  id: string;
  name: string;
  description: string;
  mix: SoundMix;
}

export type TimerState = 'idle' | 'running' | 'paused' | 'completed';
export type SessionType = 'work' | 'short-break' | 'long-break';