interface LeafSprigProps {
  className?: string;
  color?: string;
}

// Pointed leaf shape drawn along +x from the origin (length 28)
const LEAF = 'M0 0 C 6 -8, 22 -8, 28 0 C 22 8, 6 8, 0 0 Z';

const LEAVES = [
  { x: 58, y: 134, r: -150, s: 1.1, o: 0.55 },
  { x: 58, y: 118, r: -32, s: 1.05, o: 0.6 },
  { x: 58, y: 98, r: -152, s: 1, o: 0.5 },
  { x: 59, y: 80, r: -30, s: 0.95, o: 0.6 },
  { x: 60, y: 60, r: -155, s: 0.85, o: 0.5 },
  { x: 60, y: 42, r: -28, s: 0.8, o: 0.55 },
  { x: 61, y: 26, r: -158, s: 0.65, o: 0.45 },
  { x: 62, y: 12, r: -80, s: 0.55, o: 0.5 },
];

/** Minimal olive-leaf sprig, echoing the watercolor leaves on the wedding deck. */
export default function LeafSprig({ className = '', color = '#6B7A4F' }: LeafSprigProps) {
  return (
    <svg viewBox="0 0 120 160" fill="none" aria-hidden="true" className={className}>
      <path
        d="M60 156 C 57 120, 56 80, 62 12"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
      {LEAVES.map((leaf, i) => (
        <path
          key={i}
          d={LEAF}
          fill={color}
          opacity={leaf.o}
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}
        />
      ))}
    </svg>
  );
}
