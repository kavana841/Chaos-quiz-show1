import type { FloatingEmoji, HostPopup } from '../host/engine';
import { newId } from '../host/engine';

export function StageLights() {
  const colors = ['bg-pink-500', 'bg-yellow-300', 'bg-cyan-400', 'bg-lime-400', 'bg-red-500', 'bg-orange-400'];
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-6 px-4 pt-1 overflow-hidden">
      {colors.map((c, i) => (
        <div
          key={i}
          className={`w-8 h-8 rounded-full ${c} animate-flash border-4 border-amber-900 shadow-[0_0_40px_15px_rgba(255,255,0,0.35)]`}
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </div>
  );
}

export function FloatingEmojiLayer({ emojis }: { emojis: FloatingEmoji[] }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {emojis.map((e) => (
        <span
          key={e.id}
          className="absolute bottom-0 animate-float-up"
          style={{ left: `${e.left}%`, animationDuration: `${e.duration}s`, fontSize: e.size }}
        >
          {e.emoji}
        </span>
      ))}
    </div>
  );
}

export function HostPopupLayer({ popups }: { popups: HostPopup[] }) {
  const palette = [
    'bg-yellow-300 border-red-600 text-gray-900',
    'bg-cyan-300 border-blue-800 text-gray-900',
    'bg-pink-300 border-purple-800 text-gray-900',
    'bg-lime-300 border-green-900 text-gray-900',
  ];
  return (
    <div className="pointer-events-none fixed inset-0 z-40">
      {popups.map((p, i) => (
        <div
          key={p.id}
          className={`absolute max-w-[280px] px-4 py-3 rounded-2xl border-4 shadow-2xl animate-pop-in font-display text-lg leading-snug ${palette[i % palette.length]}`}
          style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 3}deg)` }}
        >
          <div className="flex gap-1 text-2xl mb-1">
            {p.emojis.map((e, j) => (
              <span key={j}>{e}</span>
            ))}
          </div>
          {p.text}
        </div>
      ))}
    </div>
  );
}

export function Confetti() {
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: newId(),
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2.5 + Math.random() * 2,
    color: ['#f43f5e', '#facc15', '#22d3ee', '#a3e635', '#fb923c', '#e879f9'][i % 6],
    size: 8 + Math.random() * 10,
  }));
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 animate-float-up"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.5,
            backgroundColor: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationDirection: 'reverse',
          }}
        />
      ))}
    </div>
  );
}
