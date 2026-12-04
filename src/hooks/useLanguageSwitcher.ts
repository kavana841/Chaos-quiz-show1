import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/quiz';

export function useLanguageSwitcher() {
  const [lang, setLang] = useState<Lang>('en');
  const [flash, setFlash] = useState(0); // increments to trigger animation
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  const toggle = useCallback(() => {
    setLang((l) => {
      const next: Lang = l === 'en' ? 'kn' : 'en';
      return next;
    });
    setFlash((f) => f + 1);
  }, []);

  // Called on hover over question / options. Sometimes toggles, sometimes
  // toggles twice in a row (net zero), so the user can never settle.
  const poke = useCallback(() => {
    toggle();
    if (Math.random() < 0.35) {
      const t = window.setTimeout(() => toggle(), 120 + Math.random() * 200);
      timers.current.push(t);
    }
  }, [toggle]);

  // Occasional unprompted switch, just for chaos
  useEffect(() => {
    if (process.env.NODE_ENV === 'test') return;
    const interval = window.setInterval(() => {
      if (Math.random() < 0.45) toggle();
    }, 3500);
    return () => window.clearInterval(interval);
  }, [toggle]);

  return { lang, poke, flash };
}
