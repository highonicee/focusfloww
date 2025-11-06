import { motion } from 'framer-motion';
import { Timer, BarChart3, Volume2, Palette, Brain, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { UserStats } from '@/types';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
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

  const tabs = [
    { id: 'timer', label: 'Focus', icon: Timer },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'sounds', label: 'Sounds', icon: Volume2 },
    { id: 'themes', label: 'Themes', icon: Palette },
    { id: 'ai', label: 'AI Coach', icon: Brain },
  ];

  return (
    <nav className="glass-card p-2">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <motion.h1 
            className="text-2xl font-bold text-gradient"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            FocusFlow
          </motion.h1>
          <Badge variant="secondary" className="text-xs">
            Level {stats.level}
          </Badge>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Star className="h-4 w-4 text-primary" />
          <span className="font-semibold text-primary">{stats.points}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <motion.div
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => onTabChange(tab.id)}
                className={`
                  transition-spring relative
                  ${isActive 
                    ? 'gradient-primary glow' 
                    : 'glass hover:bg-primary/10'
                  }
                `}
              >
                <Icon className="h-4 w-4 mr-2" />
                {tab.label}
                
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-md ring-2 ring-primary/50"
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