import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Tooltip } from 'recharts';
import { Calendar, Clock, Target, TrendingUp, Flame, Award, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Session, UserStats } from '@/types';
import { LEVEL_TITLES } from '@/lib/constants';

export function Analytics() {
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

  const analytics = useMemo(() => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()));
    const weekStartStr = weekStart.toISOString().split('T')[0];

    // Today's sessions
    const todaySessions = sessions.filter(s => s.date === today);
    const todayFocusTime = todaySessions
      .filter(s => s.type === 'work')
      .reduce((sum, s) => sum + s.duration, 0);

    // Weekly data
    const weeklyData = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      const daySessions = sessions.filter(s => s.date === dateStr);
      const focusMinutes = daySessions
        .filter(s => s.type === 'work')
        .reduce((sum, s) => sum + s.duration, 0) / 60;

      weeklyData.push({
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i],
        sessions: daySessions.length,
        focusTime: Math.round(focusMinutes),
      });
    }

    // Session type distribution
    const sessionTypes = sessions.reduce((acc, session) => {
      acc[session.type] = (acc[session.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const pieData = [
      { name: 'Work', value: sessionTypes.work || 0, color: 'hsl(var(--primary))' },
      { name: 'Short Break', value: sessionTypes['short-break'] || 0, color: 'hsl(var(--secondary))' },
      { name: 'Long Break', value: sessionTypes['long-break'] || 0, color: 'hsl(var(--accent))' },
    ].filter(item => item.value > 0);

    // Calculate average session time
    const workSessions = sessions.filter(s => s.type === 'work');
    const avgSessionTime = workSessions.length > 0
      ? Math.round(workSessions.reduce((sum, s) => sum + s.duration, 0) / workSessions.length / 60)
      : 0;

    return {
      todayFocusTime: Math.round(todayFocusTime / 60), // in minutes
      todaySessions: todaySessions.length,
      totalFocusHours: Math.round(stats.totalFocusTime / 3600),
      weeklyData,
      pieData,
      avgSessionTime,
    };
  }, [sessions, stats]);

  const currentLevelTitle = LEVEL_TITLES
    .filter(lt => lt.level <= stats.level)
    .pop()?.title || 'Beginner';

  const nextLevel = Math.ceil(stats.level / 5) * 5;
  const progressToNextLevel = ((stats.totalSessions % 5) / 5) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Streak & Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Card className="glass border-glass-border relative overflow-hidden">
            {stats.currentStreak >= 3 && (
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 animate-pulse" />
            )}
            <CardHeader className="pb-2 relative z-10">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Flame className={`h-5 w-5 ${stats.currentStreak >= 3 ? 'text-orange-500 animate-pulse' : 'text-primary'}`} />
                Current Streak
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-3xl font-bold text-gradient flex items-center gap-2">
                {stats.currentStreak}
                {stats.currentStreak >= 7 && <span className="text-2xl">🔥</span>}
                {stats.currentStreak >= 14 && <span className="text-2xl">💪</span>}
                {stats.currentStreak >= 30 && <span className="text-2xl">🏆</span>}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.currentStreak === 0 ? 'Start your journey!' : 
                 stats.currentStreak === 1 ? 'Keep going!' :
                 stats.currentStreak < 7 ? 'Amazing progress!' :
                 stats.currentStreak < 14 ? 'You\'re on fire!' :
                 stats.currentStreak < 30 ? 'Legendary streak!' : 'Unstoppable!'}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Card className="glass border-glass-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Longest Streak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gradient">
                {stats.longestStreak}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.longestStreak === 0 ? 'No record yet' : 'days in a row'}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Card className="glass border-glass-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Avg Session
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gradient">
                {analytics.avgSessionTime}
              </div>
              <p className="text-xs text-muted-foreground">minutes</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div whileHover={{ scale: 1.05 }}>
          <Card className="glass border-glass-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient">
                {analytics.todaySessions}
              </div>
              <p className="text-xs text-muted-foreground">sessions</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }}>
          <Card className="glass border-glass-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Focus Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient">
                {analytics.todayFocusTime}
              </div>
              <p className="text-xs text-muted-foreground">minutes today</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }}>
          <Card className="glass border-glass-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Level
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient">
                {stats.level}
              </div>
              <p className="text-xs text-muted-foreground">{currentLevelTitle}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }}>
          <Card className="glass border-glass-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Total Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient">
                {analytics.totalFocusHours}
              </div>
              <p className="text-xs text-muted-foreground">focus time</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Progress to Next Level */}
      <Card className="glass border-glass-border">
        <CardHeader>
          <CardTitle className="text-lg">Progress to Level {nextLevel}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Sessions completed</span>
              <span>{stats.totalSessions}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-primary to-primary-glow h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressToNextLevel}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {5 - (stats.totalSessions % 5)} more sessions to next level
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <Card className="glass border-glass-border">
          <CardHeader>
            <CardTitle className="text-lg">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={analytics.weeklyData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="day" />
                <YAxis />
                <Bar dataKey="focusTime" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Session Distribution */}
        {analytics.pieData.length > 0 && (
          <Card className="glass border-glass-border">
            <CardHeader>
              <CardTitle className="text-lg">Session Types</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={analytics.pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                  >
                    {analytics.pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-4">
                {analytics.pieData.map((entry, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: entry.color }}
                    />
                    <span className="text-xs">{entry.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </motion.div>
  );
}