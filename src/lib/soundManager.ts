import { Howl } from 'howler';

// Global Howl cache to persist sounds across component unmounts
const howls: Record<string, Howl> = {};

export function getHowl(id: string, src: string) {
  if (!howls[id]) {
    howls[id] = new Howl({ src: [src], loop: true, volume: 0 });
  }
  return howls[id];
}

export function play(id: string, src: string, volume: number) {
  const howl = getHowl(id, src);
  if (!howl.playing()) {
    howl.play();
  }
  howl.fade(howl.volume(), volume, 300);
}

export function stop(id: string) {
  const howl = howls[id];
  if (howl) {
    const from = howl.volume();
    howl.fade(from, 0, 300);
    setTimeout(() => howl.pause(), 300);
  }
}

export function setVolume(id: string, volume: number) {
  const howl = howls[id];
  if (howl) {
    howl.volume(volume);
  }
}

export function isPlaying(id: string) {
  const howl = howls[id];
  return howl ? howl.playing() : false;
}

export function stopAllExcept(id: string) {
  Object.entries(howls).forEach(([key, howl]) => {
    if (key !== id && howl.playing()) {
      const from = howl.volume();
      howl.fade(from, 0, 300);
      setTimeout(() => howl.pause(), 300);
    }
  });
}
