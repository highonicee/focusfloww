import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SoundMixer } from '@/components/SoundMixer';
import { TimerState, SessionType } from '@/types';

interface AmbientModeProps {
  timeLeft: number;
  timerState: TimerState;
  currentSession: SessionType;
  onStart: () => void;
  onPause: () => void;
}

export function AmbientMode({ timeLeft, timerState, currentSession, onStart, onPause }: AmbientModeProps) {
  const [showSoundSettings, setShowSoundSettings] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSessionEmoji = (session: string) => {
    switch (session) {
      case 'work': return '🎯';
      case 'short-break': return '☕';
      case 'long-break': return '🌿';
      default: return '⏱️';
    }
  };

  const getSessionTitle = (session: string) => {
    switch (session) {
      case 'work': return 'Focus Time';
      case 'short-break': return 'Short Break';
      case 'long-break': return 'Long Break';
      default: return 'Timer';
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Glassmorphism Timer - Top Right */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-6 right-6 z-20"
      >
        <div className="glass-card p-6 text-center min-w-[200px] backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl">
          <div className="text-sm text-white/80 mb-2">
            {getSessionTitle(currentSession)}
          </div>
          <div className="text-4xl font-light text-white mb-4">
            {formatTime(timeLeft)}
          </div>
          
          {/* Start/Pause Button */}
          <Button
            onClick={timerState === 'running' ? onPause : onStart}
            className="w-full glass bg-white/20 hover:bg-white/30 text-white border-white/30"
          >
            {timerState === 'running' ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start
              </>
            )}
          </Button>
        </div>
      </motion.div>

      {/* Sound Controls - Bottom Left */}
      <div className="fixed bottom-6 left-6 z-20">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setShowSoundSettings(!showSoundSettings)}
          className="h-12 w-12 glass rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20"
          title="Sounds"
        >
          <Volume2 className="h-5 w-5" />
        </Button>
      </div>

      {/* Sound Settings Panel */}
      {showSoundSettings && (
        <SoundMixer onClose={() => setShowSoundSettings(false)} />
      )}
    </div>
  );
}