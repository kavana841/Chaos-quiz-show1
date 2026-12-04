import { useCallback, useEffect, useRef, useState } from 'react';

const REVERSAL_WINDOW_MS = 700; // reversal counts only if quick
const MIN_MOVE_PX = 12; // ignore micro jitter
const COOLDOWN_MS = 110; // between counted reversals
const MAX_BONUS = 500; // hard cap
const REVERSAL_POINTS = 7; // points per valid reversal
const DECAY_PER_SEC = 6; // speed meter decay

export interface ShakeState {
  bonus: number;
  speed: number; // 0..100 meter
  intensity: number; // 0..100 progress bar
  message: string;
  mobileHint: boolean;
}

interface RefState {
  lastX: number;
  lastY: number;
  lastDir: number; // +1 / -1
  lastTime: number;
  lastReversal: number;
  reversals: number;
  bonus: number;
  speed: number;
  intensity: number;
  message: string;
  messageUntil: number;
  touchLastX: number;
  touchLastTime: number;
  touchDir: number;
  touchCount: number;
  isTouch: boolean;
}

const IDLE_MSG = 'MOVE THAT MOUSE! SWING IT!';

export function useShakeDetector(active: boolean) {
  const [state, setState] = useState<ShakeState>({
    bonus: 0,
    speed: 0,
    intensity: 0,
    message: IDLE_MSG,
    mobileHint: false,
  });
  const ref = useRef<RefState>({
    lastX: 0,
    lastY: 0,
    lastDir: 0,
    lastTime: 0,
    lastReversal: 0,
    reversals: 0,
    bonus: 0,
    speed: 0,
    intensity: 0,
    message: IDLE_MSG,
    messageUntil: 0,
    touchLastX: 0,
    touchLastTime: 0,
    touchDir: 0,
    touchCount: 0,
    isTouch: false,
  });
  const onBonusRef = useRef<((delta: number) => void) | null>(null);

  const onBonus = useCallback((cb: (delta: number) => void) => {
    onBonusRef.current = cb;
  }, []);

  useEffect(() => {
    if (!active) return;
    const st = ref.current;

    const award = (delta: number) => {
      if (st.bonus >= MAX_BONUS) return;
      const prev = st.bonus;
      st.bonus = Math.min(MAX_BONUS, st.bonus + delta);
      onBonusRef.current?.(st.bonus - prev);
    };

    const handleMove = (x: number, y: number, time: number) => {
      const dy = y - st.lastY;
      const dist = Math.abs(x - st.lastX) + Math.abs(dy);
      if (dist < MIN_MOVE_PX) return;

      // direction change on dominant axis (horizontal shake or vertical fallback)
      const dir = Math.abs(x - st.lastX) >= Math.abs(dy) ? Math.sign(x - st.lastX) : Math.sign(dy);

      if (st.lastDir !== 0 && dir !== 0 && dir !== st.lastDir) {
        const sinceLastMove = time - st.lastTime;
        const sinceLastReversal = time - st.lastReversal;
        if (sinceLastMove < REVERSAL_WINDOW_MS && sinceLastReversal > COOLDOWN_MS) {
          st.reversals += 1;
          st.lastReversal = time;
          st.speed = Math.min(100, st.speed + 18);
          st.intensity = Math.min(100, st.intensity + 4);
          award(REVERSAL_POINTS);
          st.message = shakeMessage(st.speed);
          st.messageUntil = time + 1200;
        }
      }
      st.lastDir = dir;
      st.lastX = x;
      st.lastY = y;
      st.lastTime = time;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (st.isTouch) return;
      handleMove(e.clientX, e.clientY, performance.now());
    };

    const onTouchMove = (e: TouchEvent) => {
      st.isTouch = true;
      const t = e.touches[0];
      if (!t) return;
      const time = performance.now();
      const x = t.clientX;
      if (st.touchLastTime === 0) {
        st.touchLastX = x;
        st.touchLastTime = time;
        return;
      }
      const dx = x - st.touchLastX;
      if (Math.abs(dx) > 18) {
        const dir = Math.sign(dx);
        if (st.touchDir !== 0 && dir !== st.touchDir && time - st.touchLastTime < 800) {
          st.touchCount += 1;
          st.speed = Math.min(100, st.speed + 20);
          st.intensity = Math.min(100, st.intensity + 5);
          award(REVERSAL_POINTS);
          st.message = shakeMessage(st.speed);
          st.messageUntil = time + 1200;
        }
        st.touchDir = dir;
        st.touchLastX = x;
        st.touchLastTime = time;
      }
      // prevent scroll while swiping
      if ((e as TouchEvent).cancelable) e.preventDefault();
    };

    const decayTimer = window.setInterval(() => {
      st.speed = Math.max(0, st.speed - DECAY_PER_SEC);
      const now = performance.now();
      setState({
        bonus: st.bonus,
        speed: st.speed,
        intensity: st.intensity,
        message: now < st.messageUntil ? st.message : IDLE_MSG,
        mobileHint: st.isTouch,
      });
    }, 150);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: false });

    return () => {
      window.clearInterval(decayTimer);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [active]);

  const reset = useCallback(() => {
    const st = ref.current;
    st.bonus = 0;
    st.speed = 0;
    st.intensity = 0;
    st.message = IDLE_MSG;
    st.messageUntil = 0;
    setState({ bonus: 0, speed: 0, intensity: 0, message: IDLE_MSG, mobileHint: st.isTouch });
  }, []);

  return { state, reset, onBonus, MAX_BONUS, REVERSAL_POINTS };
}

function shakeMessage(speed: number): string {
  if (speed >= 85) return 'INCREDIBLE! YOU ARE DESTROYING THAT MOUSE!';
  if (speed >= 60) return 'YOUR MOUSE NEEDS COFFEE!';
  if (speed >= 35) return 'FASTER! IS YOUR MOUSE SLEEPING?';
  return 'COME ON, SHAKE IT!';
}

export { IDLE_MSG };
