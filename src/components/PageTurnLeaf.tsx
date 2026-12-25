import { motion, type MotionValue } from 'motion/react';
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
      <div className="page-turn-leaf__face page-turn-leaf__face--front" aria-hidden={turned}>
        {front}
      </div>
      <div className="page-turn-leaf__face page-turn-leaf__face--back" aria-hidden={!turned}>
        {back}
      </div>
      <motion.div
        className="page-turn-leaf__shadow"
        style={{ opacity: shadowOpacity }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
