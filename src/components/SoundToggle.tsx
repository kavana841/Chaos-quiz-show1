import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { sound } from '../audio/soundEngine';

export default function SoundToggle() {
  const [muted, setMuted] = useState(false);

  return (
    <button
      onClick={() => {
        const next = !muted;
        setMuted(next);
        if (!next) sound.init();
        sound.setMuted(next);
      }}
      className="fixed bottom-4 right-4 z-[60] flex items-center gap-2 px-4 py-3 rounded-full border-4 border-white bg-gradient-to-b from-yellow-300 to-orange-500 text-gray-900 font-display text-lg shadow-[0_6px_0_rgba(0,0,0,0.5)] hover:scale-110 active:scale-95 transition-transform"
      title={muted ? 'Sound is OFF' : 'Sound is ON'}
    >
      {muted ? <VolumeX size={24} /> : <Volume2 size={24} />}
      {muted ? 'SOUND OFF' : 'SOUND ON'}
    </button>
  );
}
