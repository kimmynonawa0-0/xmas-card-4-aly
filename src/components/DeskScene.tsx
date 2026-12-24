type DeskSceneProps = {
  children?: React.ReactNode;
};

export function DeskScene({ children }: DeskSceneProps) {
  return (
    <div className="desk-scene" aria-hidden="true">
      <div className="desk-scene__paper" />
      <div className="desk-scene__board" />

      <div className="desk-sticker desk-sticker--star">
        <svg viewBox="0 0 64 64" role="img" aria-label="Star sticker">
          <path
            d="M32 7l7.8 17.8L59 27.3 45.2 40.5l3.5 19.2L32 50.5 15.3 59.7l3.5-19.2L5 27.3l19.2-2.5z"
            fill="var(--yellow)"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M27 20c3-3 8-3 11 0"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      </div>

      <div className="desk-sticker desk-sticker--ornament">
        <svg viewBox="0 0 48 72" role="img" aria-label="Ornament sticker">
          <rect x="18" y="7" width="12" height="9" rx="3" fill="#d9d9d9" stroke="var(--ink)" strokeWidth="2" />
          <path d="M24 4v3" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="42" r="20" fill="var(--pink)" stroke="var(--ink)" strokeWidth="2" />
          <path d="M14 32c5-7 15-7 20 0" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>

      <div className="desk-sticker desk-sticker--candy">
        <svg viewBox="0 0 80 38" role="img" aria-label="Candy cane sticker">
          <path
            d="M22 34V14a12 12 0 0 1 23 0v4"
            fill="none"
            stroke="var(--paper)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M22 34V14a12 12 0 0 1 23 0v4"
            fill="none"
            stroke="var(--orange)"
            strokeWidth="13"
            strokeLinecap="round"
            strokeDasharray="8 10"
          />
          <path
            d="M22 34V14a12 12 0 0 1 23 0v4"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="desk-sticker desk-sticker--heart">
        <svg viewBox="0 0 56 48" role="img" aria-label="Heart sticker">
          <path
            d="M28 43S5 28.8 5 17.8C5 11 10.4 6 17 6c4.3 0 8.1 2.4 11 6.4C30.9 8.4 34.7 6 39 6c6.6 0 12 5 12 11.8C51 28.8 28 43 28 43z"
            fill="var(--lime)"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="desk-tape desk-tape--top-left" />
      <div className="desk-tape desk-tape--top-right" />
      <div className="desk-tape desk-tape--bottom-left" />
      <div className="desk-tape desk-tape--bottom-right" />

      {children}
    </div>
  );
}
