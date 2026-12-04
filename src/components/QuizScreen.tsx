import { useCallback, useEffect, useRef, useState } from 'react';
import HostCharacter from './HostCharacter';
import { StageLights } from './StageEffects';
import { QUESTIONS, UI_STRINGS, type LocalizedText } from '../data/quiz';
import { getShakeMessage, pickRandom, useHostEngine, TICKER_LINES } from '../host/engine';
import { FloatingEmojiLayer, HostPopupLayer } from './StageEffects';
import { sound } from '../audio/soundEngine';
import { useLanguageSwitcher } from '../hooks/useLanguageSwitcher';
import { useShakeDetector } from '../hooks/useShakeDetector';

interface QuizScreenProps {
  onQuizComplete: (correct: number, wrong: number, quizPoints: number, shakeBonus: number) => void;
}

const HOST_ANNOUNCE_INTERVAL = 7000;

const FAKE_LOADING_STEPS = [
  'UNPLUGGING YOUR MOUSE...',
  'ASKING THE AUDIENCE... THEY DONT KNOW EITHER...',
  'TRANSLATING YOUR ANSWER TO KANNADA AND BACK...',
  'COUNTING YOUR BONUS POINTS... AND SPENDING SOME...',
  'CONSULTING THE GAME SHOW LAWYERS...',
  'BUFFERING... (WE ARE NOT ACTUALLY BUFFERING)',
];

