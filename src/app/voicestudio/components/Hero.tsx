import { DownloadIcon } from "./Navbar";

export function Hero() {
  return (
    <section className="relative pt-28 pb-12 px-4 flex flex-col items-center text-center">
      {/* Subtle radial ambient glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-105 w-180 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.08)_0%,rgba(99,102,241,0.06)_40%,transparent_70%)] blur-2xl"
      />

      {/* News Announcement Pill */}
      <a
        href="#news"
        className="group relative mb-7 inline-flex items-center gap-3 rounded-full border border-rose-500/25 bg-linear-to-r from-rose-950/40 via-[#151118]/90 to-[#111116]/90 px-2.5 py-1.5 text-xs shadow-[0_0_24px_rgba(244,63,94,0.12)] hover:border-rose-500/40 transition-colors"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-400/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-300">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]" />
          News
        </span>
        <span className="text-left leading-tight">
          <span className="font-semibold text-white">
            Our original GitHub repo is back.
          </span>{" "}
          <span className="hidden sm:inline text-zinc-400">
            All 125K stars, right where they were.
          </span>
        </span>
        <span className="pr-1.5 font-medium text-rose-300/90 group-hover:translate-x-0.5 transition-transform">
          Read →
        </span>
      </a>

      {/* Trendshift #1 Badge with flanking hairlines */}
      <div className="relative mb-6 flex items-center justify-center gap-4">
        <div className="hidden sm:block h-px w-24 bg-gradient-to-r from-transparent to-amber-400/40" />
        <div className="inline-flex items-center gap-3 rounded-xl border border-amber-400/35 bg-amber-500/[0.06] px-4 py-2 shadow-[0_0_30px_rgba(245,158,11,0.08)]">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-amber-300/50 bg-amber-400/10 text-sm font-bold text-amber-200">
            1
          </span>
          <div className="text-left leading-tight">
            <div className="text-[9px] font-semibold uppercase tracking-[0.2em] text-amber-300/80">
              Trendshift
            </div>
            <div className="text-xs font-semibold text-amber-50">
              #1 Repository Of The Month
            </div>
          </div>
        </div>
        <div className="hidden sm:block h-px w-24 bg-gradient-to-l from-transparent to-amber-400/40" />
      </div>

      {/* Main Display Headline */}
      <h1 className="max-w-3xl text-4xl sm:text-5xl md:text-[3.5rem] font-semibold tracking-tight leading-[1.08] bg-gradient-to-b from-white via-white to-indigo-200/75 bg-clip-text text-transparent">
        Clone, design and dub
        <br />
        voices on your own machine
      </h1>

      {/* Subtitle */}
      <p className="mt-5 max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed">
        The free, open-source ElevenLabs alternative.
        <br />
        Runs locally in 646 languages, with no account.
      </p>

      {/* CTA Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#download"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-white to-indigo-100 px-6 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:brightness-95 transition"
        >
          <span>Download</span>
          <DownloadIcon className="h-4 w-4" />
        </a>

        <a
          href="#gallery"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/15">
            <svg
              viewBox="0 0 24 24"
              className="h-2.5 w-2.5 fill-current ml-0.5"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </span>
          <span>Gallery</span>
        </a>

        <a
          href="#pro"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-amber-200 via-amber-300 to-amber-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_25px_rgba(245,158,11,0.25)] hover:brightness-105 transition"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 3h12l4 6-10 13L2 9Z" />
            <path d="M11 3 8 9l4 13 4-13-3-6" />
            <path d="M2 9h20" />
          </svg>
          <span>Pro</span>
        </a>
      </div>
    </section>
  );
}
