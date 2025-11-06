import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TimerState } from '@/types';

interface TimerDisplayProps {
  timeLeft: number;
  progress: number;
  timerState: TimerState;
  currentSession: 'work' | 'short-break' | 'long-break';
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export function TimerDisplay({
  timeLeft,
  progress,
  timerState,
  currentSession,
  onStart,
  onPause,
  onReset,
  onSkip,
}: TimerDisplayProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSessionTitle = () => {
    switch (currentSession) {
      case 'work':
        return 'Focus Time';
      case 'short-break':
        return 'Short Break';
      case 'long-break':
        return 'Long Break';
    }
  };

  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="glass-card text-center max-w-md mx-auto"
    >
      <motion.h2 
        className="text-2xl font-semibold mb-8 text-gradient"
        animate={{ scale: timerState === 'running' ? [1, 1.05, 1] : 1 }}
        transition={{ duration: 2, repeat: timerState === 'running' ? Infinity : 0 }}
      >
        {getSessionTitle()}
      </motion.h2>

      <div className="relative mb-8">
        <svg
          className="w-64 h-64 mx-auto transform -rotate-90"
          viewBox="0 0 240 240"
        >
          {/* Background circle */}
          <circle
            cx="120"
            cy="120"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-muted/20"
          />
          
          {/* Progress circle */}
          <motion.circle
            cx="120"
            cy="120"
            r="120"
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="drop-shadow-lg"
          />
          
          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
            </linearGradient>
          </defs>
        </svg>

        {/* Timer text overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className="text-6xl font-bold text-gradient"
            animate={{ 
              scale: timerState === 'running' ? [1, 1.02, 1] : 1,
            }}
            transition={{ 
              duration: 1, 
              repeat: timerState === 'running' ? Infinity : 0 
            }}
          >
            {formatTime(timeLeft)}
          </motion.span>
        </div>

        {/* Pulse effect when running */}
        {timerState === 'running' && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/30"
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.5, 0, 0.5]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
      </div>

      {/* Control buttons */}
      <div className="flex items-center justify-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          className="glass transition-spring hover:scale-110"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={timerState === 'running' ? onPause : onStart}
            size="lg"
            className="gradient-primary glow px-8 py-6 text-lg rounded-full transition-spring"
            disabled={timerState === 'completed'}
          >
            {timerState === 'running' ? (
              <Pause className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6" />
            )}
          </Button>
        </motion.div>

        <Button
          variant="outline"
          size="icon"
          onClick={onSkip}
          className="glass transition-spring hover:scale-110"
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>

      {timerState === 'completed' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 glass rounded-lg"
        >
          <p className="text-lg font-medium text-gradient">Session Complete! 🎉</p>
          <p className="text-sm text-muted-foreground mt-1">
            Great work! Take a moment to reflect on your progress.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}