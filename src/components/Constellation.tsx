/**
 * A small constellation that draws itself in, line by line —
 * a quiet picture of "connecting people and ideas".
 * Used behind the hero headline. Purely decorative.
 */

// Points (x, y) in a 400 × 260 box, and which points connect.
const points: [number, number][] = [
  [30, 190], [95, 120], [160, 150], [215, 70], [290, 105], [350, 40], [330, 190], [250, 215],
];
const links: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [7, 2],
];

export default function Constellation({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 260" className={`constellation pointer-events-none ${className}`}>
      {links.map(([a, b], i) => {
        const [x1, y1] = points[a];
        const [x2, y2] = points[b];
        const len = Math.hypot(x2 - x1, y2 - y1);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className="constellation-line"
            style={
              {
                strokeDasharray: len,
                strokeDashoffset: len,
                animationDelay: `${0.6 + i * 0.35}s`,
              } as React.CSSProperties
            }
          />
        );
      })}
      {points.map(([x, y], i) => (
        <g key={i} className="constellation-node" style={{ animationDelay: `${0.4 + i * 0.3}s` }}>
          <circle cx={x} cy={y} r={i === 3 || i === 5 ? 3.2 : 2.2} />
          <circle cx={x} cy={y} r={9} className="constellation-halo" style={{ animationDelay: `${2 + i * 0.7}s` }} />
        </g>
      ))}
    </svg>
  );
}
