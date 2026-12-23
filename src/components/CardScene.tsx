import { motion } from 'motion/react';
import { CoverBack } from './CoverBack';
import { CoverFront } from './CoverFront';
import { RightPage } from './RightPage';
import { useCardMotion } from '../hooks/useCardMotion';

export function CardScene() {
  const {
    open,
    coverRotateY,
    spreadX,
    spreadScale,
    edgeOpacity,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
  } = useCardMotion();

  const state = open ? 'open' : 'closed';

  return (
    <div className="card-scene">
      <motion.div
        className="card-spread"
        data-state={state}
        style={{ x: spreadX, scale: spreadScale, willChange: 'transform' }}
      >
        <div className="card-spine" />

        <div className="card-page card-page--right">
          <RightPage />
        </div>

        <motion.div
          className="card-cover"
          data-state={state}
          role="button"
          tabIndex={0}
          aria-expanded={open}
          aria-label={open ? 'Close the Christmas notebook' : 'Open the Christmas notebook'}
          style={{
            rotateY: coverRotateY,
            transformOrigin: 'left center',
            willChange: 'transform',
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={handleKeyDown}
        >
          <div className="card-cover-face card-cover-face--front">
            <CoverFront />
            <motion.div className="card-edge-handle" style={{ opacity: edgeOpacity }} aria-hidden="true">
              <span className="card-edge-handle__icon">↤</span>
            </motion.div>
          </div>
          <div className="card-cover-face card-cover-face--back">
            <CoverBack />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
