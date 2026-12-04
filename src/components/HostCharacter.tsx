import { useEffect, useState } from 'react';

interface HostCharacterProps {
  size?: 'sm' | 'md' | 'lg';
  mood?: 'idle' | 'excited' | 'shocked';
}

export default function HostCharacter({ size = 'md', mood = 'idle' }: HostCharacterProps) {
  const [talk, setTalk] = useState(false);

  useEffect(() => {
    const t = window.setInterval(() => setTalk((v) => !v), 220);
    return () => window.clearInterval(t);
  }, []);

  const scale = size === 'sm' ? 0.55 : size === 'lg' ? 1.4 : 1;

  const armClass = mood === 'shocked' ? 'animate-swing' : mood === 'excited' ? 'animate-swing-rev' : '';

  return (
    <div
      className="relative select-none"
      style={{ width: 150 * scale, height: 190 * scale }}
      aria-hidden
    >
      {/* Sparkles */}
      <span className="absolute -top-4 -right-2 text-2xl animate-spin-slow" style={{ fontSize: 24 * scale }}>
        ✨
      </span>
      {/* Head */}
      <div
        className="absolute rounded-full border-4 border-yellow-900 bg-yellow-200 flex items-center justify-center animate-wobble"
        style={{ width: 74 * scale, height: 74 * scale, left: 38 * scale, top: 6 * scale }}
      >
        {/* Eyes */}
        <div className="flex gap-2" style={{ gap: 10 * scale }}>
          <div className="bg-gray-900 rounded-full animate-blink-host" style={{ width: 12 * scale, height: 16 * scale }} />
          <div className="bg-gray-900 rounded-full animate-blink-host" style={{ width: 12 * scale, height: 16 * scale }} />
        </div>
        {/* Glasses */}
        <div
          className="absolute border-2 border-black rounded-full opacity-60"
          style={{ width: 60 * scale, height: 30 * scale, top: 16 * scale }}
        />
        {/* Moustache */}
        <div
          className="absolute bg-gray-900 rounded-b-full"
          style={{ width: 26 * scale, height: 8 * scale, bottom: 18 * scale, left: 24 * scale }}
        />
        {/* Mouth */}
        <div
          className={`absolute bg-red-600 rounded-full transition-all duration-150 ${talk ? 'h-5' : 'h-2'}`}
          style={{ width: 18 * scale, bottom: 4 * scale, left: 28 * scale }}
        />
      </div>
      {/* Bow tie */}
      <div
        className="absolute bg-red-600 border-2 border-red-900"
        style={{
          width: 30 * scale,
          height: 14 * scale,
          top: 82 * scale,
          left: 60 * scale,
          clipPath: 'polygon(0 0, 50% 50%, 0 100%, 100% 50%, 100% 0, 50% 50%, 100% 100%, 0 50%)',
        }}
      />
      {/* Body */}
      <div
        className="absolute bg-gradient-to-b from-purple-600 to-indigo-800 border-4 border-yellow-900 rounded-t-3xl"
        style={{ width: 110 * scale, height: 84 * scale, top: 92 * scale, left: 20 * scale }}
      >
        <div
          className="absolute bg-yellow-300 rounded"
          style={{ width: 40 * scale, height: 6 * scale, top: 20 * scale, left: 35 * scale }}
        />
      </div>
      {/* Arms */}
      <div
        className={`absolute origin-top ${armClass}`}
        style={{ top: 96 * scale, left: 2 * scale }}
      >
        <div className="bg-purple-700 border-2 border-yellow-900 rounded-full" style={{ width: 18 * scale, height: 60 * scale, transform: 'rotate(35deg)' }} />
      </div>
      <div
        className={`absolute origin-top ${mood === 'shocked' ? 'animate-swing-rev' : 'animate-swing'}`}
        style={{ top: 96 * scale, left: 128 * scale }}
      >
        <div className="bg-purple-700 border-2 border-yellow-900 rounded-full" style={{ width: 18 * scale, height: 60 * scale, transform: 'rotate(-35deg)' }} />
      </div>
    </div>
  );
}
