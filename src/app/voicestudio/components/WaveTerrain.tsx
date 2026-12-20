export function WaveTerrain() {
  // Generates 18 layered organic contour wave lines for the dark perspective backdrop
  const rows = Array.from({ length: 18 }, (_, i) => {
    const y = 30 + i * 26;
    const amp = 8 + (i % 4) * 3;
    const phase = i * 35;
    const opacity = Math.min(0.28, 0.04 + i * 0.014);
    const d = [
      `M -40 ${y}`,
      `C 180 ${y - amp}, 320 ${y + amp}, 520 ${y - (i % 2 === 0 ? amp : -amp * 0.7)}`,
      `S 860 ${y + amp}, 1060 ${y - amp * 0.8}`,
      `S 1340 ${y + amp * 0.6}, 1480 ${y}`,
    ].join(" ");

    return { y, opacity, d, phase };
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[420px] h-[640px] overflow-hidden opacity-80"
    >
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="wave-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#07070b" stopOpacity="1" />
            <stop offset="25%" stopColor="#07070b" stopOpacity="0" />
            <stop offset="80%" stopColor="#07070b" stopOpacity="0" />
            <stop offset="100%" stopColor="#07070b" stopOpacity="1" />
          </linearGradient>
        </defs>
        {rows.map((row, idx) => (
          <path
            key={idx}
            d={row.d}
            fill="none"
            stroke={`rgba(165, 180, 252, ${row.opacity})`}
            strokeWidth="1"
          />
        ))}
        <rect width="1440" height="520" fill="url(#wave-fade)" />
      </svg>
    </div>
  );
}
