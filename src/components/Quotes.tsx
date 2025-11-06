import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QuotesProps {
  onClose: () => void;
  embedded?: boolean;
}

const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "It's not about having time. It's about making time.", author: "Unknown" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "Productivity is never an accident. It is always the result of a commitment to excellence.", author: "Paul J. Meyer" },
  { text: "Amateurs sit and wait for inspiration, the rest of us just get up and go to work.", author: "Stephen King" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Your limitation—it's only your imagination.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Dream it. Wish it. Do it.", author: "Unknown" },
  { text: "Success doesn't just find you. You have to go out and get it.", author: "Unknown" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
  { text: "Dream bigger. Do bigger.", author: "Unknown" },
  { text: "Don't stop when you're tired. Stop when you're done.", author: "Unknown" },
  { text: "Wake up with determination. Go to bed with satisfaction.", author: "Unknown" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "Happiness can be found even in the darkest of times, if one only remembers to turn on the light.", author: "J.K. Rowling" },
  { text: "Not all those who wander are lost.", author: "J.R.R. Tolkien" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "What you think, you become. What you feel, you attract. What you imagine, you create.", author: "Buddha" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
];

export function Quotes({ onClose, embedded = false }: QuotesProps) {
  const [currentQuote, setCurrentQuote] = useState(QUOTES[0]);
  const [key, setKey] = useState(0);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setCurrentQuote(QUOTES[randomIndex]);
    setKey(prev => prev + 1);
  };

  useEffect(() => {
    getRandomQuote();
  }, []);

  const content = (
    <>
      {!embedded && (
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <h2 className="text-[32px] font-bold text-white">Inspirational Quotes</h2>
          <div className="flex items-center gap-3">
            <Button
              onClick={getRandomQuote}
              className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              New Quote
            </Button>
            <Button
              size="icon"
              onClick={onClose}
              className="h-8 w-8 rounded-full bg-transparent hover:bg-white/10 text-white"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
      )}

      {/* Quote Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-6 py-8"
        >
          <div className="relative">
            <div className="absolute -top-4 -left-2 text-[#8b5cf6] text-6xl font-serif opacity-30">"</div>
            <p className="text-white text-2xl md:text-3xl font-light leading-relaxed px-6 text-center">
              {currentQuote.text}
            </p>
            <div className="absolute -bottom-4 -right-2 text-[#8b5cf6] text-6xl font-serif opacity-30">"</div>
          </div>
          <p className="text-[#b0b0b0] text-xl text-center mt-8">
            — {currentQuote.author}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* New Quote Button (for embedded mode) */}
      {embedded && (
        <div className="flex justify-center mt-8">
          <Button
            onClick={getRandomQuote}
            className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            New Quote
          </Button>
        </div>
      )}

      {/* Instruction */}
      {!embedded && (
        <p className="text-[#666666] text-sm text-center mt-8">
          Click "New Quote" for more inspiration
        </p>
      )}
    </>
  );

  if (embedded) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0a0a0a] rounded-[20px] p-8 w-full max-w-[700px]"
      >
        {content}
      </motion.div>
    </motion.div>
  );
}
