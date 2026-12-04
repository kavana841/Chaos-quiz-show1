import { useCallback, useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import SoundToggle from './components/SoundToggle';
import { useLanguageSwitcher } from './hooks/useLanguageSwitcher';

type Phase = 'welcome' | 'quiz' | 'results';

interface Results {
  correct: number;
  wrong: number;
  quizPoints: number;
  shakeBonus: number;
}

const PLAYER_NAMES = ['Champion of Chaos', 'Brave Soul', 'Mouse Wrestler', 'Lang Wizard', 'Dumbathon Hero'];

export default function App() {
  const [phase, setPhase] = useState<Phase>('welcome');
  const [playerName] = useState(() => pickName());
  const [results, setResults] = useState<Results | null>(null);
  const [langKey, setLangKey] = useState(0);
  const { lang } = useLanguageSwitcher();

  const handleStart = useCallback(() => setPhase('quiz'), []);

  const handleComplete = useCallback(
    (correct: number, wrong: number, quizPoints: number, shakeBonus: number) => {
      setResults({ correct, wrong, quizPoints, shakeBonus });
      setPhase('results');
    },
    [],
  );

  const handlePlayAgain = useCallback(() => {
    setResults(null);
    setLangKey((k) => k + 1);
    setPhase('welcome');
  }, []);

  if (phase === 'quiz') {
    return (
      <>
        <QuizScreen key={langKey} onQuizComplete={handleComplete} />
        <SoundToggle />
      </>
    );
  }

  if (phase === 'results' && results) {
    return (
      <>
        <ResultsScreen
          lang={lang}
          correct={results.correct}
          wrong={results.wrong}
          quizPoints={results.quizPoints}
          shakeBonus={results.shakeBonus}
          onPlayAgain={handlePlayAgain}
        />
        <SoundToggle />
      </>
    );
  }

  return (
    <>
      <WelcomeScreen
        lang={lang}
        onStart={handleStart}
        playerName={playerName}
        score={0}
      />
      <SoundToggle />
    </>
  );
}

function pickName(): string {
  return 'Contestant ' + Math.floor(1000 + Math.random() * 9000) + ' the ' + PLAYER_NAMES[Math.floor(Math.random() * PLAYER_NAMES.length)];
}
