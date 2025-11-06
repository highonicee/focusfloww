import { Music2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface FloatingSoundButtonProps {
  activeSoundsCount: number;
  onClick: () => void;
}

export function FloatingSoundButton({ activeSoundsCount, onClick }: FloatingSoundButtonProps) {
  if (activeSoundsCount === 0) return null;

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      onClick={onClick}
      className="fixed bottom-6 left-6 z-40 h-14 w-14 rounded-full bg-[#8b5cf6] hover:bg-[#7c3aed] text-white shadow-lg flex items-center justify-center transition-colors"
    >
      <Music2 className="h-6 w-6" />
      {activeSoundsCount > 0 && (
        <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
          {activeSoundsCount}
        </div>
      )}
    </motion.button>
  );
}
