import { motion, useTransform, type MotionValue } from 'motion/react';
import type { ReactNode } from 'react';

type PageTurnLeafProps = {
  front: ReactNode;
  back: ReactNode;
  open: boolean;
  turned: boolean;
  rotateY: MotionValue<number>;
  bend: MotionValue<number>;
  shadowOpacity: MotionValue<number>;
};

export function PageTurnLeaf({
  front,
  back,
  open,
  turned,
  rotateY,
  bend,
  shadowOpacity,
}: PageTurnLeafProps) {
  // WebKit can keep painting a preserve-3d face despite backface-visibility:
  // hidden. Swap the visible face explicitly at the edge-on midpoint instead.
  const frontVisibility = useTransform(rotateY, (value) =>
    value < -90 ? 'hidden' : 'visible',
  );
  const backVisibility = useTransform(rotateY, (value) =>
    value < -90 ? 'visible' : 'hidden',
  );

  return (
    <motion.div
      className="page-turn-leaf"
      data-turned={turned ? 'true' : 'false'}
      inert={!open}
      style={{
        rotateY,
        rotateZ: bend,
        transformOrigin: 'left center',
        willChange: 'transform',
      }}
    >
      <motion.div
        className="page-turn-leaf__face page-turn-leaf__face--front"
        style={{ visibility: frontVisibility }}
        aria-hidden={turned}
      >
        {front}
      </motion.div>
      <motion.div
        className="page-turn-leaf__face page-turn-leaf__face--back"
        style={{ visibility: backVisibility }}
        aria-hidden={!turned}
      >
        {back}
      </motion.div>
      <motion.div
        className="page-turn-leaf__shadow"
        style={{ opacity: shadowOpacity }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
