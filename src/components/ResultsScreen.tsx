import { useEffect, useState } from 'react';
import HostCharacter from './HostCharacter';
import { Confetti, StageLights } from './StageEffects';
import { SCORE_CATEGORIES, UI_STRINGS, type Lang, type LocalizedText } from '../data/quiz';
import { sound } from '../audio/soundEngine';

interface ResultsScreenProps {
  lang: Lang;
  correct: number;
  wrong: number;
  quizPoints: number;
  shakeBonus: number;
  onPlayAgain: () => void;
}

function getCategory(correct: number, total: number, shakeBonus: number, maxBonus: number): LocalizedText {
  const ratio = total === 0 ? 0 : correct / total;
  if (shakeBonus >= maxBonus * 0.9) return SCORE_CATEGORIES[0];
  if (shakeBonus >= maxBonus * 0.5) return SCORE_CATEGORIES[1];
  if (ratio >= 0.7) return SCORE_CATEGORIES[2];
  if (ratio >= 0.4) return SCORE_CATEGORIES[3];
  return SCORE_CATEGORIES[4];
}

export default function ResultsScreen({
  lang,
  correct,
  wrong,
  quizPoints,
  shakeBonus,
  onPlayAgain,
}: ResultsScreenProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const [copied, setCopied] = useState(false);
  const finalScore = quizPoints + shakeBonus;
  const total = correct + wrong;
  const category = getCategory(correct, total, shakeBonus, 500);

  // Dramatic rolling score counter
  useEffect(() => {
    let current = 0;
    const step = Math.max(5, Math.ceil(finalScore / 40));
    const t = window.setInterval(() => {
      current = Math.min(finalScore, current + step);
      setDisplayScore(current);
      if (current >= finalScore) window.clearInterval(t);
    }, 60);
    return () => window.clearInterval(t);
  }, [finalScore]);

  useEffect(() => {
    sound.playFanfare();
    sound.stopMusic();
  }, []);

  const handlePlayAgain = () => {
    sound.playBoing();
    onPlayAgain();
  };

  const handleShare = async () => {
    const text = `I survived THE CHAOS QUIZ SHOW with ${finalScore} points! (${correct} correct, ${shakeBonus} shake bonus) — "${category.en}"`;
    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // user dismissed share sheet
    }
  };

  const statBox = (label: string, value: string | number, color: string) => (
    <div className={`px-5 py-4 rounded-2xl border-4 bg-black/50 ${color} min-w-[150px]`}>
      <div className="text-white/80 text-sm font-bold uppercase">{label}</div>
      <div className="font-display text-3xl">{value}</div>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_50%_0%,#f59e0b_0%,transparent_45%),linear-gradient(160deg,#7c2d12,#831843,#1e1b4b)] animate-bg-pan [background-size:200%_200%]">
      <StageLights />
      <Confetti />

      <div className="relative z-10 flex flex-col items-center text-center px-4 py-10 gap-4">
        <HostCharacter size="lg" mood="excited" />
        <h1 className="font-display text-4xl sm:text-6xl text-yellow-300 drop-shadow-[0_4px_0_rgba(0,0,0,0.6)]">
          {UI_STRINGS.finalTitle[lang]}
        </h1>
        <div
          className="bg-black/60 border-8 border-yellow-400 rounded-3xl px-10 py-6 animate-score-pop"
          key={displayScore === finalScore ? 'done' : 'rolling'}
        >
          <div className="text-white/80 font-bold uppercase tracking-widest">{UI_STRINGS.finalScore[lang]}</div>
          <div className="font-display text-6xl sm:text-8xl text-lime-300">{displayScore}</div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-2">
          {statBox(UI_STRINGS.right[lang], correct, 'border-lime-400 text-lime-300')}
          {statBox(UI_STRINGS.wrongAnswers[lang], wrong, 'border-red-500 text-red-400')}
          {statBox(UI_STRINGS.quizPoints[lang], quizPoints, 'border-yellow-400 text-yellow-300')}
          {statBox(UI_STRINGS.shakeBonus[lang], shakeBonus, 'border-cyan-400 text-cyan-300')}
        </div>

        <div className="mt-4 bg-gradient-to-r from-fuchsia-700 to-purple-900 border-4 border-pink-400 rounded-3xl px-8 py-5">
          <div className="text-white/80 text-sm font-bold uppercase tracking-widest">{UI_STRINGS.category[lang]}</div>
          <div className="font-display text-2xl sm:text-4xl text-pink-300 animate-wobble">
            {category[lang]}
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handlePlayAgain}
            className="font-display text-2xl sm:text-3xl px-10 py-5 bg-gradient-to-b from-lime-400 to-green-600 text-white border-8 border-white rounded-3xl shadow-[0_10px_0_rgba(0,0,0,0.5)] hover:scale-110 hover:-rotate-2 active:scale-95 transition-transform"
          >
            {UI_STRINGS.playAgain[lang]}
          </button>
          <button
            onClick={handleShare}
            className="font-display text-2xl sm:text-3xl px-10 py-5 bg-gradient-to-b from-cyan-400 to-blue-700 text-white border-8 border-white rounded-3xl shadow-[0_10px_0_rgba(0,0,0,0.5)] hover:scale-110 hover:rotate-2 active:scale-95 transition-transform"
          >
            {copied ? UI_STRINGS.copied[lang] : UI_STRINGS.share[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}

