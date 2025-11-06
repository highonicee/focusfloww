import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Coffee, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TimerState, SessionType } from '@/types';
import { useCelebration } from '@/hooks/useCelebration';

interface FocusModeProps {
  timeLeft: number;
  progress: number;
  timerState: TimerState;
  currentSession: SessionType;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
  onSwitchSession: (session: 'work' | 'short-break' | 'long-break') => void;
  onSetCustomTimer: (minutes: number) => void;
}

export function FocusMode({
  timeLeft,
  progress,
  timerState,
  currentSession,
  onStart,
  onPause,
  onReset,
  onSkip,
  onSwitchSession,
  onSetCustomTimer,
}: FocusModeProps) {
  // Trigger celebration when a session completes (timeLeft reaches 0 from running state)
  useCelebration(timeLeft === 0 && timerState === 'completed');

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getSessionIcon = () => {
    switch (currentSession) {
      case 'work': return <Timer className="h-8 w-8 text-white" />;
      case 'short-break': return <Coffee className="h-6 w-6 text-white" />;
      case 'long-break': return <Coffee className="h-8 w-8 text-white" />;
      default: return <Timer className="h-8 w-8 text-white" />;
    }
  };

  const getSessionLabel = () => {
    switch (currentSession) {
      case 'work': return 'Focus Time';
      case 'short-break': return 'Short Break';
      case 'long-break': return 'Long Break';
      default: return 'Timer';
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg"
      >
          <Card className="glass-card p-8 w-full max-w-2xl">
            {/* Session Icon & Label */}
              <div className="text-center mb-6">
                <div className="flex justify-center items-center gap-3 mb-3">
                  {getSessionIcon()}
                </div>
                <h2 className="text-xl font-semibold text-black">{getSessionLabel()}</h2>
              </div>

            {/* Large Timer Display */}
            <div className="text-center mb-8">
              <div className="text-8xl font-bold text-black tracking-wider mb-4">
                {formatTime(timeLeft)}
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-white/20 rounded-full h-2 mb-6">
                <div 
                  className="bg-gradient-to-r from-primary to-primary-glow h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex justify-center gap-4 mb-6">
              <Button
                onClick={timerState === 'running' ? onPause : onStart}
                className="glass-button px-8 py-4 text-lg font-semibold text-black"
                size="lg"
              >
                {timerState === 'running' ? (
                  <>
                    <Pause className="h-6 w-6 mr-2 text-black" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-6 w-6 mr-2 text-black" />
                    Start
                  </>
                )}
              </Button>
              
              <Button
                onClick={onReset}
                variant="outline"
                className="glass px-6 py-4 text-black"
                size="lg"
              >
                <RotateCcw className="h-5 w-5 text-black" />
              </Button>
            </div>

            {/* Session Type Buttons - Always Visible */}
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                onClick={() => {
                  onSwitchSession('work');
                  setTimeout(onStart, 100);
                }}
                variant={currentSession === 'work' ? 'default' : 'outline'}
                className={currentSession === 'work' ? 'glass-button text-black' : 'glass text-black'}
                size="sm"
              >
                <Timer className="h-4 w-4 mr-2" />
                25 min
              </Button>
              
              <Button
                onClick={() => {
                  onSetCustomTimer(50);
                  setTimeout(onStart, 100);
                }}
                variant="outline"
                className="glass text-black"
                size="sm"
              >
                <Timer className="h-4 w-4 mr-2" />
                50 min
              </Button>
              
              <Button
                onClick={() => {
                  onSwitchSession('short-break');
                  setTimeout(onStart, 100);
                }}
                variant={currentSession === 'short-break' ? 'default' : 'outline'}
                className={currentSession === 'short-break' ? 'glass-button text-black' : 'glass text-black'}
                size="sm"
              >
                <Coffee className="h-4 w-4 mr-2" />
                5 min
              </Button>
              
              <Button
                onClick={() => {
                  onSwitchSession('long-break');
                  setTimeout(onStart, 100);
                }}
                variant={currentSession === 'long-break' ? 'default' : 'outline'}
                className={currentSession === 'long-break' ? 'glass-button text-black' : 'glass text-black'}
                size="sm"
              >
                <Coffee className="h-4 w-4 mr-2" />
                10 min
              </Button>
            </div>
        </Card>
      </motion.div>
    </div>
  );
}