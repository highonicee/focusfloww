import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Palette, FileText, Quote, Settings as SettingsIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { NewThemeSelector } from './NewThemeSelector';
import { Notepad } from './Notepad';
import { Quotes } from './Quotes';

interface SettingsProps {
  onClose: () => void;
}

export function Settings({ onClose }: SettingsProps) {
  const [activeTab, setActiveTab] = useState('themes');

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
        className="bg-[#0a0a0a] rounded-[20px] p-6 w-full max-w-[900px] max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <SettingsIcon className="h-7 w-7 text-[#8b5cf6]" />
            <h2 className="text-[32px] font-bold text-white">Settings</h2>
          </div>
          <Button
            size="icon"
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-transparent hover:bg-white/10 text-white"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="grid w-full grid-cols-3 bg-[#1a1a1a] p-1 rounded-lg mb-6">
            <TabsTrigger 
              value="themes" 
              className="data-[state=active]:bg-[#8b5cf6] data-[state=active]:text-white text-[#b0b0b0] flex items-center gap-2"
            >
              <Palette className="h-4 w-4" />
              Themes
            </TabsTrigger>
            <TabsTrigger 
              value="notepad"
              className="data-[state=active]:bg-[#8b5cf6] data-[state=active]:text-white text-[#b0b0b0] flex items-center gap-2"
            >
              <FileText className="h-4 w-4" />
              Notepad
            </TabsTrigger>
            <TabsTrigger 
              value="quotes"
              className="data-[state=active]:bg-[#8b5cf6] data-[state=active]:text-white text-[#b0b0b0] flex items-center gap-2"
            >
              <Quote className="h-4 w-4" />
              Quotes
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto pr-2">
            <TabsContent value="themes" className="mt-0">
              <NewThemeSelector onClose={() => {}} embedded />
            </TabsContent>

            <TabsContent value="notepad" className="mt-0">
              <Notepad onClose={() => {}} embedded />
            </TabsContent>

            <TabsContent value="quotes" className="mt-0">
              <Quotes onClose={() => {}} embedded />
            </TabsContent>
          </div>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
