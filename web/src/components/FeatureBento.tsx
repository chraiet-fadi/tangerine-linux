import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Copy,
  Cpu,
  Keyboard,
  MoveHorizontal,
  RotateCw,
  ScanText,
  Wand2,
} from "lucide-react";

export const FeatureBento: React.FC = () => {
  const [splitPos, setSplitPos] = useState(52);
  const [ocrCopied, setOcrCopied] = useState(false);
  const [scanRun, setScanRun] = useState(0);
  const [isRescanning, setIsRescanning] = useState(false);

  const ocrSampleText =
    "Invoice #2026-041 • فاتورة ضريبية رقم ٤١ • Total: €148.00";

  const copyOcr = () => {
    navigator.clipboard?.writeText(ocrSampleText).catch(() => {});
    setOcrCopied(true);
    window.setTimeout(() => setOcrCopied(false), 1800);
  };

  const triggerRescan = () => {
    setScanRun((prev) => prev + 1);
    setIsRescanning(true);
    window.setTimeout(() => setIsRescanning(false), 1200);
  };

  return (
    <section id="architecture" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-[#E65100]">
          Hardware-Dial Craft
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Designed Like a Hardware Dial
        </h2>
        <p className="mt-3 text-base text-slate-600">
          Built specifically for Linux desktops—fast X11 windowing, native OS shortcuts, and zero idle AI memory bloat.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Card 1: Keyboard-First Summoning (F9) */}
        <div className="flex flex-col justify-between rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-7">
          <div>
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00] ring-1 ring-orange-200/70">
              <Keyboard className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">
              Keyboard-First Summoning
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Copy a file in your file manager and tap <kbd className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-800">F9</kbd>. The wheel opens right under your cursor via single-instance IPC and disappears cleanly when finished.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6">
            {/* Tactile 3D Keycaps */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-16 w-20 items-center justify-center rounded-2xl border border-orange-300 bg-gradient-to-b from-[#FF8429] to-[#EA5200] text-lg font-extrabold text-white shadow-[0_6px_0_#B83B00,0_12px_20px_-4px_rgba(234,82,0,0.35)]">
                F9
              </div>
              <span className="text-[11px] font-semibold text-slate-500">Summon</span>
            </div>

            <ArrowRight className="-mt-5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />

            <div className="flex flex-col items-center gap-2">
              <div className="flex h-14 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-100 text-sm font-bold text-slate-800 shadow-[0_5px_0_#CBD5E1,0_10px_16px_-4px_rgba(15,23,42,0.1)]">
                Tab
              </div>
              <span className="text-[11px] font-semibold text-slate-500">Switch Mode</span>
            </div>

            <ArrowRight className="-mt-5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />

            <div className="flex flex-col items-center gap-2">
              <div className="flex h-14 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-100 text-sm font-bold text-slate-700 shadow-[0_5px_0_#CBD5E1,0_10px_16px_-4px_rgba(15,23,42,0.1)]">
                Esc
              </div>
              <span className="text-[11px] font-semibold text-slate-500">Dismiss</span>
            </div>
          </div>
        </div>

        {/* Card 2: Local AI Background Removal (u2netp) */}
        <div className="flex flex-col justify-between rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-7">
          <div>
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00] ring-1 ring-orange-200/70">
              <Wand2 className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">
              Local AI Background Removal
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Powered by <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">rembg</code> (<code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">u2netp</code>) on CPU. Drag the slider to preview the instant alpha PNG cutout generated offline.
            </p>
          </div>

          <div className="relative mt-6 h-52 overflow-hidden rounded-2xl border border-slate-200/90 select-none">
            {/* AFTER layer: transparent checkerboard + real rembg PNG cutout */}
            <div className="checkerboard-bg absolute inset-0 flex items-center justify-center">
              <img
                src="./banana-cutout.png"
                alt="Banana cutout with background removed"
                draggable={false}
                className="pointer-events-none mx-auto h-full w-auto max-w-full object-contain drop-shadow-[0_12px_18px_rgba(15,23,42,0.24)]"
              />
              <span className="absolute right-3 top-2.5 z-10 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 shadow-xs ring-1 ring-slate-200">
                _nobg.png
              </span>
            </div>

            {/* BEFORE layer: warm studio photograph clipped to slider */}
            <div
              className="absolute inset-0 flex items-center justify-center overflow-hidden"
              style={{
                background:
                  "linear-gradient(to bottom, #EBDDCB 0%, #DDCDB9 68%, #CBB9A5 100%)",
                clipPath: `inset(0 ${100 - splitPos}% 0 0)`,
              }}
            >
              <img
                src="./banana-original.jpg"
                alt="Original studio photograph of a yellow banana"
                draggable={false}
                className="pointer-events-none mx-auto h-full w-auto max-w-full object-contain"
              />
              <span className="absolute left-3 top-2.5 z-10 rounded-full bg-slate-900/65 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                Original JPG
              </span>
            </div>

            {/* Divider line + handle */}
            <div
              className="pointer-events-none absolute bottom-0 top-0 z-10 w-0.5 bg-white shadow-[0_0_8px_rgba(15,23,42,0.4)]"
              style={{ left: `${splitPos}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-[#FF6B00] shadow-md">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>

            <input
              type="range"
              min={8}
              max={92}
              value={splitPos}
              onChange={(e) => setSplitPos(Number(e.target.value))}
              aria-label="Background removal before and after slider"
              className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </div>

        {/* Card 3: Instant Multilingual OCR */}
        <div className="flex flex-col justify-between rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-7">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00] ring-1 ring-orange-200/70">
                <ScanText className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={triggerRescan}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-[#E64A00] cursor-pointer"
              >
                <RotateCw
                  className={`h-3 w-3 ${isRescanning ? "animate-spin text-[#FF6B00]" : ""}`}
                />
                <span>{isRescanning ? "Scanning..." : "Re-scan"}</span>
              </button>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">
              Instant Multilingual OCR
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Extracts text via Tesseract across English, Arabic, and French, writes <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">_ocr.txt</code>, and copies the result directly to your system clipboard.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {/* Scanned document with animated beam */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5">
              <div
                key={scanRun}
                className={`pointer-events-none absolute inset-x-0 top-1 h-1 bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent shadow-[0_0_14px_2px_rgba(255,107,0,0.65)] ${
                  isRescanning ? "animate-scan-rescan" : "animate-scan-beam"
                }`}
              />
              <div className="space-y-1.5 text-[11px] font-medium text-slate-600">
                <p className="font-bold text-slate-800">INVOICE #2026-041</p>
                <p dir="rtl" lang="ar" className="text-right font-sans font-semibold text-slate-700">
                  فاتورة ضريبية رقم ٤١
                </p>
                <p>Montant total : €148.00</p>
                <div className="pt-1">
                  <span className="inline-block h-1.5 w-20 rounded-full bg-slate-200" />
                </div>
              </div>
            </div>

            {/* Extracted clipboard output */}
            <div className="flex flex-col justify-between rounded-2xl border border-orange-200/80 bg-orange-50/50 p-3.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#E65100]">
                <span className="inline-flex items-center gap-1">
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  Clipboard Ready
                </span>
                <button
                  type="button"
                  onClick={copyOcr}
                  className="inline-flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer"
                >
                  {ocrCopied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  {ocrCopied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="mt-2 select-all font-sans text-[11.5px] leading-relaxed tracking-normal text-slate-700">
                <span className="font-medium">Invoice #2026-041</span>
                <span className="mx-1 text-slate-400">•</span>
                <span
                  dir="auto"
                  lang="ar"
                  className="inline-block font-sans font-semibold text-slate-800"
                >
                  فاتورة ضريبية رقم ٤١
                </span>
                <span className="mx-1 text-slate-400">•</span>
                <span className="font-medium">Total: €148.00</span>
              </p>
            </div>
          </div>
        </div>

        {/* Card 4: Zero-Idle-RAM Spawn Architecture */}
        <div className="flex flex-col justify-between rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-7">
          <div>
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00] ring-1 ring-orange-200/70">
              <Cpu className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">
              Zero-Idle-RAM <code className="text-lg text-[#FF6B00]">spawn</code> Architecture
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Heavy ONNX and OCR imports never touch the main GUI heap. Ephemeral child processes run via <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">spawn</code> and exit immediately so the Linux kernel reclaims 100% of AI RAM.
            </p>
          </div>

          <div className="mt-6 space-y-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
            {/* RAM Comparison Bars */}
            <div className="space-y-3">
              <div>
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-xs sm:text-sm font-semibold">
                  <span className="text-slate-900">TangerineLinux (Idle / Post-AI)</span>
                  <span className="font-mono text-[#E65100] shrink-0">~80 MB → ~98 MB</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[19%] rounded-full bg-gradient-to-r from-[#FF8C33] to-[#E64A00]" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-slate-500">
                  <span>Electron / Persistent AI Apps</span>
                  <span className="font-mono shrink-0">450+ MB</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[88%] rounded-full bg-slate-400" />
                </div>
              </div>
            </div>

            {/* Process Pipeline Pills */}
            <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-3 font-mono text-[10.5px] font-medium text-slate-600 sm:flex-row">
              <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1">Qt GUI (~80 MB)</span>
              <span className="text-slate-400 sm:hidden" aria-hidden="true">↓</span>
              <span className="hidden text-slate-400 sm:inline" aria-hidden="true">→</span>
              <span className="rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-[#E65100]">spawn(u2netp)</span>
              <span className="text-slate-400 sm:hidden" aria-hidden="true">↓</span>
              <span className="hidden text-slate-400 sm:inline" aria-hidden="true">→</span>
              <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700">proc.join() Reclaimed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
