import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, Focus, Waves, Settings, Maximize, Minimize, Volume2, Timer, BarChart3 } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface FloatingNavigationProps {
  currentMode: 'home' | 'focus' | 'ambient' | 'stopwatch' | 'analytics';
  onModeChange: (mode: 'home' | 'focus' | 'ambient' | 'stopwatch' | 'analytics') => void;
  onSettingsClick: () => void;
  onSoundClick: () => void;
}

export function FloatingNavigation({ currentMode, onModeChange, onSettingsClick, onSoundClick }: FloatingNavigationProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <TooltipProvider>
      {/* Sound Icon - Bottom Left */}
      <div className="fixed bottom-6 left-6 z-50">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={onSoundClick}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 bg-white/10 backdrop-blur-md border border-white/20 text-white/70 hover:bg-white/15 hover:text-white"
            >
              <Volume2 className="h-5 w-5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>Sounds</p>
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Navigation Icons - Bottom Right */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="flex flex-col gap-3 mb-4">
          {/* Home Mode */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => onModeChange('home')}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                  currentMode === 'home'
                    ? 'bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-lg'
                    : 'bg-white/10 backdrop-blur-md border border-white/20 text-white/70 hover:bg-white/15 hover:text-white'
                }`}
              >
                <Home className="h-5 w-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Home</p>
            </TooltipContent>
          </Tooltip>

          {/* Focus Mode */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => onModeChange('focus')}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                  currentMode === 'focus'
                    ? 'bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-lg'
                    : 'bg-white/10 backdrop-blur-md border border-white/20 text-white/70 hover:bg-white/15 hover:text-white'
                }`}
              >
                <Focus className="h-5 w-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Focus Mode</p>
            </TooltipContent>
          </Tooltip>

          {/* Ambient Mode */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => onModeChange('ambient')}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                  currentMode === 'ambient'
                    ? 'bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-lg'
                    : 'bg-white/10 backdrop-blur-md border border-white/20 text-white/70 hover:bg-white/15 hover:text-white'
                }`}
              >
                <Waves className="h-5 w-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Ambient Mode</p>
            </TooltipContent>
          </Tooltip>

          {/* Stopwatch Mode */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => onModeChange('stopwatch')}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                  currentMode === 'stopwatch'
                    ? 'bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-lg'
                    : 'bg-white/10 backdrop-blur-md border border-white/20 text-white/70 hover:bg-white/15 hover:text-white'
                }`}
              >
                <Timer className="h-5 w-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Stopwatch</p>
            </TooltipContent>
          </Tooltip>

          {/* Analytics Mode */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => onModeChange('analytics')}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                  currentMode === 'analytics'
                    ? 'bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-lg'
                    : 'bg-white/10 backdrop-blur-md border border-white/20 text-white/70 hover:bg-white/15 hover:text-white'
                }`}
              >
                <BarChart3 className="h-5 w-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Analytics</p>
            </TooltipContent>
          </Tooltip>

          {/* Settings */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={onSettingsClick}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 bg-white/10 backdrop-blur-md border border-white/20 text-white/70 hover:bg-white/15 hover:text-white"
              >
                <Settings className="h-5 w-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Settings</p>
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Fullscreen Toggle */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={toggleFullscreen}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 bg-white/10 backdrop-blur-md border border-white/20 text-white/70 hover:bg-white/15 hover:text-white"
            >
              {isFullscreen ? (
                <Minimize className="h-5 w-5" />
              ) : (
                <Maximize className="h-5 w-5" />
              )}
            </button>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}