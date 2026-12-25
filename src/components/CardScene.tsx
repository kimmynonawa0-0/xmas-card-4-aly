import { motion } from 'motion/react';
import type { CardContent } from '../lib/content';
import type { AddWallNoteResult, WallNote } from '../lib/wall';
import { CoverBack } from './CoverBack';
import { CoverFront } from './CoverFront';
import { FreedomWallPage } from './FreedomWallPage';
import { PageCurl } from './PageCurl';
import { PageStack } from './PageStack';
import { PageTurnBackFace } from './PageTurnBackFace';
import { PageTurnLeaf } from './PageTurnLeaf';
import { RightPage } from './RightPage';
import { useCardMotion } from '../hooks/useCardMotion';
import { usePageTurn } from '../hooks/usePageTurn';

type CardSceneProps = {
  content: CardContent;
  editing: boolean;
  onFieldChange: (field: keyof CardContent, value: string) => void;
  notes: WallNote[];
  onAddNote: (name: string, text: string) => Promise<AddWallNoteResult>;
};

export function CardScene({
  content,
  editing,
  onFieldChange,
  notes,
  onAddNote,
}: CardSceneProps) {
  const {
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
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
  } = useCardMotion();

  const pageTurn = usePageTurn();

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
          <div
            className="card-page__wall-layer"
            aria-hidden={!open || !pageTurn.turned}
            inert={!open || !pageTurn.turned}
          >
            <FreedomWallPage
              title={content.wallTitle}
              notes={notes}
              onAddNote={onAddNote}
              onTurnBack={() => pageTurn.turnTo(false)}
            />
          </div>

          <PageTurnLeaf
            open={open}
            turned={pageTurn.turned}
            front={
              <RightPage
                content={content}
                editing={editing}
                onFieldChange={onFieldChange}
                onTurnToWall={() => pageTurn.turnTo(true)}
              />
            }
            back={<PageTurnBackFace onTurnBack={() => pageTurn.turnTo(false)} />}
            rotateY={pageTurn.rotateY}
            bend={pageTurn.bend}
            shadowOpacity={pageTurn.shadowOpacity}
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
          <motion.div
            className="card-cover-face card-cover-face--front"
            style={{ visibility: coverFrontVisibility }}
          >
            <CoverFront content={content} editing={editing} onFieldChange={onFieldChange} />
            <PageCurl progress={progress} />
            <motion.div className="card-edge-handle" style={{ opacity: edgeOpacity }} aria-hidden="true">
              <span className="card-edge-handle__icon">↤</span>
            </motion.div>
          </motion.div>
          <motion.div
            className="card-cover-face card-cover-face--back"
            style={{ visibility: coverBackVisibility }}
          >
            <CoverBack />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
