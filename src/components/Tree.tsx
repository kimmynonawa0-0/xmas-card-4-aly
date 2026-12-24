type TreeProps = {
  className?: string;
};

export function Tree({ className = '' }: TreeProps) {
  return (
    <svg
      className={`tree ${className}`}
      viewBox="0 0 240 300"
      role="img"
      aria-label="Layered paper Christmas tree"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <path
        d="M120 8 L138 52 L102 52 Z"
        fill="var(--yellow)"
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      <path
        d="M120 46 C162 88 198 120 220 168 L20 168 C42 120 78 88 120 46 Z"
        fill="var(--green)"
        stroke="var(--ink)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      <path
        d="M120 96 C162 140 198 172 220 222 L20 222 C42 172 78 140 120 96 Z"
        fill="var(--green-deep)"
        stroke="var(--ink)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      <path
        d="M120 146 C162 190 198 222 220 272 L20 272 C42 222 78 190 120 146 Z"
        fill="var(--green)"
        stroke="var(--ink)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      <rect x="108" y="266" width="24" height="26" rx="5" fill="#8b5a37" stroke="var(--ink)" strokeWidth="2.2" />

      <circle cx="88" cy="134" r="6" fill="var(--pink)" stroke="var(--ink)" strokeWidth="1.6" />
      <circle cx="152" cy="176" r="6" fill="var(--orange)" stroke="var(--ink)" strokeWidth="1.6" />
      <circle cx="104" cy="226" r="6" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="1.6" />
      <circle cx="140" cy="250" r="6" fill="var(--lime)" stroke="var(--ink)" strokeWidth="1.6" />
    </svg>
  );
}
