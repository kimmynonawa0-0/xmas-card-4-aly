type NotebookDoodlesProps = {
  variant: 'cover' | 'left' | 'right';
};

export function NotebookDoodles({ variant }: NotebookDoodlesProps) {
  return (
    <div className={`notebook-doodles notebook-doodles--${variant}`} aria-hidden="true">
      <span className="notebook-doodles__star">
        <svg viewBox="0 0 32 32">
          <path
            d="M16 4l4 8.5 9.5 1.2-7 6.7 1.8 9.6L16 25.8 8.7 30l1.8-9.6-7-6.7L13 12.5z"
            fill="var(--yellow)"
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="notebook-doodles__heart">
        <svg viewBox="0 0 32 28">
          <path
            d="M16 26S3 17.5 3 10.5C3 5.8 6.8 2 11.5 2c2.7 0 5 1.4 6.5 3.7C19.5 3.4 21.8 2 24.5 2 29.2 2 32 5.8 32 10.5 32 17.5 16 26 16 26z"
            fill="var(--pink)"
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="notebook-doodles__snowflake">
        <svg viewBox="0 0 32 32">
          <path
            d="M16 3v26M5 9l22 14M27 9L5 23"
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M11 6l5 3 5-3M11 26l5-3 5 3"
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="notebook-doodles__sparkle">
        <svg viewBox="0 0 32 32">
          <path
            d="M16 4l2.5 8.5L27 15l-8.5 2.5L16 26l-2.5-8.5L5 15l8.5-2.5z"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
}
