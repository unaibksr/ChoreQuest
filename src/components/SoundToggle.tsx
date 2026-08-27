import { useEffect, useState } from 'react';
import { sound } from '../utils/sound';

interface Props {
  soundOn: boolean;
  onToggle: (on: boolean) => void;
}

export function SoundToggle({ soundOn, onToggle }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const click = () => {
    const next = !soundOn;
    onToggle(next);
    if (next) {
      // Play a confirmation blip after unmute
      setTimeout(() => sound.click(), 30);
    }
  };

  if (!mounted) {
    return <button className="sound-toggle" aria-label="Toggle sound" disabled>🔊</button>;
  }
  return (
    <button
      className="sound-toggle"
      aria-label={soundOn ? 'Mute sound' : 'Unmute sound'}
      aria-pressed={soundOn}
      onClick={click}
    >
      {soundOn ? '🔊' : '🔇'}
    </button>
  );
}
