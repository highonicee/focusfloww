import { motion } from 'framer-motion';
import { Check, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { THEMES } from '@/lib/constants';
import { UserStats } from '@/types';

export function ThemeSelector() {
  const [currentTheme, setCurrentTheme] = useLocalStorage('current-theme', 'forest-sunrise');
  const [stats, setStats] = useLocalStorage<UserStats>('user-stats', {
    totalSessions: 0,
    totalFocusTime: 0,
    level: 1,
    points: 0,
    unlockedThemes: THEMES.map(theme => theme.id),
    unlockedSounds: [],
    currentStreak: 0,
    longestStreak: 0,
    lastSessionDate: '',
  });

  const unlockTheme = (themeId: string, cost: number) => {
    if (stats.points >= cost) {
      setStats(prev => ({
        ...prev,
        points: prev.points - cost,
        unlockedThemes: [...prev.unlockedThemes, themeId],
      }));
    }
  };

  const applyTheme = (themeClassName: string) => {
    // Remove all theme classes
    document.documentElement.className = document.documentElement.className
      .replace(/theme-[\w-]+/g, '')
      .replace(/dark/g, '');
    
    // Add new theme class
    if (themeClassName) {
      document.documentElement.classList.add(themeClassName);
    }
  };

  const handleThemeSelect = (theme: any) => {
    if (theme.locked && !stats.unlockedThemes.includes(theme.id)) {
      unlockTheme(theme.id, theme.unlockCost);
    } else {
      setCurrentTheme(theme.id);
      applyTheme(theme.className);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card"
    >
      <h3 className="text-xl font-semibold mb-6 text-gradient">Choose Your Vibe</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {THEMES.map((theme, index) => {
          const isUnlocked = !theme.locked || stats.unlockedThemes.includes(theme.id);
          const isActive = currentTheme === theme.id;
          const canUnlock = theme.locked && stats.points >= theme.unlockCost;

          return (
            <motion.div
              key={theme.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                onClick={() => handleThemeSelect(theme)}
                disabled={theme.locked && !canUnlock && !isUnlocked}
                className={`
                  relative w-full h-24 p-3 glass transition-spring flex flex-col items-center justify-center
                  ${isActive ? 'ring-2 ring-primary glow' : ''}
                  ${!isUnlocked && !canUnlock ? 'opacity-50' : ''}
                `}
              >
                {/* Theme preview */}
                <div 
                  className="w-8 h-8 rounded-full mb-2 border-2 border-white/20"
                  style={{ background: theme.preview.primary }}
                />
                
                <span className="text-xs font-medium">{theme.name}</span>
                
                {/* Status indicators */}
                {isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2"
                  >
                    <Check className="h-4 w-4 text-primary" />
                  </motion.div>
                )}
                
                {theme.locked && !isUnlocked && (
                  <div className="absolute top-2 left-2">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  </div>
                )}
                
                {theme.locked && !isUnlocked && (
                  <Badge variant="secondary" className="absolute -bottom-2 text-xs">
                    {theme.unlockCost} pts
                  </Badge>
                )}
              </Button>
            </motion.div>
          );
        })}
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-sm text-muted-foreground">
          💎 Points: <span className="font-semibold text-primary">{stats.points}</span>
        </p>
      </div>
    </motion.div>
  );
}