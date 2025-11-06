import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useStopwatch } from '@/hooks/useStopwatch';

export function StopwatchMode() {
  const { time, isRunning, start, pause, reset, formatTime } = useStopwatch();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
      {/* Main Timer Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <Card className="glass-card p-12 text-center">
          <div className="text-8xl md:text-9xl font-bold text-black mb-8 font-mono tracking-wider">
            {formatTime()}
          </div>
          
          {/* Control Buttons */}
          <div className="flex items-center justify-center gap-6">
            {!isRunning ? (
              <Button
                onClick={start}
                size="lg"
                className="w-20 h-20 rounded-full glass-button hover:scale-105 transition-transform"
              >
                <Play className="h-8 w-8 text-black" />
              </Button>
            ) : (
              <Button
                onClick={pause}
                size="lg"
                className="w-20 h-20 rounded-full glass-button hover:scale-105 transition-transform"
              >
                <Pause className="h-8 w-8 text-black" />
              </Button>
            )}
            
            <Button
              onClick={reset}
              size="lg"
              variant="outline"
              className="w-20 h-20 rounded-full glass hover:scale-105 transition-transform"
            >
              <RotateCcw className="h-7 w-7 text-black" />
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center"
      >
        <p className="text-white/80 text-lg">
          {isRunning ? 'Running...' : time > 0 ? 'Paused' : 'Ready to start'}
        </p>
      </motion.div>
    </div>
  );
}