type TreeProps = {
  className?: string;
};

export function Tree({ className = '' }: TreeProps) {
  return (
    <svg
      className={`tree ${className}`}
      viewBox="0 0 220 270"
      role="img"
      aria-label="Layered paper Christmas tree"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <path
        d="M110 16 L128 48 L92 48 Z"
        fill="var(--yellow)"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M110 42 C145 76 178 105 196 146 L24 146 C42 105 75 76 110 42 Z"
        fill="var(--green)"
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M110 90 C144 126 173 155 190 201 L30 201 C47 155 76 126 110 90 Z"
        fill="var(--green-deep)"
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M110 138 C143 172 168 198 183 246 L37 246 C52 198 77 172 110 138 Z"
        fill="var(--green)"
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="100" y="242" width="20" height="22" rx="4" fill="#8b5a37" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="82" cy="122" r="5" fill="var(--pink)" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="138" cy="160" r="5" fill="var(--orange)" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="96" cy="205" r="5" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="126" cy="226" r="5" fill="var(--lime)" stroke="var(--ink)" strokeWidth="1.4" />
    </svg>
  );
}
