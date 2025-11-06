import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from '@/components/ThemeProvider';
import { FloatingNavigation } from '@/components/FloatingNavigation';
import { FloatingSoundButton } from '@/components/FloatingSoundButton';
import { HomeMode } from '@/components/modes/HomeMode';
import { FocusMode } from '@/components/modes/FocusMode';
import { AmbientMode } from '@/components/modes/AmbientMode';
import { StopwatchMode } from '@/components/modes/StopwatchMode';
import { Analytics } from '@/components/Analytics';
import { usePomodoro } from '@/hooks/usePomodoro';
import { Settings } from '@/components/Settings';
import { SoundMixer } from '@/components/SoundMixer';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const Index = () => {
  const [activeMode, setActiveMode] = useState<'home' | 'focus' | 'ambient' | 'stopwatch' | 'analytics'>('home');
  const [showSettings, setShowSettings] = useState(false);
  const [showSoundMixer, setShowSoundMixer] = useState(false);
  const [activeSound] = useLocalStorage<string | null>('active-sound', null);
  const [loadedPlaylist] = useLocalStorage<string | null>('loaded-playlist', null);
  
  const activeSoundsCount = activeSound ? 1 : 0;
  const isMusicPlaying = loadedPlaylist !== null;
  
  const {
    currentSession,
    timeLeft,
    timerState,
    progress,
    sessionCount,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    switchToSession,
    setCustomTimer,
  } = usePomodoro();

  const renderModeContent = () => {
    switch (activeMode) {
      case 'home':
        return <HomeMode />;
      case 'focus':
        return (
          <FocusMode
            timeLeft={timeLeft}
            progress={progress}
            timerState={timerState}
            currentSession={currentSession}
            onStart={startTimer}
            onPause={pauseTimer}
            onReset={resetTimer}
            onSkip={skipSession}
            onSwitchSession={switchToSession}
            onSetCustomTimer={setCustomTimer}
          />
        );
      case 'ambient':
        return (
          <AmbientMode
            timeLeft={timeLeft}
            timerState={timerState}
            currentSession={currentSession}
            onStart={startTimer}
            onPause={pauseTimer}
          />
        );
      case 'stopwatch':
        return <StopwatchMode />;
      case 'analytics':
        return <Analytics />;
      default:
        return <HomeMode />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen p-4 md:p-6 lg:p-8">
        {/* Settings Modal */}
        <AnimatePresence>
          {showSettings && (
            <Settings onClose={() => setShowSettings(false)} />
          )}
        </AnimatePresence>

        {/* Sound Mixer Modal */}
        <AnimatePresence>
          {showSoundMixer && (
            <SoundMixer onClose={() => setShowSoundMixer(false)} />
          )}
        </AnimatePresence>

        <div className="max-w-6xl mx-auto">
          {/* Floating Navigation */}
          <FloatingNavigation 
            currentMode={activeMode} 
            onModeChange={setActiveMode}
            onSettingsClick={() => setShowSettings(true)}
            onSoundClick={() => setShowSoundMixer(!showSoundMixer)}
          />

          <FloatingSoundButton 
            activeSoundsCount={activeSoundsCount}
            onClick={() => setShowSoundMixer(true)}
          />

          {/* Main Content Area */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="min-h-screen flex items-center justify-center"
            >
              {renderModeContent()}
            </motion.div>
          </AnimatePresence>

          {/* Ambient Floating Elements */}
          <motion.div
            className="fixed bottom-1/3 left-1/4 pointer-events-none hidden lg:block"
            animate={{ 
              y: [0, -15, 0],
              x: [0, 10, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-4 h-4 rounded-full bg-primary/20 backdrop-blur-sm" />
          </motion.div>

          <motion.div
            className="fixed top-1/3 right-1/4 pointer-events-none hidden lg:block"
            animate={{ 
              y: [0, 20, 0],
              x: [0, -15, 0],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          >
            <div className="w-6 h-6 rounded-full bg-primary-glow/25 backdrop-blur-sm" />
          </motion.div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Index;
