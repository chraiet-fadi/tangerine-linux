import React from "react";
import { Terminal } from "lucide-react";
import { TangerineLogo } from "./TangerineLogo";

const GitHubMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.14 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <a href="#" className="flex min-w-0 items-center gap-2 group sm:gap-2.5">
          <div className="shrink-0 rounded-xl p-0.5 shadow-sm ring-1 ring-orange-500/20 transition-transform duration-200 group-hover:scale-105">
            <TangerineLogo size={32} />
          </div>
          <span className="whitespace-nowrap text-sm font-bold tracking-tight text-slate-900 sm:text-base">
            TangerineLinux
          </span>
          <span className="hidden rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-[#E65100] sm:inline-flex">
            v0.1.0
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <a href="#demo" className="transition-colors hover:text-slate-900">
            Interactive Demo
          </a>
          <a href="#formats" className="transition-colors hover:text-slate-900">
            Formats &amp; Actions
          </a>
          <a href="#architecture" className="transition-colors hover:text-slate-900">
            Architecture
          </a>
          <a href="#install" className="transition-colors hover:text-slate-900">
            Install
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href="https://github.com/chraiet-fadi/tangerine-linux"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Repository"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-50 sm:px-3"
          >
            <GitHubMark className="h-4 w-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href="#install"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-b from-[#FF7B1C] to-[#E64A00] px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-orange-500/25 transition hover:brightness-105 active:scale-[0.98] sm:px-3.5"
          >
            <Terminal className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">Install</span>
            <span className="hidden sm:inline">Install via Terminal</span>
          </a>
        </div>
      </div>
    </header>
  );
};