export default function QuizScreen({ onQuizComplete }: QuizScreenProps) {
  const { lang, poke, flash } = useLanguageSwitcher();
  const host = useHostEngine();
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [quizPoints, setQuizPoints] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [scorePop, setScorePop] = useState(false);
  const [suspense, setSuspense] = useState(false);
  const [fakeLoading, setFakeLoading] = useState<string | null>(null);
  const [upsideDown, setUpsideDown] = useState(false);
  const [screenShake, setScreenShake] = useState(false);
  const [taxed, setTaxed] = useState<number | null>(null);
  const [dodgePos, setDodgePos] = useState({ x: 0, y: 0 });
  const shake = useShakeDetector(true);
  const bonusDeltaRef = useRef(0);
  const dodgeCountRef = useRef(0);

  const q = QUESTIONS[qIndex];
  const totalQuestions = QUESTIONS.length;

  const awardShakeBonus = useCallback(
    (delta: number) => {
      bonusDeltaRef.current += delta;
      sound.playBlip();
      setScorePop(true);
      window.setTimeout(() => setScorePop(false), 500);
      if (Math.random() < 0.25) host.spawnPopup(`+${delta} SHAKE BONUS! ${getShakeMessage(100)}`, ['🔥', '🤯']);
    },
    [host],
  );

  useEffect(() => {
    shake.onBonus(awardShakeBonus);
  }, [shake, awardShakeBonus]);

  // Host random announcements
  useEffect(() => {
    const t = window.setInterval(() => {
      host.spawnPopup();
      sound.playBoing();
      if (Math.random() < 0.5) host.spawnEmojis(5);
    }, HOST_ANNOUNCE_INTERVAL);
    return () => window.clearInterval(t);
  }, [host]);

  const loadingActive = fakeLoading !== null;
  // Random chaos events: screen quake, upside-down question, evil accountant tax
  useEffect(() => {
    if (loadingActive) return;
    const t = window.setInterval(() => {
      const roll = Math.random();
      if (roll < 0.22) {
        setScreenShake(true);
        sound.playWrong();
        host.spawnPopup('EARTHQUAKE! EVERYBODY PANIC!', ['🌋', '😱']);
        window.setTimeout(() => setScreenShake(false), 1500);
      } else if (roll < 0.44) {
        setUpsideDown(true);
        host.spawnPopup('OOPS! WE DROPPED THE QUESTION! PICK IT UP!', ['🤪', '🙃']);
        window.setTimeout(() => setUpsideDown(false), 3500);
      } else if (roll < 0.6) {
        const tax = 15;
        setTaxed(tax);
        setQuizPoints((p) => Math.max(0, p - tax));
        sound.playWrong();
        host.spawnPopup(`EVIL ACCOUNTANT ALERT! CHAOS TAX: -${tax} POINTS!`, ['💸', '🧮']);
        window.setTimeout(() => setTaxed(null), 2600);
      }
    }, 9000);
    return () => window.clearInterval(t);
  }, [host, loadingActive]);

  const dodgeNext = () => {
    // The Next button flees the cursor twice before surrendering
    if (dodgeCountRef.current >= 2) return;
    dodgeCountRef.current += 1;
    setDodgePos({
      x: (Math.random() - 0.5) * 260,
      y: (Math.random() - 0.5) * 90,
    });
    sound.playBlip();
    host.spawnPopup('TOO SLOW! THE BUTTON IS SHY!', ['🏃', '😅']);
  };

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    sound.playBeep(880, 0.18);
    setSelected(idx);
    setSuspense(true);
    host.shout(pickRandom([
      'WAIT! WAIT! ARE YOU REALLY SURE?',
      'DRUMROLL PLEASE... THE AUDIENCE IS HOLDING ITS BREATH!',
      'IS THAT YOUR FINAL ANSWER?! IS IT?! IS IT?!',
    ]));
    // fake suspense before revealing
    window.setTimeout(() => {
      setSuspense(false);
      setReveal(true);
      const isRight = idx === q.correctIndex;
      if (isRight) {
        setCorrect((c) => c + 1);
        setQuizPoints((p) => p + 100);
        sound.playCorrect();
        host.shout('CONGRATULATIONS! YOU HAVE SUCCESSFULLY CLICKED A BUTTON!');
        host.spawnPopup('CORRECT! +100 POINTS!', ['🎉', '🥳']);
        host.spawnEmojis(10);
      } else {
        setWrong((w) => w + 1);
        sound.playWrong();
        host.shout('OOOOH! SO CLOSE! (THEY WERE NOT CLOSE AT ALL)');
        host.spawnPopup('WRONG! THE AUDIENCE IS LAUGHING AT YOU!', ['😂', '😭']);
        host.spawnEmojis(4);
      }
    }, 1300);
  };

  const handleNext = () => {
    sound.playBeep(740, 0.15);
    dodgeCountRef.current = 0;
    setDodgePos({ x: 0, y: 0 });
    // Fake loading screen between questions
    if (qIndex + 1 < totalQuestions) {
      const step = pickRandom(FAKE_LOADING_STEPS);
      setFakeLoading(step);
      const done = window.setTimeout(() => {
        setFakeLoading(null);
        setQIndex((i) => i + 1);
        setSelected(null);
        setReveal(false);
      }, 1800);
      return () => window.clearTimeout(done);
    }
    if (qIndex + 1 >= totalQuestions) {
      onQuizComplete(correct, wrong, quizPoints, shake.state.bonus);
      return;
    }
  };

  const totalScore = quizPoints + shake.state.bonus;
  const t = (s: LocalizedText) => s[lang];
  const correctAnswerText = q.options[q.correctIndex];

  return (
    <div className={`relative min-h-screen bg-[radial-gradient(circle_at_15%_25%,#9d174d_0%,transparent_50%),radial-gradient(circle_at_85%_75%,#1e3a8a_0%,transparent_55%),linear-gradient(120deg,#4c1d95,#b91c1c,#0f766e)] animate-bg-pan [background-size:220%_220%] pb-28 ${screenShake ? 'animate-shake-screen' : ''}`}>
      <StageLights />
      {host.popups.length > 0 && <HostPopupLayer popups={host.popups} />}
      <FloatingEmojiLayer emojis={host.floatingEmojis} />

      {/* Breaking-news ticker at the very top */}
      <div className="sticky top-0 z-[25] overflow-hidden bg-red-700 border-b-4 border-white py-1">
        <div className="whitespace-nowrap font-display text-lg text-yellow-200 animate-marquee">
          📢 {TICKER_LINES.join('  •  ')}  •
        </div>
      </div>

      {/* Host corner */}
      <div className="fixed bottom-0 left-0 z-30 flex items-end gap-2 p-2 sm:p-4 pointer-events-none">
        <HostCharacter size="sm" mood={reveal ? 'excited' : 'shocked'} />
        <div className="hidden sm:block max-w-[240px] mb-6 bg-white text-gray-900 px-3 py-2 rounded-2xl rounded-bl-none border-4 border-yellow-400 font-bold text-sm animate-pop-in" key={host.hostLine}>
          {host.hostLine}
        </div>
      </div>

      {/* Top bar: scoreboard + language indicator */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-2 bg-black/60 backdrop-blur-sm">
        <div className={`font-display text-2xl text-lime-300 ${scorePop ? 'animate-score-pop' : ''}`}>
          {UI_STRINGS.score[lang]}: {totalScore}
          {shake.state.bonus >= shake.MAX_BONUS && (
            <span className="ml-2 text-sm text-red-400 uppercase">{UI_STRINGS.bonusMax[lang]}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className="text-white font-bold text-sm">
            {UI_STRINGS.question[lang]} {qIndex + 1} / {totalQuestions}
          </div>
          <div className="h-2 w-24 sm:w-40 bg-black/50 rounded-full overflow-hidden border border-white/30">
            <div
              className="h-full bg-gradient-to-r from-yellow-300 to-red-500 transition-all duration-500"
              style={{ width: `${((qIndex + (reveal ? 1 : 0)) / totalQuestions) * 100}%` }}
            />
          </div>
          <div
            key={flash}
            className="font-display text-xl px-3 py-1 rounded-full border-4 border-white bg-cyan-500 text-white uppercase animate-pop-in"
          >
            {lang === 'en' ? '🇬🇧 ENGLISH' : 'ಕನ್ನಡ'}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-6">
        {/* Question card - hovering triggers language chaos */}
        <div
          onMouseEnter={poke}
          onMouseMove={poke}
          className={`bg-white rounded-3xl border-8 border-yellow-400 p-6 sm:p-8 shadow-[0_10px_0_rgba(0,0,0,0.4)] text-center transition-transform duration-500 ${upsideDown ? 'rotate-180' : ''}`}
        >
          <div className="text-sm font-bold text-purple-700 uppercase tracking-widest">
            COMBO 1 · {UI_STRINGS.question[lang]} {q.id}
          </div>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-gray-900 leading-snug">{t(q.question)}</h2>
          {upsideDown && (
            <div className="mt-2 text-red-600 font-bold">THE QUESTION IS UPSIDE DOWN. BLAME THE HOST.</div>
          )}
        </div>

        {/* Options */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.correctIndex;
            let optStyle = 'bg-white border-purple-700 text-gray-900 hover:bg-yellow-200 hover:scale-105';
            if (reveal) {
              if (isCorrect) optStyle = 'bg-green-400 border-green-800 text-white scale-105';
              else if (idx === selected) optStyle = 'bg-red-500 border-red-900 text-white opacity-90';
              else optStyle = 'bg-gray-200 border-gray-400 text-gray-500 opacity-70';
            } else if (selected === idx) {
              optStyle = 'bg-yellow-300 border-yellow-600 text-gray-900 animate-wobble';
            }
            return (
              <button
                key={idx}
                onMouseEnter={() => {
                  poke();
                  sound.playBlip();
                }}
                onClick={() => handleSelect(idx)}
                disabled={selected !== null}
                className={`font-extrabold text-lg sm:text-2xl px-6 py-5 rounded-2xl border-4 shadow-[0_6px_0_rgba(0,0,0,0.4)] transition-all duration-200 ${optStyle}`}
              >
                {String.fromCharCode(65 + idx)}. {t(opt)}
              </button>
            );
          })}
        </div>

        {/* Suspense / result */}
        {suspense && (
          <div className="mt-6 text-center font-display text-3xl text-yellow-300 animate-flash">
            ⏳ DRUMROLL... ⏳
          </div>
        )}
        {reveal && (
          <div className="mt-6 flex flex-col items-center gap-3">
            <div
              className={`font-display text-4xl animate-pop-in ${selected === q.correctIndex ? 'text-lime-300' : 'text-red-400'}`}
            >
              {selected === q.correctIndex ? `🎉 ${UI_STRINGS.correct[lang]}` : `💀 ${UI_STRINGS.wrong[lang]}`}
            </div>
            <div className="text-white font-bold">
              {UI_STRINGS.correctAnswer[lang]}
              <span className="text-yellow-300">{t(correctAnswerText)}</span>
            </div>
            <button
              onClick={handleNext}
              onMouseEnter={dodgeNext}
              style={{ transform: `translate(${dodgePos.x}px, ${dodgePos.y}px)` }}
              className="mt-2 font-display text-2xl px-10 py-4 bg-gradient-to-b from-orange-400 to-red-600 text-white border-8 border-white rounded-3xl shadow-[0_10px_0_rgba(0,0,0,0.5)] hover:scale-110 active:scale-95 transition-all duration-200 animate-wobble"
            >
              {dodgeCountRef.current >= 2 ? UI_STRINGS.next[lang] : 'CATCH ME! →'}
            </button>
          </div>
        )}

        {/* COMBO 2: shake challenge panel */}
        <div className="mt-8 mb-10 bg-black/70 border-4 border-lime-400 rounded-3xl p-4 sm:p-6 text-center">
          <div className="font-display text-2xl text-lime-300">
            COMBO 2 · {UI_STRINGS.shakeTitle[lang]}
          </div>
          <p className="text-white/90 text-sm sm:text-base mt-1">{UI_STRINGS.shakeDesc[lang]}</p>
          <p className="text-cyan-300 text-xs sm:text-sm">{UI_STRINGS.shakeMobile[lang]}</p>

          <div className="mt-3 font-display text-3xl text-yellow-300 min-h-[2.5rem]">
            {getShakeMessage(shake.state.speed)}
          </div>

          {/* Shake speed meter */}
          <div className="mt-2">
            <div className="text-white text-xs font-bold uppercase tracking-widest">{UI_STRINGS.shakeSpeed[lang]}</div>
            <div className="mt-1 h-4 w-full bg-black/60 rounded-full overflow-hidden border-2 border-white/40">
              <div
                className={`h-full rounded-full transition-all duration-150 ${shake.state.speed > 70 ? 'bg-red-500' : shake.state.speed > 40 ? 'bg-orange-400' : 'bg-lime-400'}`}
                style={{ width: `${shake.state.speed}%` }}
              />
            </div>
          </div>

          {/* Intensity progress bar */}
          <div className="mt-3">
            <div className="text-white text-xs font-bold uppercase tracking-widest">INTENSITY</div>
            <div className="mt-1 h-4 w-full bg-black/60 rounded-full overflow-hidden border-2 border-white/40">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all duration-300"
                style={{ width: `${shake.state.intensity}%` }}
              />
            </div>
          </div>

          <div className="mt-3 flex justify-center gap-6 text-white font-bold">
            <span>
              {UI_STRINGS.shakeBonus[lang]}: <span className="text-lime-300 font-display text-xl">{shake.state.bonus}</span> / {shake.MAX_BONUS}
            </span>
          </div>
        </div>
      </div>

      {/* Evil accountant tax flash */}
      {taxed !== null && (
        <div className="fixed inset-0 z-[45] pointer-events-none flex items-center justify-center">
          <div className="font-display text-5xl sm:text-7xl text-red-500 animate-pop-in drop-shadow-[0_4px_0_rgba(0,0,0,0.7)]">
            -{taxed} CHAOS TAX! 💸
          </div>
        </div>
      )}

      {/* Fake loading overlay between questions */}
      {fakeLoading !== null && (
        <div className="fixed inset-0 z-[55] bg-black/85 flex flex-col items-center justify-center gap-6">
          <div className="w-16 h-16 border-8 border-yellow-300 border-t-transparent rounded-full animate-spin" />
          <div className="font-display text-3xl text-yellow-300 animate-flash">{fakeLoading}</div>
          <div className="text-white/70 font-bold">(THIS IS ENTIRELY UNNECESSARY)</div>
        </div>
      )}
    </div>
  );
}

