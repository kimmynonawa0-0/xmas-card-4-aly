type OrnamentRowProps = {
  variant?: 'cover' | 'garland';
  className?: string;
};

const ornamentColors = [
  'var(--pink)',
  'var(--lime)',
  'var(--orange)',
  'var(--pink)',
  'var(--yellow)',
  'var(--lime)',
];

export function OrnamentRow({ variant = 'cover', className = '' }: OrnamentRowProps) {
  const isGarland = variant === 'garland';
  const viewBox = isGarland ? '0 0 260 74' : '0 0 300 118';
  const scale = isGarland ? 0.72 : 1;

  return (
    <svg
      className={`ornament-row ${className}`}
      viewBox={viewBox}
      role="img"
      aria-label="Hanging Christmas ornaments"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      {isGarland ? (
        <path
          d="M8 12 C70 44 190 44 252 12"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <line
          x1="10"
          y1="10"
          x2="290"
          y2="10"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}

      {ornamentColors.map((color, index) => {
        const x = isGarland ? 30 + index * 40 : 28 + index * 48;
        const topY = isGarland ? 24 + Math.sin(index / 5) * 6 : 10;
        const stringLength = isGarland ? 18 + (index % 3) * 5 : 36 + (index % 3) * 10;
        const cy = topY + stringLength + 10 * scale;
        const radius = isGarland ? 8 : 13;

        return (
          <g key={`${color}-${index}`}>
            <line
              x1={x}
              y1={topY}
              x2={x}
              y2={cy - radius - 3}
              stroke="var(--ink)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <rect
              x={x - 4}
              y={cy - radius - 5}
              width="8"
              height="7"
              rx="2"
              fill="#d9d9d9"
              stroke="var(--ink)"
              strokeWidth="1.2"
            />
            <circle
              cx={x}
              cy={cy}
              r={radius}
              fill={color}
              stroke="var(--ink)"
              strokeWidth="2"
            />
            <circle cx={x - radius * 0.35} cy={cy - radius * 0.38} r={radius * 0.22} fill="rgba(255,255,255,0.65)" />
          </g>
        );
      })}
    </svg>
  );
}
