import { motion } from 'framer-motion';
import { Home, Target, Waves, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { UserStats } from '@/types';

interface ModeNavigationProps {
  activeMode: string;
  onModeChange: (mode: string) => void;
}

export function ModeNavigation({ activeMode, onModeChange }: ModeNavigationProps) {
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

  const modes = [
    { id: 'home', label: 'Home', icon: Home, description: 'Welcome & Overview' },
    { id: 'focus', label: 'Focus', icon: Target, description: 'Work & Concentrate' },
    { id: 'ambient', label: 'Ambient', icon: Waves, description: 'Relax & Unwind' },
  ];

  return (
    <nav className="glass-card p-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <motion.h1 
            className="text-3xl font-bold text-gradient"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            FocusFlow
          </motion.h1>
          <Badge variant="secondary" className="text-sm">
            Level {stats.level}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Star className="h-5 w-5 text-primary" />
          <span className="font-bold text-primary text-lg">{stats.points}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {modes.map((mode) => {
          const isActive = activeMode === mode.id;
          const Icon = mode.icon;

          return (
            <motion.div
              key={mode.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant={isActive ? "default" : "outline"}
                onClick={() => onModeChange(mode.id)}
                className={`
                  w-full h-auto p-4 flex flex-col items-center gap-2 relative
                  transition-spring
                  ${isActive 
                    ? 'gradient-primary glow' 
                    : 'glass hover:bg-primary/10'
                  }
                `}
              >
                <Icon className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-semibold">{mode.label}</div>
                  <div className="text-xs opacity-70">{mode.description}</div>
                </div>
                
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeMode"
                    className="absolute inset-0 rounded-lg ring-2 ring-primary/50"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
              </Button>
            </motion.div>
          );
        })}
      </div>
    </nav>
  );
}