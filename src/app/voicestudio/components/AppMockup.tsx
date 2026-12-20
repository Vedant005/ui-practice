const primaryCards = [
  {
    title: "Voice cloning",
    desc: "Use 5–15 seconds of clean speech.",
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    motif: "bars",
  },
  {
    title: "Design",
    desc: "Design a voice from a description.",
    accent: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    motif: "sine",
  },
  {
    title: "Dubbing",
    desc: "Translate and dub audio or video.",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    motif: "boxes",
  },
] as const;

const secondaryCards = [
  {
    title: "Stories",
    desc: "Create scenes with multiple voices.",
    accent: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  },
  {
    title: "Audiobook",
    desc: "Build audiobooks with chapters.",
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  {
    title: "Gallery",
    desc: "Hundreds of ready-made designed voices — pick one and go.",
    accent: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  },
  {
    title: "Transcribe",
    desc: "Turn recordings into text.",
    accent: "text-teal-400 bg-teal-500/10 border-teal-500/20",
  },
  {
    title: "Workflows",
    desc: "Design locally. Calls run only when you confirm.",
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
  {
    title: "Tools",
    desc: "Audio processing, format conversion, and utilities.",
    accent: "text-zinc-300 bg-white/5 border-white/10",
  },
] as const;

const savedVoices = [
  {
    initials: "RV",
    name: "Release test voice",
    color: "bg-indigo-500/20 text-indigo-300",
  },
  { initials: "T", name: "test", color: "bg-sky-500/20 text-sky-300" },
  { initials: "DV", name: "Demo Voice", color: "bg-blue-500/20 text-blue-300" },
] as const;

const avatarColors = [
  "from-amber-400 to-orange-500",
  "from-emerald-400 to-teal-600",
  "from-sky-400 to-indigo-600",
  "from-rose-400 to-pink-600",
  "from-violet-400 to-purple-600",
  "from-cyan-400 to-blue-600",
  "from-lime-400 to-emerald-600",
  "from-fuchsia-400 to-rose-600",
  "from-yellow-400 to-amber-600",
  "from-teal-400 to-cyan-600",
];

export function AppMockup() {
  return (
    <section className="relative z-10 px-4 pb-24">
      <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-[#0b0c10]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-md">
        <div className="flex min-h-[540px]">
          {/* Left App Sidebar */}
          <aside className="hidden sm:flex w-12 shrink-0 flex-col items-center justify-between border-r border-white/[0.06] bg-[#08090d] py-3">
            <div className="flex flex-col items-center gap-3">
              {/* Mini logo */}
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-rose-500/15 text-rose-400">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M3 12h2l2-5 3 10 3-8 2 5 2-2h4" />
                </svg>
              </div>
              {/* Active Voice pill */}
              <div className="flex flex-col items-center gap-1 rounded-lg bg-indigo-500/15 border border-indigo-400/25 px-1.5 py-2 text-indigo-300">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                </svg>
                <span className="text-[8px] font-medium tracking-wide [writing-mode:vertical-rl]">
                  Voice
                </span>
              </div>

              {/* Secondary sidebar icons */}
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-600 hover:bg-white/5 hover:text-zinc-300 transition-colors"
                >
                  <span className="h-3.5 w-3.5 rounded-sm border border-current opacity-60" />
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-2.5 text-zinc-600">
              <span className="h-3.5 w-3.5 rounded-full border border-current opacity-60" />
              <span className="h-3.5 w-3.5 rounded-sm border border-current opacity-60" />
            </div>
          </aside>

          {/* Main Workspace Area */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top App Toolbar */}
            <div className="flex h-10 items-center justify-between border-b border-white/[0.06] px-4 text-[11px] text-zinc-400">
              <div className="flex items-center gap-2 text-zinc-200 font-medium">
                <span className="h-3.5 w-3.5 rounded border border-white/15 bg-white/5" />
                <span>Home</span>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="hidden md:inline hover:text-zinc-200 cursor-pointer">
                  Projects
                </span>
                <span className="inline-flex items-center gap-1 text-indigo-300 hover:text-indigo-200 cursor-pointer">
                  <span>◆</span>
                  <span>Get Pro</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-zinc-400 tabular-nums">
                  <span>☆</span>
                  <span>Star</span>
                  <span className="text-zinc-500">43,638</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-zinc-400">
                  Ctrl K
                </span>
                <span className="relative h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_8px_#818cf8]" />
              </div>
            </div>

            {/* Inner Dashboard Content */}
            <div className="p-5 sm:p-7 space-y-5 text-left">
              {/* Hero Header inside App */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                    VoiceStudio.sh Open Source
                  </h2>
                  <p className="mt-1 max-w-lg text-xs text-zinc-400 leading-relaxed">
                    Your open-source, fully local alternative to ElevenLabs —
                    clone and design voices, dub videos, dictate, transcribe,
                    and create audiobooks in 646 languages.
                  </p>
                </div>

                {/* Avatar Cluster */}
                <div className="relative flex items-center justify-end shrink-0">
                  <div className="grid grid-cols-5 gap-1.5 opacity-90 [mask-image:radial-gradient(circle_at_center,black_55%,transparent_100%)]">
                    {avatarColors.map((gradient, idx) => (
                      <div
                        key={idx}
                        className={`h-7 w-7 rounded-full bg-gradient-to-br ${gradient} border border-white/20 shadow-sm`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-[10px] text-zinc-500">All</span>
                </div>
              </div>

              {/* Top 3 Feature Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {primaryCards.map((card) => (
                  <div
                    key={card.title}
                    className="group relative flex flex-col justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 min-h-[118px] hover:border-white/15 hover:bg-white/[0.035] transition-colors overflow-hidden"
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold ${card.accent}`}
                      >
                        ●
                      </span>

                      {/* Subtle decorative motif */}
                      {card.motif === "bars" && (
                        <div className="flex items-center gap-0.5 opacity-25">
                          {[3, 6, 10, 5, 12, 8, 4, 9, 6].map((h, i) => (
                            <span
                              key={i}
                              className="w-0.5 rounded-full bg-cyan-300"
                              style={{ height: `${h * 2}px` }}
                            />
                          ))}
                        </div>
                      )}
                      {card.motif === "sine" && (
                        <svg
                          viewBox="0 0 80 28"
                          className="h-7 w-20 opacity-25 text-violet-300"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path d="M2 14 Q 20 2, 40 14 T 78 14" />
                          <path d="M2 18 Q 20 6, 40 18 T 78 18" opacity="0.5" />
                        </svg>
                      )}
                      {card.motif === "boxes" && (
                        <div className="flex gap-1 opacity-25">
                          <span className="h-5 w-10 rounded border border-emerald-300/60" />
                          <span className="h-5 w-10 rounded border border-emerald-300/40 translate-y-2" />
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {card.title}
                        </div>
                        <div className="text-[11px] text-zinc-400 mt-0.5">
                          {card.desc}
                        </div>
                      </div>
                      <span className="text-xs text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition">
                        →
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* 6 Compact Tool Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {secondaryCards.map((card) => (
                  <div
                    key={card.title}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.015] p-3.5 hover:border-white/15 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-[11px] ${card.accent}`}
                      >
                        ✦
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-white">
                          {card.title}
                        </div>
                        <div className="text-[11px] text-zinc-500 leading-snug mt-0.5">
                          {card.desc}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-zinc-600 group-hover:text-zinc-300 transition">
                      →
                    </span>
                  </div>
                ))}
              </div>

              {/* Saved Voices Footer */}
              <div className="pt-2">
                <div className="mb-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-zinc-400">
                    Saved voices
                  </span>
                  <span className="text-zinc-500 hover:text-zinc-300 cursor-pointer">
                    All
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {savedVoices.map((voice) => (
                    <div
                      key={voice.name}
                      className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold ${voice.color}`}
                        >
                          {voice.initials}
                        </span>
                        <span className="text-zinc-200 font-medium">
                          {voice.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      >
                        Use voice
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
