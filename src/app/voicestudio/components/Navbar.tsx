import Link from "next/link";

export function Navbar() {
  return (
    <header className="fixed top-4 inset-x-0 z-50 flex items-center justify-center px-4 pointer-events-none">
      {/* Main floating pill */}
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center gap-2 sm:gap-6 rounded-full border border-white/10 bg-[#111116]/85 px-3 py-1.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
      >
        {/* Brand */}
        <Link
          href="/voicestudio"
          className="flex items-center gap-2.5 pl-1 pr-2 text-sm font-semibold tracking-tight text-white"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-br from-rose-500/20 via-fuchsia-500/20 to-indigo-500/20 border border-white/15 shadow-inner">
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 text-rose-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12h2l2-5 3 10 3-8 2 5 2-2h4" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-rose-400 shadow-[0_0_6px_#fb7185]" />
          </span>
          <span>VoiceStudio</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-5 text-[13px] font-medium text-zinc-400">
          <a href="#pro" className="hover:text-white transition-colors">
            Pro
          </a>
          <a
            href="#cloud"
            className="text-white font-semibold hover:text-white transition-colors"
          >
            Cloud
          </a>
          <button
            type="button"
            className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
          >
            <span>Features</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>
          <a href="#voices" className="hover:text-white transition-colors">
            Voices
          </a>
          <a href="#models" className="hover:text-white transition-colors">
            Models
          </a>
          <button
            type="button"
            className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
          >
            <span>Docs</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 pl-1">
          <a
            href="#discord"
            aria-label="Discord"
            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.06 0 0 0-.031-.028z" />
            </svg>
          </a>

          <a
            href="#github"
            className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-current text-zinc-300"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            <span className="tabular-nums">126.3K</span>
          </a>

          <a
            href="#download"
            className="flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-zinc-950 shadow-sm hover:bg-zinc-200 transition-colors"
          >
            <span>Download</span>
            <DownloadIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>

      {/* Top-right language icon */}
      <button
        type="button"
        aria-label="Change language"
        className="pointer-events-auto absolute right-5 hidden lg:flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="m5 8 6 6" />
          <path d="m4 14 6-6 2-3" />
          <path d="M2 5h12" />
          <path d="M7 2h1" />
          <path d="m22 22-5-10-5 10" />
          <path d="M14 18h6" />
        </svg>
      </button>
    </header>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}
