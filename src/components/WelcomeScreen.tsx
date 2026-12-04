import { useEffect, useState } from 'react';
import HostCharacter from './HostCharacter';
import { StageLights } from './StageEffects';
import { sound } from '../audio/soundEngine';
import type { Lang } from '../data/quiz';
import { UI_STRINGS } from '../data/quiz';

interface WelcomeScreenProps {
  lang: Lang;
  onStart: () => void;
  playerName: string;
  score: number;
}

const COUNTDOWN_EMOJIS = ['3', '2', '1', '🎬'];

export default function WelcomeScreen({ lang, onStart, playerName, score }: WelcomeScreenProps) {
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown > 0) sound.playBeep(600, 0.15);
    else sound.playBeep(1000, 0.4);
    if (countdown < 0) {
      onStart();
      return;
    }
    const t = window.setTimeout(() => setCountdown((c) => (c === null ? null : c - 1)), 900);
    return () => window.clearTimeout(t);
  }, [countdown, onStart]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_20%_20%,#7c1d6f_0%,transparent_55%),radial-gradient(circle_at_80%_70%,#1d4ed8_0%,transparent_50%),linear-gradient(135deg,#3b0764,#be123c,#0e7490)] animate-bg-pan [background-size:200%_200%]">
      <StageLights />

      {/* Spotlight beams */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-[10%] w-64 h-[130%] bg-white/10 blur-2xl rotate-12 animate-pulse" />
        <div className="absolute -top-20 right-[15%] w-72 h-[130%] bg-yellow-200/10 blur-2xl -rotate-12 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {countdown !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <span key={countdown} className="font-display text-[10rem] text-yellow-300 animate-pop-in drop-shadow-[0_0_40px_rgba(250,204,21,0.8)]">
            {COUNTDOWN_EMOJIS[Math.min(countdown, 3)] ?? countdown}
          </span>
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center text-center px-4 py-10">
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-yellow-300 drop-shadow-[0_4px_0_rgba(0,0,0,0.6)] animate-wobble">
          {UI_STRINGS.welcome[lang]}
        </h1>
        <p className="mt-3 text-lg sm:text-2xl text-white max-w-2xl font-bold">
          {UI_STRINGS.subtitle[lang]}
        </p>

        <div className="mt-8 flex items-end gap-6 sm:gap-14">
          <HostCharacter size="lg" mood="excited" />
          <button
            onClick={() => {
              sound.init();
              sound.startMusic();
              sound.playBoing();
              setCountdown(3);
            }}
            className="font-display text-3xl sm:text-5xl px-8 py-6 sm:px-14 sm:py-8 bg-gradient-to-b from-lime-400 to-green-600 text-white border-8 border-white rounded-[2rem] shadow-[0_12px_0_rgba(0,0,0,0.5)] hover:scale-110 hover:-rotate-2 active:scale-95 transition-transform"
          >
            {UI_STRINGS.start[lang]}
          </button>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4 text-white">
          <div className="px-6 py-3 bg-black/40 border-2 border-yellow-300 rounded-2xl">
            <span className="opacity-70">{UI_STRINGS.player[lang]}: </span>
            <span className="font-display text-2xl text-yellow-200">{playerName}</span>
          </div>
          <div className="px-6 py-3 bg-black/40 border-2 border-lime-300 rounded-2xl">
            <span className="opacity-70">{UI_STRINGS.score[lang]}: </span>
            <span className="font-display text-2xl text-lime-300">{score}</span>
          </div>
          <div className="px-6 py-3 bg-black/40 border-2 border-cyan-300 rounded-2xl animate-wobble">
            <span className="opacity-70">🌐 </span>
            <span className="font-display text-2xl text-cyan-200 uppercase">{lang}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
