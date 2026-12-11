/**
 * A graduated bezel: 60 minute ticks, longer every five. The scanner's ring.
 * Purely decorative — hidden from assistive technology.
 */
export function BezelRing({
  className = "",
  numerals = false,
  tone = "light",
}: {
  className?: string;
  numerals?: boolean;
  tone?: "light" | "dark";
}) {
  const stroke = tone === "light" ? "rgba(247,247,245,0.55)" : "rgba(0,35,102,0.45)";
  const strong = tone === "light" ? "#d2c09c" : "#002366";
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="98.5" fill="none" stroke={stroke} strokeWidth="0.3" />
      {Array.from({ length: 60 }, (_, i) => {
        const major = i % 5 === 0;
        const len = major ? 5 : 2.4;
        return (
          <line
            key={i}
            x1="100"
            y1={2.5}
            x2="100"
            y2={2.5 + len}
            stroke={i === 0 ? strong : stroke}
            strokeWidth={major ? 0.55 : 0.3}
            transform={`rotate(${i * 6} 100 100)`}
          />
        );
      })}
      {numerals &&
        [15, 30, 45, 60].map((n) => {
          const a = ((n % 60) * 6 - 90) * (Math.PI / 180);
          const r = 85;
          return (
            <text
              key={n}
              x={100 + r * Math.cos(a)}
              y={100 + r * Math.sin(a) + 1.6}
              textAnchor="middle"
              fontSize="4.2"
              letterSpacing="0.3"
              fill={stroke}
              fontFamily="var(--font-archivo), sans-serif"
            >
              {n}
            </text>
          );
        })}
    </svg>
  );
}
