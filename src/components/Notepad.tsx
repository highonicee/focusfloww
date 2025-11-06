import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Save, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { toast } from 'sonner';

interface NotepadProps {
  onClose: () => void;
  embedded?: boolean;
}

export function Notepad({ onClose, embedded = false }: NotepadProps) {
  const [notes, setNotes] = useLocalStorage<string>('user-notes', '');
  const [currentNotes, setCurrentNotes] = useState(notes);

  const handleSave = () => {
    setNotes(currentNotes);
    toast.success('Notes saved successfully!');
  };

  const handleDownload = () => {
    const blob = new Blob([currentNotes], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `notes-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Notes downloaded successfully!');
  };

  const content = (
    <>
      {!embedded && (
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <h2 className="text-[32px] font-bold text-white">Notepad</h2>
          <div className="flex items-center gap-3">
            <Button
              onClick={handleDownload}
              className="bg-transparent hover:bg-white/10 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 border border-white/20"
            >
              <Download className="h-4 w-4" />
              Download
            </Button>
            <Button
              onClick={handleSave}
              className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              Save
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

      {/* Notepad Content */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-[#b0b0b0] text-base">
            Take notes, jot down ideas, or keep track of your tasks while you focus.
          </p>
          {embedded && (
            <div className="flex items-center gap-2">
              <Button
                onClick={handleDownload}
                className="bg-transparent hover:bg-white/10 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 border border-white/20"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button
                onClick={handleSave}
                className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                Save
              </Button>
            </div>
          )}
        </div>
        
        <Textarea
          value={currentNotes}
          onChange={(e) => setCurrentNotes(e.target.value)}
          placeholder="Start typing your notes here..."
          className="min-h-[400px] bg-[#1a1a1a] border-2 border-[#333333] rounded-lg px-4 py-4 text-white placeholder-[#666666] focus:border-[#8b5cf6] focus:outline-none resize-none font-mono"
        />
      </div>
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
        className="bg-[#0a0a0a] rounded-[20px] p-6 w-full max-w-[700px] max-h-[90vh] overflow-y-auto"
      >
        {content}
      </motion.div>
    </motion.div>
  );
}
