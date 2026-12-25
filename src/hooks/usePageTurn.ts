import { useCallback, useState } from 'react';
import {
  animate,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { loadViewState, saveTurnedState } from '../lib/viewState';

type PageTurn = {
  progress: MotionValue<number>;
  turned: boolean;
  rotateY: MotionValue<number>;
  bend: MotionValue<number>;
  shadowOpacity: MotionValue<number>;
  turn: () => void;
  turnTo: (next: boolean) => void;
};

export function usePageTurn(): PageTurn {
  const [initialTurned] = useState(() => loadViewState().turned);
  const progress = useMotionValue(initialTurned ? 1 : 0);
  const [turned, setTurned] = useState(initialTurned);
  const reduceMotion = useReducedMotion();

  const rotateY = useTransform(progress, [0, 1], [0, -180]);
  const bend = useTransform(progress, [0, 0.5, 1], [0, -1.1, 0]);
  const shadowOpacity = useTransform(progress, [0, 1], [0.2, 0.1]);

  const turnTo = useCallback(
    (next: boolean) => {
      setTurned(next);
      saveTurnedState(next);

      if (reduceMotion) {
        progress.set(next ? 1 : 0);
        return;
      }

      animate(progress, next ? 1 : 0, {
        type: 'spring',
        stiffness: 92,
        damping: 18,
        mass: 1,
      });
    },
    [progress, reduceMotion],
  );

  const turn = useCallback(() => {
    turnTo(!turned);
  }, [turnTo, turned]);

  return {
    progress,
    turned,
    rotateY,
    bend,
    shadowOpacity,
    turn,
    turnTo,
  };
}
