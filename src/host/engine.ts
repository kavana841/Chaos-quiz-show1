import { useEffect, useRef, useState } from 'react';

export interface HostPopup {
  id: number;
  text: string;
  emojis: string[];
  x: number;
  y: number;
}

export interface FloatingEmoji {
  id: number;
  emoji: string;
  left: number;
  duration: number;
  size: number;
}

const HOST_LINES = [
  'WAIT! WAIT! ARE YOU REALLY SURE?',
  'BREAKING NEWS: SOMEONE IS ANSWERING A QUESTION!',
  'OMG! THE MOUSE IS WORKING HARDER THAN YOU!',
  'CONGRATULATIONS! YOU HAVE SUCCESSFULLY CLICKED A BUTTON!',
  'THE AUDIENCE IS WAITING! WHY ARE YOU SO SLOW?',
  'ARE YOU PLAYING A QUIZ OR FIGHTING YOUR MOUSE?',
  'MY GRANDMOTHER CLICKS FASTER THAN YOU!',
  'THIS IS LIVE TV! PANIC! PANIC NOW!',
  'OUR SPONSOR WANTS YOU TO GO FASTER!',
  'WOW! WHAT A MOVE! WHO TAUGHT YOU THAT?!',
  'STOP! THE SPONSORS WANT A WORD WITH YOU!',
  'THE AUDIENCE IS FALLING ASLEEP! WAKE THEM UP!',
  'QUICK! LOOK BEHIND YOU! ...GOTCHA!',
  'DID YOU HEAR THAT NOISE? ME NEITHER! ANYWAY...',
  'THIS QUESTION JUST GOT HARDER. YOU ARE WELCOME!',
];

const TICKER_LINES = [
  'BREAKING: LOCAL PERSON LOSES 15 POINTS TO EVIL ACCOUNTANT',
  'WEATHER UPDATE: 100% CHANCE OF POP-UPS',
  'SPORTS: MOUSE WINS AGAINST HUMAN IN BEST-OF-7000 SERIES',
  'SCIENCE: EXPERTS CONFIRM KANNADA-ENGLISH MIXING IS GOOD FOR THE BRAIN (SOURCE: HOST)',
  'ENTERTAINMENT: THIS TICKER WILL NOT STOP. IT NEVER STOPS.',
  'ECONOMY: SHAKE BONUS MARKET AT ALL-TIME HIGH',
  'TRAFFIC: YOUR ANSWER IS STUCK IN JAM',
  'HOROSCOPE: TODAY IS A GOOD DAY TO SHAKE YOUR MOUSE',
];

const SHAKE_MESSAGES: { threshold: number; text: string }[] = [
  { threshold: 0, text: 'TOO SLOW! EVEN A TURTLE IS FASTER!' },
  { threshold: 300, text: 'COME ON, SHAKE IT!' },
  { threshold: 700, text: 'FASTER! IS YOUR MOUSE SLEEPING?' },
  { threshold: 1200, text: 'YOUR MOUSE NEEDS COFFEE!' },
  { threshold: 2000, text: 'INCREDIBLE! YOU ARE DESTROYING THAT MOUSE!' },
];

const EMOJI_POOL = ['😂', '🎉', '🤯', '😭', '🔥', '😱', '🤪', '💥', '🎬', '🎤'];

let nextId = 1;
export function newId() {
  return nextId++;
}

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function useHostEngine() {
  const [popups, setPopups] = useState<HostPopup[]>([]);
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([]);
  const [hostLine, setHostLine] = useState('WELCOME TO THE SHOW! GOOD LUCK! YOU WILL NEED IT!');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const spawnPopup = (text?: string, emojis?: string[]) => {
    const id = newId();
    const popup: HostPopup = {
      id,
      text: text ?? pickRandom(HOST_LINES),
      emojis: emojis ?? [pickRandom(EMOJI_POOL), pickRandom(EMOJI_POOL)],
      x: Math.random() * 70 + 5,
      y: Math.random() * 60 + 15,
    };
    setPopups((p) => [...p, popup]);
    const t = window.setTimeout(() => {
      setPopups((p) => p.filter((x) => x.id !== id));
    }, 2600 + Math.random() * 1500);
    timersRef.current.push(t);
  };

  const spawnEmojis = (count = 6) => {
    const items: FloatingEmoji[] = [];
    for (let i = 0; i < count; i++) {
      items.push({
        id: newId(),
        emoji: pickRandom(EMOJI_POOL),
        left: Math.random() * 90 + 5,
        duration: 2.4 + Math.random() * 1.8,
        size: 24 + Math.random() * 30,
      });
    }
    setFloatingEmojis((f) => [...f, ...items]);
    const t = window.setTimeout(() => {
      const ids = new Set(items.map((i) => i.id));
      setFloatingEmojis((f) => f.filter((x) => !ids.has(x.id)));
    }, 4400);
    timersRef.current.push(t);
  };

  const shout = (line: string) => {
    setHostLine(line);
  };

  const removePopup = (id: number) => {
    setPopups((p) => p.filter((x) => x.id !== id));
  };

  return {
    popups,
    floatingEmojis,
    hostLine,
    shout,
    spawnPopup,
    spawnEmojis,
    removePopup,
  };
}

export function getShakeMessage(speed: number): string {
  let msg = SHAKE_MESSAGES[0].text;
  for (const m of SHAKE_MESSAGES) {
    if (speed >= m.threshold) msg = m.text;
  }
  return msg;
}

export { HOST_LINES, SHAKE_MESSAGES, EMOJI_POOL, TICKER_LINES };
