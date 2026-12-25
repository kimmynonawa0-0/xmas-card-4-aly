import { useCallback, useRef, useState } from 'react';
import {
  animate,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { loadViewState, saveOpenState } from '../lib/viewState';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

type CardMotion = {
  progress: MotionValue<number>;
  open: boolean;
  coverRotateY: MotionValue<number>;
  coverBend: MotionValue<number>;
  coverSkewY: MotionValue<number>;
  coverFrontVisibility: MotionValue<'hidden' | 'visible'>;
  coverBackVisibility: MotionValue<'hidden' | 'visible'>;
  spreadX: MotionValue<string>;
  spreadScale: MotionValue<number>;
  spreadTilt: MotionValue<number>;
  spreadSettleY: MotionValue<number>;
  shadowOpacity: MotionValue<number>;
  edgeOpacity: MotionValue<number>;
  toggleOpen: () => void;
  handlePointerDown: (event: React.PointerEvent<HTMLDivElement>) => void;
  handlePointerMove: (event: React.PointerEvent<HTMLDivElement>) => void;
  handlePointerUp: (event: React.PointerEvent<HTMLDivElement>) => void;
  handleKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
};

export function useCardMotion(): CardMotion {
  const [initialOpen] = useState(() => loadViewState().open);
  const progress = useMotionValue(initialOpen ? 1 : 0);
  const [open, setOpen] = useState(initialOpen);
  const reduceMotion = useReducedMotion();

  const dragging = useRef(false);
  const moved = useRef(false);
  const startX = useRef(0);
  const startProgress = useRef(0);

  const coverRotateY = useTransform(progress, [0, 1], [0, -180]);
  const coverBend = useTransform(progress, [0, 0.5, 1], [0, -1.3, 0]);
  const coverSkewY = useTransform(progress, [0, 0.5, 1], [0, -1.4, 0]);
  // WebKit does not reliably cull backface-visibility: hidden inside nested
  // preserve-3d scenes, so explicitly hide whichever face points away at the
  // edge-on midpoint (-90deg) of the cover flip.
  const coverFrontVisibility = useTransform(progress, (value) =>
    value > 0.5 ? 'hidden' : 'visible',
  );
  const coverBackVisibility = useTransform(progress, (value) =>
    value > 0.5 ? 'visible' : 'hidden',
  );
  const spreadX = useTransform(progress, [0, 1], ['-25%', '0%']);
  const spreadScale = useTransform(progress, [0, 1], [1, 0.88]);
  const spreadTilt = useTransform(progress, [0, 1], [0, -0.5]);
  const spreadSettleY = useTransform(progress, [0, 0.85, 1], [0, 0, 4]);
  const shadowOpacity = useTransform(progress, [0, 1], [0.24, 0.14]);
  const edgeOpacity = useTransform(progress, [0, 0.28, 1], [1, 0.72, 0]);

  const commitOpen = useCallback(
    (next: boolean) => {
      setOpen(next);
      saveOpenState(next);
      const target = next ? 1 : 0;

      if (reduceMotion) {
        progress.set(target);
        return;
      }

      animate(progress, target, {
        type: 'spring',
        stiffness: 82,
        damping: 18,
        mass: 1.1,
      });
    },
    [progress, reduceMotion],
  );

  const toggleOpen = useCallback(() => {
    commitOpen(!open);
  }, [commitOpen, open]);

  const handlePointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;

    const target = event.target as HTMLElement;
    if (target.closest('button, textarea, input, [contenteditable="true"], [data-no-card-drag]')) {
      return;
    }

    dragging.current = true;
    moved.current = false;
    startX.current = event.clientX;
    startProgress.current = progress.get();

    if (typeof event.currentTarget.setPointerCapture === 'function') {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  }, [progress]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging.current) return;

      const dx = event.clientX - startX.current;
      if (Math.abs(dx) > 3) {
        moved.current = true;
      }

      const next = clamp(startProgress.current - dx / 240, 0, 1);
      progress.set(next);
    },
    [progress],
  );

  const handlePointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging.current) return;

      dragging.current = false;

      if (
        typeof event.currentTarget.hasPointerCapture === 'function' &&
        event.currentTarget.hasPointerCapture(event.pointerId)
      ) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      const current = progress.get();
      const target = moved.current
        ? current > 0.5
          ? 1
          : 0
        : open
          ? 0
          : 1;

      commitOpen(target === 1);
    },
    [commitOpen, open, progress],
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;

      event.preventDefault();
      toggleOpen();
    },
    [toggleOpen],
  );

  return {
    progress,
    open,
    coverRotateY,
    coverBend,
    coverSkewY,
    coverFrontVisibility,
    coverBackVisibility,
    spreadX,
    spreadScale,
    spreadTilt,
    spreadSettleY,
    shadowOpacity,
    edgeOpacity,
    toggleOpen,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
  };
}
