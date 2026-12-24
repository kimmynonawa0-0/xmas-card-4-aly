import { motion } from 'motion/react';
import type { CardContent } from '../lib/content';
import type { AddWallNoteResult, WallNote } from '../lib/wall';
import { CoverBack } from './CoverBack';
import { CoverFront } from './CoverFront';
import { PageCurl } from './PageCurl';
import { PageStack } from './PageStack';
import { RightPage } from './RightPage';
import { useCardMotion } from '../hooks/useCardMotion';

type CardSceneProps = {
  content: CardContent;
  editing: boolean;
  onFieldChange: (field: keyof CardContent, value: string) => void;
  notes: WallNote[];
  onAddNote: (text: string) => AddWallNoteResult;
  onDeleteNote: (id: string) => void;
};

export function CardScene({ content, editing, onFieldChange, notes, onAddNote, onDeleteNote }: CardSceneProps) {
  const {
    progress,
    open,
    coverRotateY,
    coverBend,
    coverSkewY,
    spreadX,
    spreadScale,
    spreadTilt,
    spreadSettleY,
    shadowOpacity,
    edgeOpacity,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
  } = useCardMotion();

  const state = open ? 'open' : 'closed';

  return (
    <div className="card-scene">
      <span className="visually-hidden" role="status">
        {open ? 'Christmas notebook opened' : 'Christmas notebook closed'}
      </span>
      <motion.div
        className="card-spread"
        data-state={state}
        style={{
          x: spreadX,
          y: spreadSettleY,
          scale: spreadScale,
          rotateX: spreadTilt,
          willChange: 'transform',
        }}
      >
        <div className="card-frame" aria-hidden="true" />
        <motion.div
          className="card-page-shadow"
          aria-hidden="true"
          style={{ opacity: shadowOpacity }}
        />
        <div className="card-spine" />
        <PageStack progress={progress} />

        <div className="card-page card-page--right">
          <RightPage
            content={content}
            editing={editing}
            onFieldChange={onFieldChange}
            notes={notes}
            onAddNote={onAddNote}
            onDeleteNote={onDeleteNote}
          />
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
            rotateZ: coverBend,
            skewY: coverSkewY,
            transformOrigin: 'left center',
            willChange: 'transform',
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={handleKeyDown}
        >
          <div className="card-cover-face card-cover-face--front">
            <CoverFront content={content} editing={editing} onFieldChange={onFieldChange} />
            <PageCurl progress={progress} />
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
