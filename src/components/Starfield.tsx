/**
 * A faint field of twinkling stars, plus an occasional shooting star.
 * Sits inside BackgroundGlow, behind everything.
 * ✏️ Tune STAR_COUNT for more/fewer stars; set SHOOTING_STARS to false to turn them off.
 */

const STAR_COUNT = 70;
const SHOOTING_STARS = true;

// Small seeded random generator so the stars land in the same places on every visit.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const rand = seeded(26);
const tints = ["var(--color-foreground)", "var(--color-accent)", "#8a86c8", "var(--color-foreground)"];

const stars = Array.from({ length: STAR_COUNT }, (_, i) => {
  const size = rand() < 0.85 ? 1 + rand() * 1.2 : 2.2 + rand() * 1.2; // a few brighter ones
  return {
    id: i,
    top: rand() * 100,
    left: rand() * 100,
    size,
    color: tints[Math.floor(rand() * tints.length)],
    opacity: 0.26 + rand() * 0.36,
    duration: 3 + rand() * 5,
    delay: -rand() * 8,
    sparkle: size > 2.2,
  };
});

export default function Starfield() {
  return (
    <div aria-hidden className="absolute inset-0">
      {stars.map((s) => (
        <span
          key={s.id}
          className="star absolute rounded-full"
          style={
            {
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              background: s.color,
              boxShadow: s.sparkle ? `0 0 6px 1px ${s.color}` : undefined,
              "--star-opacity": s.opacity,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}

      {SHOOTING_STARS && (
        <>
          <span className="shooting-star" style={{ top: "14%", left: "58%", animationDelay: "4s" }} />
          <span className="shooting-star" style={{ top: "46%", left: "84%", animationDelay: "15s" }} />
        </>
      )}
    </div>
  );
}
