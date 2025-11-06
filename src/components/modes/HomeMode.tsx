import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Sunrise, Moon, Sun } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { UserStats } from '@/types';

export function HomeMode() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [stats] = useLocalStorage<UserStats>('user-stats', {
    totalSessions: 0,
    totalFocusTime: 0,
    level: 1,
    points: 0,
    unlockedThemes: [],
    unlockedSounds: [],
    currentStreak: 0,
    longestStreak: 0,
    lastSessionDate: '',
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit' 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatFocusTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div className="relative min-h-screen">
      {/* Extreme Top Right Quote */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-4 right-4 z-10"
      >
        <div className="glass-card p-3 text-right max-w-xs">
          <blockquote className="text-xs italic text-white/90">
            "The successful warrior is the average person with laser-like focus."
          </blockquote>
          <cite className="text-xs text-white/70 block mt-1">— Bruce Lee</cite>
        </div>
      </motion.div>

      {/* Branding - Top Left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-6 left-6 z-10"
      >
        <div className="text-white">
          <h1 className="text-2xl font-bold">FocusFlow</h1>
          <p className="text-sm text-white/80"><span className="text-pink-400">♥</span> by Ritika</p>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center min-h-screen space-y-8 pt-20">
        {/* Main Clock Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <div className="text-8xl md:text-9xl font-bold text-white tracking-wider mb-4">
            {formatTime(currentTime)}
          </div>
          <div className="text-xl text-white font-medium mb-8">
            FocusFlow • Level {stats.level}
          </div>
          <div className="flex items-center justify-center gap-2 text-white/80">
            <Calendar className="h-5 w-5" />
            <span className="text-lg">{formatDate(currentTime)}</span>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl w-full"
        >
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-white">{stats.totalSessions}</div>
            <div className="text-sm text-white/70">Sessions Completed</div>
          </div>
          
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-white">{formatFocusTime(stats.totalFocusTime)}</div>
            <div className="text-sm text-white/70">Total Focus Time</div>
          </div>
          
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-white">{stats.level}</div>
            <div className="text-sm text-white/70">Current Level</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}