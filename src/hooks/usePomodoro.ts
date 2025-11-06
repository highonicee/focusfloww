import { useState, useEffect, useCallback } from 'react';
import { TimerState, PomodoroSettings, Session, UserStats } from '@/types';
import { DEFAULT_POMODORO_SETTINGS, POINTS_PER_SESSION, POINTS_PER_MINUTE } from '@/lib/constants';
import { useLocalStorage } from './useLocalStorage';

export function usePomodoro() {
  const [settings] = useLocalStorage<PomodoroSettings>('pomodoro-settings', DEFAULT_POMODORO_SETTINGS);
  const [sessions, setSessions] = useLocalStorage<Session[]>('pomodoro-sessions', []);
  const [stats, setStats] = useLocalStorage<UserStats>('user-stats', {
    totalSessions: 0,
    totalFocusTime: 0,
    level: 1,
    points: 0,
    unlockedThemes: ['light', 'dark', 'nature', 'cyberpunk', 'anime', 'dark-academia', 'cottagecore', 'coastal', 'astral', 'vaporwave', 'whimsigoth', 'terracotta', 'sunset'],
    unlockedSounds: ['rain', 'thunder', 'cafe', 'lofi', 'typing', 'ocean'],
    currentStreak: 0,
    longestStreak: 0,
    lastSessionDate: '',
  });

  const [currentSession, setCurrentSession] = useState<'work' | 'short-break' | 'long-break'>('work');
  const [sessionCount, setSessionCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(settings.workDuration);
  const [timerState, setTimerState] = useState<TimerState>('idle');

  const getCurrentDuration = useCallback(() => {
    switch (currentSession) {
      case 'work':
        return settings.workDuration;
      case 'short-break':
        return settings.shortBreak;
      case 'long-break':
        return settings.longBreak;
      default:
        return settings.workDuration;
    }
  }, [currentSession, settings]);

  useEffect(() => {
    setTimeLeft(getCurrentDuration());
  }, [getCurrentDuration]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (timerState === 'running' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerState === 'running') {
      completeSession();
    }

    return () => clearInterval(interval);
  }, [timerState, timeLeft]);

  const completeSession = useCallback(() => {
    const now = new Date();
    const session: Session = {
      id: Date.now().toString(),
      type: currentSession,
      duration: getCurrentDuration(),
      completedAt: now,
      date: now.toISOString().split('T')[0],
    };

    setSessions(prev => [...prev, session]);

    // Update stats
    const points = currentSession === 'work' 
      ? POINTS_PER_SESSION + (getCurrentDuration() / 60) * POINTS_PER_MINUTE
      : POINTS_PER_SESSION / 2;

    setStats(prev => {
      const newTotalSessions = prev.totalSessions + 1;
      const newPoints = prev.points + points;
      const newLevel = Math.floor(newTotalSessions / 5) + 1;
      
      // Calculate streak
      const today = now.toISOString().split('T')[0];
      const yesterday = new Date(now.getTime() - 86400000).toISOString().split('T')[0];
      
      let newCurrentStreak = prev.currentStreak;
      let newLongestStreak = prev.longestStreak;
      
      if (currentSession === 'work') {
        if (!prev.lastSessionDate) {
          // First session ever
          newCurrentStreak = 1;
        } else if (prev.lastSessionDate === today) {
          // Same day, keep streak
          newCurrentStreak = prev.currentStreak;
        } else if (prev.lastSessionDate === yesterday) {
          // Consecutive day
          newCurrentStreak = prev.currentStreak + 1;
        } else {
          // Streak broken
          newCurrentStreak = 1;
        }
        
        newLongestStreak = Math.max(newLongestStreak, newCurrentStreak);
      }
      
      return {
        ...prev,
        totalSessions: newTotalSessions,
        totalFocusTime: currentSession === 'work' 
          ? prev.totalFocusTime + getCurrentDuration()
          : prev.totalFocusTime,
        level: newLevel,
        points: newPoints,
        currentStreak: newCurrentStreak,
        longestStreak: newLongestStreak,
        lastSessionDate: currentSession === 'work' ? today : prev.lastSessionDate,
      };
    });

    setTimerState('completed');

    // Auto-advance to next session
    if (currentSession === 'work') {
      const newSessionCount = sessionCount + 1;
      setSessionCount(newSessionCount);
      
      if (newSessionCount % settings.longBreakInterval === 0) {
        setCurrentSession('long-break');
      } else {
        setCurrentSession('short-break');
      }
    } else {
      setCurrentSession('work');
    }
    
    setTimeLeft(getCurrentDuration());
  }, [currentSession, sessionCount, getCurrentDuration, settings.longBreakInterval, setSessions, setStats]);

  const startTimer = () => {
    setTimerState('running');
  };

  const pauseTimer = () => {
    setTimerState('paused');
  };

  const resetTimer = () => {
    setTimerState('idle');
    setTimeLeft(getCurrentDuration());
  };

  const skipSession = () => {
    setTimerState('idle');
    if (currentSession === 'work') {
      const newSessionCount = sessionCount + 1;
      setSessionCount(newSessionCount);
      
      if (newSessionCount % settings.longBreakInterval === 0) {
        setCurrentSession('long-break');
      } else {
        setCurrentSession('short-break');
      }
    } else {
      setCurrentSession('work');
    }
    setTimeLeft(getCurrentDuration());
  };

  const switchToSession = (session: 'work' | 'short-break' | 'long-break') => {
    setCurrentSession(session);
    setTimerState('idle');
    // Will trigger useEffect to update timeLeft
  };

  const setCustomTimer = (minutes: number) => {
    setTimeLeft(minutes * 60);
    setTimerState('idle');
  };

  const progress = ((getCurrentDuration() - timeLeft) / getCurrentDuration()) * 100;

  return {
    currentSession,
    timeLeft,
    timerState,
    progress,
    sessionCount,
    sessions,
    stats,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    setCurrentSession,
    getCurrentDuration,
    switchToSession,
    setCustomTimer,
  };
}