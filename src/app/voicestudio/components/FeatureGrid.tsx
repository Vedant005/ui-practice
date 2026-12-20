const features = [
  {
    num: "01",
    title: "Clone a voice from a short clip",
    visual: "dual-wave",
  },
  {
    num: "02",
    title: "Design a voice from a sentence",
    visual: "radial-orb",
  },
  {
    num: "03",
    title: "Dub any video",
    badge: "Batch in Pro",
    visual: "split-wave",
  },
  {
    num: "04",
    title: "Dictate into text",
    visual: "dictate",
  },
  {
    num: "05",
    title: "Narrate a whole book",
    visual: "narrate",
  },
  {
    num: "06",
    title: "Transcribe audio and video",
    visual: "transcribe",
  },
] as const;

export function FeatureGrid() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 pb-28">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((item) => (
          <article
            key={item.num}
            className="group relative flex min-h-[265px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c11] p-6 hover:border-white/20 transition-colors"
          >
            {/* Top row: number + optional Pro badge */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs text-zinc-500">{item.num}</span>
              {"badge" in item && item.badge && (
                <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-200">
                  {item.badge}
                </span>
              )}
            </div>

            {/* Center Visual */}
            <div className="my-4 flex h-32 items-center justify-center">
              <CardVisual type={item.visual} />
            </div>

            {/* Bottom row: title + diagonal arrow */}
            <div className="relative z-10 flex items-end justify-between gap-4">
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white leading-snug max-w-[85%]">
                {item.title}
              </h3>
              <span className="text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                ↗
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CardVisual({ type }: { type: (typeof features)[number]["visual"] }) {
  if (type === "dual-wave") {
    const heights = [18, 32, 48, 28, 54, 40, 22, 60, 44, 26, 52, 36, 20, 46, 58, 34, 24, 50, 38, 22];
    return (
      <div className="flex flex-col gap-3 w-full items-center opacity-85">
        {[0, 1].map((row) => (
          <div key={row} className="flex items-center justify-center gap-1.5 h-12">
            {heights.map((h, i) => (
              <span
                key={i}
                className="w-1 rounded-full bg-gradient-to-b from-indigo-300 via-white to-indigo-400/60"
                style={{ height: `${Math.max(8, h * (row === 0 ? 0.85 : 0.7))}%` }}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (type === "radial-orb") {
    return (
      <div className="relative flex h-28 w-28 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-indigo-300/30 border-dashed animate-[spin_24s_linear_infinite]" />
        <div className="absolute inset-2 rounded-full border border-indigo-200/40" />
        <div className="h-14 w-14 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.85)_0%,rgba(165,180,252,0.25)_55%,transparent_75%)] shadow-[0_0_30px_rgba(165,180,252,0.35)]" />
      </div>
    );
  }

  if (type === "split-wave") {
    const bars = [20, 45, 70, 35, 85, 50, 30, 65, 90, 40];
    return (
      <div className="flex items-center justify-between w-full gap-3 px-2">
        <div className="flex items-center gap-1 h-12">
          {bars.map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-gradient-to-b from-white to-indigo-400/70"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex flex-col gap-2.5 flex-1">
          {[0.9, 0.75, 0.6].map((op, r) => (
            <div key={r} className="flex items-center gap-1 h-5" style={{ opacity: op }}>
              {bars.map((h, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full bg-indigo-200/80"
                  style={{ height: `${Math.max(25, h * 0.8)}%` }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "dictate") {
    const bars = [24, 52, 84, 42, 68, 92, 48, 30, 74, 40];
    return (
      <div className="flex items-center justify-between gap-4 w-full px-2">
        <div className="flex items-center gap-1 h-16">
          {bars.map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-gradient-to-b from-white to-indigo-400/70"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex gap-1.5">
            <span className="h-2 w-10 rounded-full bg-zinc-400/60" />
            <span className="h-2 w-14 rounded-full bg-zinc-400/60" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-2 w-16 rounded-full bg-zinc-300/70" />
            <span className="h-2 w-8 rounded-full bg-zinc-400/50" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-12 rounded-full bg-white/80" />
            <span className="h-3.5 w-0.5 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "narrate") {
    return (
      <div className="w-full space-y-2 px-2">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex gap-1.5 opacity-35">
            <span className="h-2 w-14 rounded-full bg-zinc-400" />
            <span className="h-2 w-20 rounded-full bg-zinc-400" />
            <span className="h-2 w-12 rounded-full bg-zinc-400" />
            <span className="h-2 flex-1 rounded-full bg-zinc-500" />
          </div>
        ))}
        {/* Scrubber waveform */}
        <div className="relative mt-2 flex items-center gap-1 rounded-full bg-white/[0.04] px-3 py-2">
          {[25, 55, 85, 45, 95, 65, 35, 70, 30].map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-gradient-to-b from-white to-indigo-400"
              style={{ height: `${Math.max(8, h * 0.28)}px` }}
            />
          ))}
          <span className="ml-2 h-1.5 flex-1 rounded-full bg-white/10" />
        </div>
      </div>
    );
  }

  // transcribe
  const bars = [20, 48, 72, 36, 86, 56, 28, 66, 92, 42, 68, 30, 76, 50, 26];
  return (
    <div className="w-full space-y-4 px-2">
      <div className="flex items-center justify-center gap-1 h-12">
        {bars.map((h, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-gradient-to-b from-white to-indigo-400/70"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="space-y-2 opacity-30">
        <div className="flex gap-1.5">
          <span className="h-2 w-16 rounded-full bg-zinc-400" />
          <span className="h-2 w-24 rounded-full bg-zinc-400" />
          <span className="h-2 flex-1 rounded-full bg-zinc-500" />
        </div>
        <div className="flex gap-1.5">
          <span className="h-2 w-20 rounded-full bg-zinc-400" />
          <span className="h-2 w-14 rounded-full bg-zinc-400" />
          <span className="h-2 flex-1 rounded-full bg-zinc-500" />
        </div>
      </div>
    </div>
  );
}
