import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = '▓▒░#/+<>*';
const FRAME_MS = 28;
// Fixed total duration so short and long labels resolve at the same pace
const DURATION_MS = 420;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Resolves text left-to-right out of scrambled glyphs.
 * Returns the display string plus the handlers to attach to the trigger.
 */
export default function useScrambleText(text) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(0);
  const timerRef = useRef(null);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setDisplay(text);
  }, [text]);

  const scramble = useCallback(() => {
    if (prefersReducedMotion() || timerRef.current) return;

    frameRef.current = 0;
    const totalFrames = Math.ceil(DURATION_MS / FRAME_MS);

    timerRef.current = setInterval(() => {
      frameRef.current += 1;
      const progress = frameRef.current / totalFrames;
      const settled = progress * text.length;

      if (progress >= 1) {
        stop();
        return;
      }

      setDisplay(
        text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' ';
            if (i < settled) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
    }, FRAME_MS);
  }, [text, stop]);

  // Keep in sync if the label itself changes, and clean up on unmount
  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [text]);

  return {
    display,
    scrambleProps: {
      onMouseEnter: scramble,
      onFocus: scramble,
    },
  };
}
