import React, { useState } from "react";
import { Check, Copy, Terminal, Sparkles, Keyboard } from "lucide-react";
import { DISTRO_COMMANDS, DistroKey } from "../data/tangerineData";

const UV_INSTALL_CMD =
  "uv tool install git+https://github.com/chraiet-fadi/tangerine-linux.git";
const SETUP_CMD = "tangerine --setup";

const PRIMARY_KEYWORDS = new Set([
  "sudo",
  "apt",
  "dnf",
  "pacman",
  "uv",
  "tangerine",
]);

const SUB_VERBS = new Set(["update", "install", "tool"]);

const SyntaxCommand: React.FC<{ command: string }> = ({ command }) => {
  const tokens = command.split(" ");
  return (
    <>
      {tokens.map((token, idx) => {
        const suffix = idx < tokens.length - 1 ? " " : "";
        let colorClass = "text-slate-200";
        if (PRIMARY_KEYWORDS.has(token)) {
          colorClass = "text-orange-400 font-semibold";
        } else if (token.startsWith("--")) {
          colorClass = "text-sky-300";
        } else if (token.startsWith("-") || token === "&&") {
          colorClass = "text-amber-300";
        } else if (SUB_VERBS.has(token)) {
          colorClass = "text-white font-medium";
        } else if (token.startsWith("git+")) {
          colorClass = "text-orange-200/95";
        }
        return (
          <span key={`${idx}-${token}`} className={colorClass}>
            {token}
            {suffix}
          </span>
        );
      })}
    </>
  );
};

export const InstallSection: React.FC = () => {
  const [distro, setDistro] = useState<DistroKey>("ubuntu");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API fallback omitted; still show confirmation UI
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const activeDistro = DISTRO_COMMANDS[distro];

  return (
    <section
      id="install"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-slate-200/80 shadow-xs text-xs font-semibold text-[#E64A00] mb-4">
          <Terminal className="w-3.5 h-3.5" />
          3-Step Terminal Install
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Up and running in 30 seconds
        </h2>
        <p className="mt-3 text-slate-600 text-base sm:text-lg">
          Zero Electron runtime. Installed cleanly into an isolated{" "}
          <code className="font-mono text-sm px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-200">
            uv tool
          </code>{" "}
          environment with native autostart and global{" "}
          <kbd className="font-mono text-xs px-1.5 py-0.5 rounded-md bg-white border border-slate-300 shadow-2xs text-slate-800">
            F9
          </kbd>{" "}
          shortcut.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Step 1: System Dependencies with Distro Tabs */}
        <div className="rounded-[26px] bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-[0_14px_40px_rgba(15,23,42,0.06)] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#E64A00] text-white font-bold text-sm shadow-sm">
                1
              </span>
              <span className="text-xs font-medium text-slate-500">
                System Binaries
              </span>
            </div>

            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Install FFmpeg &amp; Tesseract
            </h3>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Media transcoding and offline multilingual OCR rely on native
              Linux system packages.
            </p>

            {/* Distro Selector Tabs */}
            <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/70 mb-4 w-full">
              {(Object.keys(DISTRO_COMMANDS) as DistroKey[]).map((key) => {
                const isActive = distro === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDistro(key)}
                    className={`flex-1 text-xs font-medium py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                      isActive
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {DISTRO_COMMANDS[key].label.split(" / ")[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#111827] text-slate-100 p-3.5 border border-white/10 ring-1 ring-slate-900/90 shadow-[0_12px_28px_rgba(15,23,42,0.2)]">
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
              <span className="font-medium text-slate-300">{activeDistro.label}</span>
              <button
                type="button"
                onClick={() => handleCopy("step1", activeDistro.sysCommand)}
                className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                aria-label="Copy system dependency command"
              >
                {copiedKey === "step1" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap break-normal">
              <SyntaxCommand command={activeDistro.sysCommand} />
            </pre>
          </div>
        </div>

        {/* Step 2: Install tangerine-linux via uv */}
        <div className="rounded-[26px] bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-[0_14px_40px_rgba(15,23,42,0.06)] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#E64A00] text-white font-bold text-sm shadow-sm">
                2
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
                Isolated CLI
              </span>
            </div>

            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Install TangerineLinux
            </h3>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Installs the PyQt6 wheelhouse, background removal engine, and
              desktop entry cleanly via{" "}
              <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 text-slate-800">
                uv
              </code>
              .
            </p>
          </div>

          <div className="rounded-2xl bg-[#111827] text-slate-100 p-3.5 border border-white/10 ring-1 ring-slate-900/90 shadow-[0_12px_28px_rgba(15,23,42,0.2)]">
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
              <span className="font-medium text-slate-300">bash / zsh</span>
              <button
                type="button"
                onClick={() => handleCopy("step2", UV_INSTALL_CMD)}
                className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                aria-label="Copy uv install command"
              >
                {copiedKey === "step2" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap break-normal">
              <SyntaxCommand command={UV_INSTALL_CMD} />
            </pre>
          </div>
        </div>

        {/* Step 3: Auto-configure Desktop Shortcut & Autostart */}
        <div className="rounded-[26px] bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-[0_14px_40px_rgba(15,23,42,0.06)] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#E64A00] text-white font-bold text-sm shadow-sm">
                3
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                <Keyboard className="w-3.5 h-3.5 text-[#FF6B00]" />
                Zero-Config Hook
              </span>
            </div>

            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Enable Autostart &amp; F9
            </h3>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Registers silent login autostart (
              <code className="font-mono text-xs px-1 py-0.5 rounded bg-slate-100 text-slate-800">
                --no-orb
              </code>
              ) and binds{" "}
              <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200">
                F9
              </kbd>{" "}
              on Cinnamon, GNOME, XFCE, or KDE.
            </p>
          </div>

          <div className="rounded-2xl bg-[#111827] text-slate-100 p-3.5 border border-white/10 ring-1 ring-slate-900/90 shadow-[0_12px_28px_rgba(15,23,42,0.2)]">
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
              <span className="font-medium text-slate-300">verify with tangerine --doctor</span>
              <button
                type="button"
                onClick={() => handleCopy("step3", SETUP_CMD)}
                className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                aria-label="Copy setup command"
              >
                {copiedKey === "step3" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap break-normal">
              <SyntaxCommand command={SETUP_CMD} />
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};
