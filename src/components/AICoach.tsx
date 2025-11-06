import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Lightbulb, Target, Zap, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Session, UserStats } from '@/types';

export function AICoach() {
  const [sessions] = useLocalStorage<Session[]>('pomodoro-sessions', []);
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

  const motivationalQuotes = [
    "The expert in anything was once a beginner. Keep going! 🌟",
    "Progress, not perfection. Every session counts. 💪",
    "Your only limit is your mind. Focus and achieve! 🧠",
    "Success is the sum of small efforts, repeated day in and day out. ✨",
    "The way to get started is to quit talking and begin doing. 🚀",
    "Don't watch the clock; do what it does. Keep going. ⏰",
  ];

  const [currentQuote] = useState(() => 
    motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
  );

  const getPersonalizedInsights = () => {
    const insights = [];
    
    // Analyze session patterns
    const recentSessions = sessions.slice(-10);
    const avgSessionLength = recentSessions.length > 0 
      ? recentSessions.reduce((sum, s) => sum + s.duration, 0) / recentSessions.length / 60
      : 25;

    if (avgSessionLength < 20) {
      insights.push({
        type: 'suggestion',
        title: 'Try Longer Sessions',
        description: 'Your recent sessions are shorter than optimal. Consider 25-minute work blocks for better flow state.',
        icon: Target,
      });
    }

    if (stats.totalSessions > 5 && stats.totalSessions % 10 === 0) {
      insights.push({
        type: 'celebration',
        title: 'Milestone Reached!',
        description: `Congratulations! You've completed ${stats.totalSessions} sessions. Your dedication is paying off!`,
        icon: Zap,
      });
    }

    if (stats.level >= 5) {
      insights.push({
        type: 'tip',
        title: 'Advanced Technique',
        description: 'Try the 52-17 method: 52 minutes focused work, 17-minute break. Great for deep work sessions.',
        icon: Lightbulb,
      });
    }

    return insights;
  };

  const insights = getPersonalizedInsights();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* AI Coach Header */}
      <Card className="glass border-glass-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            <span className="text-gradient">AI Productivity Coach</span>
            <Badge variant="secondary" className="text-xs">Beta</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Get personalized insights and recommendations based on your focus patterns.
          </p>
        </CardContent>
      </Card>

      {/* Motivational Quote */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="glass border-glass-border bg-gradient-to-br from-primary/5 to-primary-glow/5">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2 text-gradient">
                Daily Motivation
              </h3>
              <p className="text-muted-foreground italic">
                "{currentQuote}"
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Personalized Insights */}
      {insights.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Personalized Insights</h3>
          
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="glass border-glass-border hover:bg-primary/5 transition-spring">
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      <div className={`
                        p-2 rounded-lg
                        ${insight.type === 'celebration' ? 'bg-green-500/20 text-green-400' : ''}
                        ${insight.type === 'suggestion' ? 'bg-blue-500/20 text-blue-400' : ''}
                        ${insight.type === 'tip' ? 'bg-purple-500/20 text-purple-400' : ''}
                      `}>
                        <Icon className="h-4 w-4" />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-medium mb-1">{insight.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {insight.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* AI Features Placeholder */}
      <Card className="glass border-glass-border">
        <CardHeader>
          <CardTitle className="text-lg">Enhanced AI Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground text-sm">
            Connect to Supabase to unlock advanced AI features powered by OpenAI:
          </p>
          
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              Smart session recommendations based on your productivity patterns
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              Personalized break suggestions and timing optimization
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              AI-powered focus music and ambient sound recommendations
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              Weekly productivity reports with actionable insights
            </li>
          </ul>

          <Button variant="outline" className="glass w-full mt-4">
            <ExternalLink className="h-4 w-4 mr-2" />
            Connect Supabase for AI Features
          </Button>
        </CardContent>
      </Card>

      {/* Current Stats Summary */}
      <Card className="glass border-glass-border">
        <CardHeader>
          <CardTitle className="text-lg">Your Progress Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gradient">{stats.totalSessions}</div>
              <p className="text-xs text-muted-foreground">Total Sessions</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-gradient">
                {Math.round(stats.totalFocusTime / 3600)}h
              </div>
              <p className="text-xs text-muted-foreground">Focus Time</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}