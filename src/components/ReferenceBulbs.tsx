type ReferenceBulbsProps = {
  className?: string;
};

const bulbs = [
  { x: 103, y: 500, radius: 26, color: '#8a213f' },
  { x: 193, y: 444, radius: 26, color: '#7c821e' },
  { x: 391, y: 506, radius: 28, color: '#b45215' },
  { x: 482, y: 450, radius: 28, color: '#8c9022' },
  { x: 615, y: 361, radius: 28, color: '#ba5616' },
  { x: 754, y: 384, radius: 29, color: '#b02e50' },
];

export function ReferenceBulbs({ className = '' }: ReferenceBulbsProps) {
  return (
    <svg
      className={`reference-bulbs ${className}`}
      viewBox="0 0 960 1280"
      role="img"
      aria-label="Hanging Christmas bulbs matching the reference cover"
      preserveAspectRatio="xMidYMid slice"
    >
      {bulbs.map((bulb) => {
        const capTop = bulb.y - bulb.radius - 12;

        return (
          <g key={`${bulb.x}-${bulb.y}`}>
            <line
              x1={bulb.x}
              y1={0}
              x2={bulb.x}
              y2={capTop}
              stroke="var(--ink)"
              strokeWidth={5}
              strokeLinecap="round"
            />

            <rect
              x={bulb.x - 9}
              y={capTop}
              width={18}
              height={11}
              rx={4}
              fill="#d9d9d9"
              stroke="var(--ink)"
              strokeWidth={3}
            />

            <circle
              cx={bulb.x}
              cy={bulb.y}
              r={bulb.radius}
              fill={bulb.color}
              stroke="var(--ink)"
              strokeWidth={4}
            />

            <circle
              cx={bulb.x - bulb.radius * 0.32}
              cy={bulb.y - bulb.radius * 0.35}
              r={bulb.radius * 0.2}
              fill="rgba(255,255,255,0.65)"
            />
          </g>
        );
      })}
    </svg>
  );
}
