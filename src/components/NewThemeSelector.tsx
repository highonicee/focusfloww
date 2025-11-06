import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from './ThemeProvider';
import themes from '../../public/themes.json';

interface NewThemeSelectorProps {
  onClose: () => void;
  embedded?: boolean;
}

export function NewThemeSelector({ onClose, embedded = false }: NewThemeSelectorProps) {
  const { themeId, setThemeId } = useTheme();
  const modalRef = useRef<HTMLDivElement>(null);

  // Close modal when clicking outside (only if not embedded)
  useEffect(() => {
    if (embedded) return;
    
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose, embedded]);

  const handleThemeSelect = (themeId: string) => {
    setThemeId(themeId);
    if (!embedded) {
      onClose();
    }
  };

  const content = (
    <>
      {!embedded && (
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold text-white">Choose Your Aesthetic</h3>
          <Button
            onClick={onClose}
            variant="ghost"
            size="sm"
            className="text-white/70 hover:text-white"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      )}
        
      {/* Theme Categories */}
      <div className="space-y-6">
          {/* Background Pictures Section */}
          <div>
            <h4 className="text-sm font-medium text-white/70 mb-3">Background Pictures</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {themes.filter(theme => theme.type === 'background-image').map((theme, index) => {
                const isActive = themeId === theme.id;

                return (
                  <motion.div
                    key={theme.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.02 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      onClick={() => handleThemeSelect(theme.id)}
                      className={`
                        relative w-full h-24 p-1 glass transition-spring overflow-hidden border-2
                        ${isActive ? 'border-primary ring-2 ring-primary/50 glow' : 'border-white/20'}
                      `}
                    >
                      {/* Theme preview background */}
                      <div 
                        className="absolute inset-1 rounded bg-cover bg-center"
                        style={{ backgroundImage: `url(${theme.preview})` }}
                      />
                      
                      {/* Gradient overlay */}
                      <div className="absolute inset-1 rounded bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      
                      {/* Theme name */}
                      <div className="absolute bottom-2 left-2 right-2 z-10">
                        <span className="text-xs font-medium text-white text-shadow block truncate">
                          {theme.name}
                        </span>
                      </div>
                      
                      {/* Active indicator */}
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-2 right-2 z-10"
                        >
                          <div className="bg-primary rounded-full p-1">
                            <Check className="h-3 w-3 text-primary-foreground" />
                          </div>
                        </motion.div>
                      )}
                      
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Beautiful Gradients & Colors Section */}
          <div>
            <h4 className="text-sm font-medium text-white/70 mb-3">Beautiful Gradients & Colors</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {themes.filter(theme => 
                theme.type === 'gradient' || theme.type === 'animated-gradient'
              ).map((theme, index) => {
                const isActive = themeId === theme.id;
                return (
                  <motion.div
                    key={theme.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.02 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      onClick={() => handleThemeSelect(theme.id)}
                      className={`
                        relative w-full h-20 p-1 glass transition-spring overflow-hidden border-2
                        ${isActive ? 'border-primary ring-2 ring-primary/50 glow' : 'border-white/20'}
                      `}
                    >
                      {/* Show actual gradient instead of preview image */}
                      <div 
                        className="absolute inset-1 rounded"
                        style={{ 
                          background: (theme as any).gradient_preview || 'linear-gradient(135deg, hsl(200, 60%, 50%), hsl(280, 60%, 60%))'
                        }}
                      />
                      <div className="absolute inset-1 rounded bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-1 left-1 right-1 z-10">
                        <span className="text-xs font-medium text-white text-shadow block truncate">
                          {theme.name}
                        </span>
                      </div>
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-1 right-1 z-10"
                        >
                          <div className="bg-primary rounded-full p-1">
                            <Check className="h-2 w-2 text-primary-foreground" />
                          </div>
                        </motion.div>
                      )}
                    </Button>
                  </motion.div>
                );
              })}
            </div>
        </div>
      </div>
    </>
  );

  if (embedded) {
    return content;
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-glass rounded-2xl p-6 max-w-4xl w-full max-h-[80vh] overflow-y-auto"
      >
        {content}
      </motion.div>
    </div>
  );
}
