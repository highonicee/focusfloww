import { useState, useEffect } from 'react';
import { play as smPlay, stop as smStop, setVolume as smSetVolume, stopAllExcept as smStopOthers } from '@/lib/soundManager';
import { X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { motion, AnimatePresence } from 'framer-motion';

const SOUND_OPTIONS = [
  { id: 'rain', name: 'Rain', emoji: '🌧️', file: '/sounds/rain.mp3', category: 'Nature' },
  { id: 'ocean', name: 'Ocean', emoji: '🌊', file: '/sounds/ocean.mp3', category: 'Nature' },
  { id: 'wind', name: 'Wind', emoji: '💨', file: '/sounds/wind.mp3', category: 'Nature' },
  { id: 'thunderstorm', name: 'Thunderstorm', emoji: '⛈️', file: '/sounds/thunderstorm.mp3', category: 'Nature' },
  { id: 'stream', name: 'Stream', emoji: '💧', file: '/sounds/stream.mp3', category: 'Nature' },
  { id: 'rainy-birds', name: 'Rainy Birds', emoji: '🐦', file: '/sounds/rainy-birds.mp3', category: 'Nature' },
  { id: 'birds-chirping', name: 'Birds Chirping', emoji: '🦜', file: '/sounds/birds-chirping.mp3', category: 'Nature' },
  { id: 'boiling', name: 'Water Boiling', emoji: '♨️', file: '/sounds/boiling.mp3', category: 'Focus' },
  { id: 'train', name: 'Train', emoji: '🚂', file: '/sounds/train.mp3', category: 'Focus' },
  { id: 'heater', name: 'Heater', emoji: '🌡️', file: '/sounds/heater.mp3', category: 'Focus' },
  { id: 'pinknoise', name: 'Pink Noise', emoji: '📻', file: '/sounds/pinknoise.mp3', category: 'Sleep' },
  { id: 'dryer', name: 'Clothes Dryer', emoji: '👕', file: '/sounds/dryer.mp3', category: 'Sleep' },
  { id: 'fan', name: 'Fan', emoji: '🌀', file: '/sounds/fan.mp3', category: 'Sleep' },
];

interface SoundMixerProps {
  onClose: () => void;
}

export function SoundMixer({ onClose }: SoundMixerProps) {
  const [activeTab, setActiveTab] = useState<'sounds' | 'music'>('sounds');
  const [activeSound, setActiveSound] = useLocalStorage<string | null>('active-sound', null);
  const [soundVolume, setSoundVolume] = useLocalStorage<number>('sound-volume', 50);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [loadedPlaylist, setLoadedPlaylist] = useLocalStorage<string | null>('loaded-playlist', null);
  const [favorites, setFavorites] = useLocalStorage<string[]>('playlist-favorites', []);
  const [errorMessage, setErrorMessage] = useState('');
  // Using global soundManager; Howl instances are persisted across modal mounts

  // Using global soundManager; no per-mount initialization needed

  // Resume active sound on mount (persists across modal close)
  useEffect(() => {
    if (activeSound) {
      const sound = SOUND_OPTIONS.find((s) => s.id === activeSound);
      if (sound) {
        smPlay(sound.id, sound.file, soundVolume / 100);
      }
    }
  }, []);

  const toggleSound = (soundId: string) => {
    const sound = SOUND_OPTIONS.find((s) => s.id === soundId);
    if (!sound) return;

    if (activeSound === soundId) {
      smStop(soundId);
      setActiveSound(null);
    } else {
      smStopOthers(soundId);
      smPlay(soundId, sound.file, soundVolume / 100);
      setActiveSound(soundId);
    }
  };

  const updateVolume = (volume: number) => {
    setSoundVolume(volume);
    if (activeSound) {
      smSetVolume(activeSound, volume / 100);
    }
  };

  const loadPlaylist = () => {
    setErrorMessage('');
    if (!playlistUrl) {
      setErrorMessage('Please enter a valid playlist or video URL');
      return;
    }

    let embedUrl = '';
    
    if (playlistUrl.includes('spotify.com')) {
      const match = playlistUrl.match(/playlist\/([a-zA-Z0-9]+)/);
      if (match) {
        embedUrl = `https://open.spotify.com/embed/playlist/${match[1]}`;
      }
    } else if (playlistUrl.includes('youtube.com') || playlistUrl.includes('youtu.be')) {
      const match = playlistUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
      if (match) {
        embedUrl = `https://www.youtube.com/embed/${match[1]}`;
      }
    }

    if (embedUrl) {
      setLoadedPlaylist(embedUrl);
      setErrorMessage('');
    } else {
      setErrorMessage('Please enter a valid Spotify or YouTube URL');
    }
  };

  const saveToFavorites = () => {
    if (!playlistUrl) {
      setErrorMessage('Please enter a URL first');
      return;
    }
    if (favorites.includes(playlistUrl)) {
      setErrorMessage('This URL is already in favorites');
      return;
    }
    if (favorites.length >= 5) {
      setErrorMessage('Maximum 5 favorites allowed');
      return;
    }
    setFavorites([...favorites, playlistUrl]);
    setErrorMessage('');
  };

  const loadFavorite = (url: string) => {
    setPlaylistUrl(url);
    let embedUrl = '';
    
    if (url.includes('spotify.com')) {
      const match = url.match(/playlist\/([a-zA-Z0-9]+)/);
      if (match) {
        embedUrl = `https://open.spotify.com/embed/playlist/${match[1]}`;
      }
    } else if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
      if (match) {
        embedUrl = `https://www.youtube.com/embed/${match[1]}`;
      }
    }

    if (embedUrl) {
      setLoadedPlaylist(embedUrl);
    }
  };

  const removeFavorite = (url: string) => {
    setFavorites(favorites.filter(f => f !== url));
  };

  const loadSpotifyPlayer = () => {
    setLoadedPlaylist('https://open.spotify.com/embed');
    setErrorMessage('');
  };

  const filteredSounds = categoryFilter === 'All' 
    ? SOUND_OPTIONS 
    : SOUND_OPTIONS.filter(s => s.category === categoryFilter);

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
        className="bg-[#0a0a0a] rounded-[20px] p-6 w-full max-w-[800px] max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-4">
            <h2 className="text-[32px] font-bold text-white">
              {activeTab === 'sounds' ? 'Sounds' : 'Music'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {activeTab === 'sounds' && (
              <div className="relative">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="bg-[#1a1a1a] text-white px-4 py-2 pr-10 rounded-lg border border-[#333333] appearance-none cursor-pointer hover:bg-[#222222] transition-colors"
                >
                  <option value="All">All</option>
                  <option value="Nature">Nature</option>
                  <option value="Focus">Focus</option>
                  <option value="Sleep">Sleep</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white pointer-events-none" />
              </div>
            )}
            <Button
              size="icon"
              onClick={onClose}
              className="h-8 w-8 rounded-full bg-transparent hover:bg-white/10 text-white"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 mb-6 border-b border-white/10">
          <button
            onClick={() => setActiveTab('sounds')}
            className={`pb-3 text-lg font-semibold transition-all relative ${
              activeTab === 'sounds' ? 'text-white' : 'text-[#808080]'
            }`}
          >
            Sounds
            {activeTab === 'sounds' && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#8b5cf6]"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab('music')}
            className={`pb-3 text-lg font-semibold transition-all relative ${
              activeTab === 'music' ? 'text-white' : 'text-[#808080]'
            }`}
          >
            Music
            {activeTab === 'music' && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#8b5cf6]"
              />
            )}
          </button>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'sounds' ? (
            <motion.div
              key="sounds"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {/* Sound Grid */}
              <div className="grid grid-cols-4 gap-5 mb-6">
                {filteredSounds.map((sound) => {
                  const isActive = activeSound === sound.id;

                  return (
                    <motion.div
                      key={sound.id}
                      whileHover={{ scale: 1.05 }}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl cursor-pointer transition-all ${
                        isActive ? 'bg-[#8b5cf6]/20 border-2 border-[#8b5cf6]' : 'bg-[#1a1a1a] border-2 border-transparent hover:border-[#333333]'
                      }`}
                      onClick={() => toggleSound(sound.id)}
                    >
                      <div className="text-5xl mb-3">{sound.emoji}</div>
                      <div className="text-white text-sm font-medium text-center mb-2">
                        {sound.name}
                      </div>
                      {isActive && (
                        <div className="text-[#8b5cf6] text-xs font-semibold">Playing</div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Volume Control */}
              {activeSound && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#1a1a1a] rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white font-semibold">Volume</span>
                    <span className="text-white/60 text-sm">{soundVolume}%</span>
                  </div>
                  <Slider
                    value={[soundVolume]}
                    onValueChange={(value) => updateVolume(value[0])}
                    max={100}
                    step={1}
                    className="cursor-pointer"
                  />
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="music"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-[600px] mx-auto"
            >
              <h3 className="text-white text-2xl font-bold mb-2">Custom Playlists</h3>
              <p className="text-[#b0b0b0] text-base mb-6">
                Add your favorite playlists from Spotify or YouTube. Store up to 5 favorites.
              </p>

              {/* Favorites */}
              {favorites.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-white text-lg font-semibold mb-3">Favorites</h4>
                  <div className="space-y-2">
                    {favorites.map((fav, index) => (
                      <div key={index} className="flex items-center gap-2 bg-[#1a1a1a] p-3 rounded-lg">
                        <button
                          onClick={() => loadFavorite(fav)}
                          className="flex-1 text-left text-white hover:text-[#8b5cf6] transition-colors truncate"
                        >
                          {fav}
                        </button>
                        <button
                          onClick={() => removeFavorite(fav)}
                          className="text-red-500 hover:text-red-400 px-2"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <input
                type="text"
                value={playlistUrl}
                onChange={(e) => setPlaylistUrl(e.target.value)}
                placeholder="Paste Spotify or YouTube URL here"
                className="w-full bg-[#1a1a1a] border-2 border-[#333333] rounded-lg px-4 py-4 text-white placeholder-[#666666] focus:border-[#8b5cf6] focus:outline-none mb-4"
              />

              <div className="flex gap-4 mb-4">
                <Button
                  onClick={loadPlaylist}
                  className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-8 py-3 rounded-lg font-bold"
                >
                  Load
                </Button>
                <Button
                  onClick={saveToFavorites}
                  disabled={favorites.length >= 5}
                  className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-8 py-3 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save to Favorites
                </Button>
              </div>

              {errorMessage && (
                <p className="text-[#ff4444] text-sm mb-4">{errorMessage}</p>
              )}

              {loadedPlaylist && (
                <div className="mb-6">
                  <iframe
                    src={loadedPlaylist}
                    width="100%"
                    height="380"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    className="rounded-lg"
                  />
                </div>
              )}

              <div className="flex justify-center">
                <Button
                  onClick={loadSpotifyPlayer}
                  className="bg-[#1DB954] hover:bg-[#1ed760] text-white px-8 py-3 rounded-lg font-bold"
                >
                  Load Spotify Player
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
