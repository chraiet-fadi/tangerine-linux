import React, { useState } from "react";
import { ArrowDown, Check, Copy, Terminal } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { RadialWheelDemo } from "./components/RadialWheelDemo";
import { FeatureBento } from "./components/FeatureBento";
import { FormatsExplorer } from "./components/FormatsExplorer";
import { InstallSection } from "./components/InstallSection";
import { Footer } from "./components/Footer";

const HERO_INSTALL_CMD =
  "uv tool install git+https://github.com/chraiet-fadi/tangerine-linux.git";

export const App: React.FC = () => {
  const [copiedHero, setCopiedHero] = useState(false);

  const handleCopyHero = async () => {
    try {
      await navigator.clipboard.writeText(HERO_INSTALL_CMD);
    } catch {
      // Fallback confirmation state even if clipboard permission denied
    }
    setCopiedHero(true);
    window.setTimeout(() => setCopiedHero(false), 1800);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-orange-200 selection:text-slate-900 relative overflow-x-hidden">
      {/* Subtle Porcelain Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[900px] h-[440px] rounded-full bg-gradient-to-br from-orange-200/35 via-amber-100/25 to-sky-100/20 blur-3xl"
      />

      <Navbar />

      <main className="relative z-10">
        {/* Hero + Live Playable Radial Wheel Demo */}
        <section
          id="demo"
          className="pt-24 pb-20 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center lg:items-center">
            {/* Left Copy & Terminal Pill */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-700">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#E64A00]" />
                100% Offline • Native Linux X11 • ~80 MB RAM
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.08]">
                Convert &amp; act on files at the speed of a keystroke.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Select any image, audio track, video, or PDF on your Linux
                desktop, hit{" "}
                <kbd className="font-mono text-xs px-1.5 py-0.5 rounded-md bg-white border border-slate-300 shadow-2xs text-slate-800">
                  F9
                </kbd>{" "}
                or drop onto the floating citrus orb, and flick your cursor.
                Zero cloud uploads, zero Electron bloat.
              </p>

              {/* Copyable Dark Frosted-Slate Terminal Pill (zero ellipsis cutoff, horizontal scroll) */}
              <div className="space-y-3 pt-1">
                <div className="w-full rounded-2xl bg-[#111827] text-slate-100 px-3.5 py-3 border border-white/10 ring-1 ring-slate-900/90 shadow-[0_16px_38px_rgba(15,23,42,0.2)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <Terminal className="w-4 h-4 text-[#FF6B00] shrink-0" />
                    <div className="min-w-0 flex-1 overflow-x-auto terminal-scroll pb-0.5">
                      <code className="font-mono text-xs sm:text-[13px] whitespace-pre block select-all">
                        <span className="text-orange-400 font-semibold">uv</span>{" "}
                        <span className="text-white font-medium">tool install</span>{" "}
                        <span className="text-orange-200/95">
                          git+https://github.com/chraiet-fadi/tangerine-linux.git
                        </span>
                      </code>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyHero}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium shrink-0 transition-colors cursor-pointer"
                    aria-label="Copy uv tool install command"
                  >
                    {copiedHero ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-300" />
                        <span className="text-slate-200">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#install"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#FF7A1A] to-[#E64A00] text-white text-sm font-semibold shadow-[0_8px_20px_rgba(255,107,0,0.28)] hover:brightness-105 transition-all"
                  >
                    View Setup Guide
                    <ArrowDown className="w-4 h-4" />
                  </a>
                  <span className="text-xs text-slate-500">
                    Try the interactive wheel mockup →
                  </span>
                </div>

                {/* Understated Local Engine Strip */}
                <p className="pt-2 text-xs font-medium tracking-tight text-slate-500">
                  Powered locally by{" "}
                  <span className="text-slate-700">Pillow</span>
                  {" • "}
                  <span className="text-slate-700">FFmpeg</span>
                  {" • "}
                  <span className="text-slate-700">pypdf</span>
                  {" • "}
                  <span className="text-slate-700">Tesseract</span>
                  {" • "}
                  <span className="text-slate-700">rembg</span>
                </p>
              </div>
            </div>

            {/* Right Interactive Linux Desktop + Radial Wheel Demo */}
            <div className="lg:col-span-7">
              <RadialWheelDemo />
            </div>
          </div>
        </section>

        <FeatureBento />
        <FormatsExplorer />
        <InstallSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
