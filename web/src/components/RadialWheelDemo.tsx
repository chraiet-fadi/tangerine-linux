import React, { useEffect, useRef, useState } from "react";
import {
  Bell,
  FileAudio,
  FileImage,
  FileText,
  FolderOpen,
  Sparkles,
} from "lucide-react";
import {
  getSimulatedOutput,
  SAMPLE_FILES,
  SampleFile,
  WheelMode,
} from "../data/tangerineData";
import { TangerineLogo } from "./TangerineLogo";

const WHEEL_SIZE = 320;
const CX = 160;
const CY = 160;
const SLICE_IN = 64;
const SLICE_OUT = 132;
const HUB_R = 54;
const SWEEP_DEG = 56;
const FILLET = 6;

function buildRoundedPetalPath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  midDeg: number,
  sweepDeg: number,
  fillet: number
): string {
  const half = sweepDeg / 2;
  const tS = midDeg - half;
  const tE = midDeg + half;
  const dOut = (fillet / rOut) * (180 / Math.PI);
  const dIn = (fillet / rIn) * (180 / Math.PI);

  const pt = (r: number, deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return [
      (cx + r * Math.cos(rad)).toFixed(2),
      (cy - r * Math.sin(rad)).toFixed(2),
    ];
  };

  const [p2x, p2y] = pt(rOut - fillet, tS);
  const [v2x, v2y] = pt(rOut, tS);
  const [p2ax, p2ay] = pt(rOut, tS + dOut);
  const [p3ax, p3ay] = pt(rOut, tE - dOut);
  const [v3x, v3y] = pt(rOut, tE);
  const [p3x, p3y] = pt(rOut - fillet, tE);
  const [p4x, p4y] = pt(rIn + fillet, tE);
  const [v4x, v4y] = pt(rIn, tE);
  const [p4ax, p4ay] = pt(rIn, tE - dIn);
  const [p1ax, p1ay] = pt(rIn, tS + dIn);
  const [v1x, v1y] = pt(rIn, tS);
  const [p1x, p1y] = pt(rIn + fillet, tS);

  return [
    `M ${p2x} ${p2y}`,
    `Q ${v2x} ${v2y} ${p2ax} ${p2ay}`,
    `A ${rOut} ${rOut} 0 0 0 ${p3ax} ${p3ay}`,
    `Q ${v3x} ${v3y} ${p3x} ${p3y}`,
    `L ${p4x} ${p4y}`,
    `Q ${v4x} ${v4y} ${p4ax} ${p4ay}`,
    `A ${rIn} ${rIn} 0 0 1 ${p1ax} ${p1ay}`,
    `Q ${v1x} ${v1y} ${p1x} ${p1y}`,
    "Z",
  ].join(" ");
}

const SliceGlyph: React.FC<{ label: string; color: string }> = ({ label, color }) => {
  const strokeProps = {
    stroke: color,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  if (label === "Remove BG") {
    return (
      <g>
        <line x1="-5.5" y1="5.5" x2="2.5" y2="-2.5" {...strokeProps} />
        <path
          d="M 3.5 -6.5 L 4.4 -4.4 L 6.5 -3.5 L 4.4 -2.6 L 3.5 -0.5 L 2.6 -2.6 L 0.5 -3.5 L 2.6 -4.4 Z"
          fill={color}
          stroke={color}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <line x1="-4" y1="-4.5" x2="-4" y2="-1.5" {...strokeProps} />
        <line x1="-5.5" y1="-3" x2="-2.5" y2="-3" {...strokeProps} />
      </g>
    );
  }
  if (label === "OCR Text") {
    return (
      <g {...strokeProps}>
        <path d="M -6 -3 V -5.5 H -3.2 M 6 -3 V -5.5 H 3.2 M -6 3 V 5.5 H -3.2 M 6 3 V 5.5 H 3.2" />
        <line x1="-3.5" y1="-2.2" x2="3.5" y2="-2.2" />
        <line x1="-3.5" y1="0.2" x2="3.5" y2="0.2" />
        <line x1="-3.5" y1="2.6" x2="1.5" y2="2.6" />
      </g>
    );
  }
  if (label.startsWith("Compress")) {
    return (
      <g {...strokeProps}>
        <line x1="-6.5" y1="0" x2="-2" y2="0" />
        <path d="M -4.2 -2.6 L -1.8 0 L -4.2 2.6" />
        <line x1="6.5" y1="0" x2="2" y2="0" />
        <path d="M 4.2 -2.6 L 1.8 0 L 4.2 2.6" />
        <line x1="0" y1="-5.8" x2="0" y2="5.8" />
      </g>
    );
  }
  if (label === "Collage" || label === "ICO") {
    return (
      <g {...strokeProps}>
        <rect x="-5.5" y="-5.5" width="4.4" height="4.4" rx="1" />
        <rect x="1.1" y="-5.5" width="4.4" height="4.4" rx="1" />
        <rect x="-5.5" y="1.1" width="4.4" height="4.4" rx="1" />
        <rect x="1.1" y="1.1" width="4.4" height="4.4" rx="1" />
      </g>
    );
  }
  if (label === "To PDF" || label === "Merge PDFs") {
    return (
      <g {...strokeProps}>
        <rect x="-5.5" y="-5.8" width="8" height="10" rx="1.2" />
        <path d="M -2.2 -6 V -7 H 5.2 V 3.5 H 2.5" />
        <line x1="-3.4" y1="-1.5" x2="0.4" y2="-1.5" />
        <line x1="-3.4" y1="1.4" x2="0.4" y2="1.4" />
      </g>
    );
  }
  if (label === "Strip EXIF" || label === "Strip Metadata") {
    return (
      <g {...strokeProps}>
        <path d="M 0 -6.4 L 5 -4.4 V 0.2 Q 5 4.4 0 6.4 Q -5 4.4 -5 0.2 V -4.4 Z" />
        <line x1="-5.4" y1="4.8" x2="5.4" y2="-5.2" />
      </g>
    );
  }
  if (label === "Split Pages" || label === "Trim Silence") {
    return (
      <g {...strokeProps}>
        <circle cx="-3.6" cy="3.8" r="2" />
        <circle cx="3.6" cy="3.8" r="2" />
        <line x1="-2.4" y1="2.2" x2="4.2" y2="-5.4" />
        <line x1="2.4" y1="2.2" x2="-4.2" y2="-5.4" />
      </g>
    );
  }
  if (label === "Normalize" || label === "FLAC") {
    return (
      <g {...strokeProps}>
        <line x1="-5" y1="-2" x2="-5" y2="2" />
        <line x1="-2.5" y1="-4.5" x2="-2.5" y2="4.5" />
        <line x1="0" y1="-6.2" x2="0" y2="6.2" />
        <line x1="2.5" y1="-4.5" x2="2.5" y2="4.5" />
        <line x1="5" y1="-2" x2="5" y2="2" />
      </g>
    );
  }
  if (label === "Rotate 90°") {
    return (
      <g {...strokeProps}>
        <path d="M 3.8 -3.8 A 5.4 5.4 0 1 0 5.4 0" />
        <path d="M 2.5 -4.2 H 5.4 V -1.3" />
      </g>
    );
  }
  if (label === "Extract Text" || label === "Extract Info" || label === "Metadata Info") {
    return (
      <g {...strokeProps}>
        <rect x="-4.8" y="-6" width="9.6" height="12" rx="1.4" />
        <line x1="-2.5" y1="-2" x2="2.5" y2="-2" />
        <line x1="-2.5" y1="1" x2="2.5" y2="1" />
        <line x1="-2.5" y1="4" x2="1" y2="4" />
      </g>
    );
  }
  if (label === "WEBP" || label === "OGG" || label === "OPUS") {
    return (
      <g {...strokeProps}>
        <circle cx="0" cy="0" r="5.8" />
        <ellipse cx="0" cy="0" rx="2.6" ry="5.8" />
        <line x1="-5.6" y1="0" x2="5.6" y2="0" />
      </g>
    );
  }
  if (label === "AVIF") {
    return (
      <g {...strokeProps}>
        <path d="M 0 -6 L 5.6 0 L 0 6 L -5.6 0 Z" />
        <line x1="-2.4" y1="0" x2="2.4" y2="0" />
      </g>
    );
  }
  if (label === "MP3" || label === "M4A" || label === "WAV" || label === "Fade In/Out" || label === "Mono Mix") {
    return (
      <g {...strokeProps}>
        <path d="M -6.2 0 H -3.8 L -2 -5.2 L 0 5.2 L 2 -3.6 L 3.8 0 H 6.2" />
      </g>
    );
  }
  return (
    <g {...strokeProps}>
      <rect x="-6.2" y="-4.8" width="12.4" height="9.6" rx="1.8" />
      <path d="M -4.4 3 L -1.2 -0.4 L 1.2 2 L 3.2 0.2 L 4.8 3" />
      <circle cx="2.8" cy="-2" r="0.9" fill={color} stroke="none" />
    </g>
  );
};

const DEFAULT_SAMPLE_FILE =
  SAMPLE_FILES.find((file) => file.id === "product") ?? SAMPLE_FILES[0];

export const RadialWheelDemo: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<SampleFile>(DEFAULT_SAMPLE_FILE);
  const [mode, setMode] = useState<WheelMode>(DEFAULT_SAMPLE_FILE.defaultMode);
  const [isOpen, setIsOpen] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hubHovered, setHubHovered] = useState(false);
  const [hubPulse, setHubPulse] = useState(false);
  const [jobState, setJobState] = useState<"idle" | "running" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState<{ title: string; subtitle: string } | null>(null);

  const timerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);
  const demoRef = useRef<HTMLDivElement | null>(null);
  const isInViewRef = useRef(true);

  const canToggle = selectedFile.category !== "pdf";
  const activeSlices =
    mode === "ACTIONS" ? selectedFile.actionSlices : selectedFile.convertSlices;

  const clearTimers = () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
  };

  useEffect(() => () => clearTimers(), []);

  const triggerHubPulse = () => {
    if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
    setHubPulse(true);
    pulseTimerRef.current = window.setTimeout(() => setHubPulse(false), 450);
  };

  const handleSelectFile = (file: SampleFile) => {
    setSelectedFile(file);
    setMode(file.defaultMode);
    setHoveredIdx(null);
    setHubHovered(false);
    setJobState("idle");
    setProgress(0);
    setIsOpen(true);
    triggerHubPulse();
  };

  const toggleMode = () => {
    if (!canToggle || jobState !== "idle") return;
    setMode((prev) => (prev === "CONVERT" ? "ACTIONS" : "CONVERT"));
    triggerHubPulse();
  };

  useEffect(() => {
    const el = demoRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onWindowKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (!isInViewRef.current) return;

      if (e.key === "Tab") {
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          triggerHubPulse();
        } else if (canToggle && jobState === "idle") {
          setMode((prev) => (prev === "CONVERT" ? "ACTIONS" : "CONVERT"));
          triggerHubPulse();
        }
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      } else if (e.key === "F9") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onWindowKeyDown);
    return () => window.removeEventListener("keydown", onWindowKeyDown);
  }, [canToggle, isOpen, jobState]);

  const triggerSlice = (label: string) => {
    if (jobState !== "idle") return;
    setJobState("running");
    setProgress(8);
    setHoveredIdx(null);

    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    let current = 8;
    timerRef.current = window.setInterval(() => {
      current = Math.min(100, current + 16);
      setProgress(current);
      if (current >= 100) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        setJobState("done");
        const sim = getSimulatedOutput(selectedFile.name, label);
        setToast({
          title: `${label} complete`,
          subtitle: `Saved ${sim.outputName} • ${sim.duration}${sim.extra ? ` • ${sim.extra}` : ""}`,
        });
        if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = window.setTimeout(() => setToast(null), 3800);

        window.setTimeout(() => {
          setJobState("idle");
          setProgress(0);
        }, 750);
      }
    }, 55);
  };

  const fileIcon = (cat: SampleFile["category"]) => {
    if (cat === "audio") return <FileAudio className="h-4 w-4 text-amber-600" />;
    if (cat === "pdf") return <FileText className="h-4 w-4 text-rose-600" />;
    return <FileImage className="h-4 w-4 text-[#FF6B00]" />;
  };

  const ringCircumference = 2 * Math.PI * 48;
  const strokeDashoffset = ringCircumference * (1 - progress / 100);

  return (
    <div
      ref={demoRef}
      className="relative mx-auto w-full max-w-[570px] rounded-[28px] border border-slate-200/90 bg-white/80 p-3 shadow-[0_28px_75px_-18px_rgba(15,23,42,0.28)] ring-1 ring-slate-900/5 backdrop-blur-md sm:p-4"
    >
      {/* Rich Linux desktop wallpaper frame (slate-indigo gradient + ambient mesh lighting) */}
      <div className="relative min-h-[500px] pb-14 overflow-hidden rounded-[20px] border border-slate-900/20 bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#172554] shadow-inner sm:min-h-0 sm:h-[438px] sm:pb-10">
        {/* Ambient wallpaper light orbs so translucent acrylic refracts color */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-10 h-64 w-64 rounded-full bg-[#FF6B00]/28 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 bottom-6 h-56 w-56 rounded-full bg-indigo-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-24 bottom-8 h-40 w-40 rounded-full bg-sky-400/18 blur-2xl"
        />

        {/* Dark frosted top panel bar */}
        <div className="relative z-10 flex h-7 items-center justify-between border-b border-white/10 bg-slate-950/55 px-3 text-[11px] font-medium text-slate-200 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF6B00] shadow-[0_0_8px_#FF6B00]" />
            <span>Cinnamon X11</span>
          </div>
          <span className="font-mono text-[10px] text-slate-300">
            <span className="sm:hidden">Tap slices to try</span>
            <span className="hidden sm:inline">
              Press <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-white">Tab</kbd> for mode •{" "}
              <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-white">F9</kbd> summon
            </span>
          </span>
        </div>

        {/* Simulated notify-send desktop notification toast */}
        {toast && (
          <div className="absolute right-3 top-9 z-30 flex max-w-[270px] items-start gap-2.5 rounded-2xl border border-white/85 bg-white/94 p-3 shadow-xl shadow-slate-950/30 backdrop-blur-xl transition-all">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FF6B00]">
              <Bell className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900">{toast.title}</p>
              <p className="truncate text-[11px] text-slate-600">{toast.subtitle}</p>
            </div>
          </div>
        )}

        {/* Crisp Porcelain File Manager Window Mockup */}
        <div className="relative z-10 mx-3 mt-3 w-auto rounded-2xl border border-white/85 bg-white/95 shadow-[0_20px_45px_rgba(2,6,23,0.45)] backdrop-blur-md sm:m-4 sm:w-[278px]">
          <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
            </div>
            <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
              <FolderOpen className="h-3 w-3" />
              <span>~/Desktop/Assets</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 p-1.5">
            {SAMPLE_FILES.map((file) => {
              const active = file.id === selectedFile.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => handleSelectFile(file)}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition ${
                    active
                      ? "bg-orange-50/90 ring-1 ring-[#FF6B00]/30"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white shadow-xs ring-1 ring-slate-200/80">
                      {fileIcon(file.category)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-800">
                        {file.name}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {file.ext} • {file.size}
                      </p>
                    </div>
                  </div>
                  {active && (
                    <span className="rounded-md bg-[#FF6B00] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Radial Wheel OR Collapsed FloatingOrb */}
        {isOpen ? (
          <div className="relative z-20 -my-3 flex justify-center sm:my-0 sm:block sm:absolute sm:bottom-5 sm:right-6">
            <div
              onContextMenu={(e) => {
                e.preventDefault();
                toggleMode();
              }}
              className="relative shrink-0 select-none origin-center scale-[0.82] sm:scale-100"
              style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}
            >
            {/* True backdrop blur disc behind the SVG wheel */}
            <div
              className="pointer-events-none absolute left-[14px] top-[14px] h-[292px] w-[292px] rounded-full backdrop-blur-2xl"
              style={{
                background: "rgba(248, 250, 252, 0.58)",
                boxShadow:
                  "0 24px 60px -10px rgba(2, 6, 23, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.65)",
              }}
            />

            <svg
              width={WHEEL_SIZE}
              height={WHEEL_SIZE}
              viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
              className="relative z-10 overflow-visible"
            >
              <defs>
                <linearGradient id="chassisSheen" x1="14" y1="14" x2="306" y2="306" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="chassisRim" x1="14" y1="14" x2="306" y2="306" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.32" />
                </linearGradient>
                <linearGradient id="tangerinePetal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF7B1C" />
                  <stop offset="100%" stopColor="#F24E00" />
                </linearGradient>
                <linearGradient id="milkPetal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
                  <stop offset="100%" stopColor="#EBF0F8" stopOpacity="0.64" />
                </linearGradient>
              </defs>

              {/* Frosted acrylic outer glass chassis */}
              <circle
                cx={CX}
                cy={CY}
                r={146}
                fill="url(#chassisSheen)"
                stroke="url(#chassisRim)"
                strokeWidth="1.5"
              />

              {/* 6 Rounded Pillowy Donut Petals */}
              {activeSlices.map((label, i) => {
                const midDeg = 90 - i * 60;
                const midRad = (midDeg * Math.PI) / 180;
                const isHovered = hoveredIdx === i && jobState === "idle";
                const pop = isHovered ? 5 : 0;
                const scx = CX + pop * Math.cos(midRad);
                const scy = CY - pop * Math.sin(midRad);

                const pathD = buildRoundedPetalPath(
                  scx,
                  scy,
                  SLICE_IN,
                  SLICE_OUT,
                  midDeg,
                  SWEEP_DEG,
                  FILLET
                );

                const contentR = (SLICE_IN + SLICE_OUT) / 2;
                const lx = scx + contentR * Math.cos(midRad);
                const ly = scy - contentR * Math.sin(midRad);
                const contentColor = isHovered ? "#FFFFFF" : "#111827";

                return (
                  <g
                    key={label}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(i)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => triggerSlice(label)}
                  >
                    {isHovered && (
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#FF7314"
                        strokeOpacity="0.4"
                        strokeWidth="4.5"
                      />
                    )}
                    <path
                      d={pathD}
                      fill={isHovered ? "url(#tangerinePetal)" : "url(#milkPetal)"}
                      stroke="#FFFFFF"
                      strokeOpacity={isHovered ? 0.88 : 0.78}
                      strokeWidth={isHovered ? 1.2 : 1}
                    />
                    <g transform={`translate(${lx}, ${ly - 10})`}>
                      <SliceGlyph label={label} color={contentColor} />
                    </g>
                    <text
                      x={lx}
                      y={ly + 11}
                      textAnchor="middle"
                      fill={contentColor}
                      fontSize={label.length > 10 ? 8.8 : 10}
                      fontWeight={isHovered ? 700 : 600}
                      className="pointer-events-none select-none"
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

              {/* Recessed Translucent Center Hub */}
              <g>
                {hubPulse && (
                  <circle
                    cx={CX}
                    cy={CY}
                    r={HUB_R + 6}
                    fill="none"
                    stroke={mode === "ACTIONS" ? "#7C3AED" : "#FF6B00"}
                    strokeWidth="2.5"
                    strokeOpacity="0.65"
                    className="animate-ping"
                    style={{ transformOrigin: `${CX}px ${CY}px` }}
                  />
                )}
                <circle
                  cx={CX}
                  cy={CY}
                  r={HUB_R}
                  fill={
                    hubHovered && jobState === "idle"
                      ? "rgba(254, 226, 226, 0.92)"
                      : hubPulse
                      ? mode === "ACTIONS"
                        ? "rgba(245, 243, 255, 0.95)"
                        : "rgba(255, 247, 237, 0.95)"
                      : "rgba(255, 255, 255, 0.9)"
                  }
                  stroke={
                    hubHovered && jobState === "idle"
                      ? "#EF4444"
                      : jobState === "done"
                      ? "#16A34A"
                      : mode === "ACTIONS"
                      ? "#7C3AED"
                      : "#FF5E00"
                  }
                  strokeWidth={hubPulse ? "2.4" : "1.6"}
                />

                {/* Progress / Done Ring */}
                {jobState !== "idle" && (
                  <>
                    <circle
                      cx={CX}
                      cy={CY}
                      r={48}
                      fill="none"
                      stroke="rgba(15, 23, 42, 0.1)"
                      strokeWidth="4"
                    />
                    <circle
                      cx={CX}
                      cy={CY}
                      r={48}
                      fill="none"
                      stroke={jobState === "done" ? "#16A34A" : "#FF5E00"}
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={jobState === "done" ? 0 : strokeDashoffset}
                      transform={`rotate(-90 ${CX} ${CY})`}
                    />
                  </>
                )}

                {jobState === "done" ? (
                  <path
                    d={`M ${CX - 11} ${CY + 1} L ${CX - 3} ${CY + 9} L ${CX + 12} ${CY - 8}`}
                    fill="none"
                    stroke="#16A34A"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : jobState === "running" ? (
                  <text
                    x={CX}
                    y={CY + 5}
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="14"
                    fontWeight="700"
                  >
                    {progress}%
                  </text>
                ) : (
                  <>
                    {/* Mode badge (clickable toggle) */}
                    <g
                      className={canToggle ? "cursor-pointer" : "cursor-default"}
                      onClick={toggleMode}
                    >
                      <rect
                        x={CX - 34}
                        y={CY - 38}
                        width="68"
                        height="17"
                        rx="8.5"
                        fill={
                          mode === "ACTIONS"
                            ? "rgba(124, 58, 237, 0.1)"
                            : "rgba(255, 94, 0, 0.1)"
                        }
                      />
                      <text
                        x={CX}
                        y={CY - 26.5}
                        textAnchor="middle"
                        fill={mode === "ACTIONS" ? "#7C3AED" : "#FF5E00"}
                        fontSize="8.5"
                        fontWeight="700"
                        letterSpacing="0.06em"
                      >
                        {mode}
                      </text>
                    </g>

                    {/* Center Cancel / Live Target Preview */}
                    <g
                      className="cursor-pointer"
                      onMouseEnter={() => setHubHovered(true)}
                      onMouseLeave={() => setHubHovered(false)}
                      onClick={() => setIsOpen(false)}
                    >
                      <circle cx={CX} cy={CY} r={22} fill="transparent" />
                      {hubHovered ? (
                        <text
                          x={CX}
                          y={CY + 4}
                          textAnchor="middle"
                          fill="#DC2626"
                          fontSize="11"
                          fontWeight="700"
                        >
                          ✕ CANCEL
                        </text>
                      ) : (
                        <text
                          x={CX}
                          y={CY + 5}
                          textAnchor="middle"
                          fill="#0F172A"
                          fontSize={
                            hoveredIdx !== null && activeSlices[hoveredIdx].length > 9
                              ? "10.5"
                              : "13.5"
                          }
                          fontWeight="700"
                        >
                          {hoveredIdx !== null
                            ? `→ ${activeSlices[hoveredIdx]}`
                            : selectedFile.badge}
                        </text>
                      )}
                    </g>

                    {/* Bottom mode toggle dots */}
                    <g
                      className={canToggle ? "cursor-pointer" : "cursor-default"}
                      onClick={toggleMode}
                    >
                      <rect x={CX - 20} y={CY + 20} width="40" height="16" fill="transparent" />
                      {canToggle ? (
                        <>
                          <circle
                            cx={CX - 6.5}
                            cy={CY + 28}
                            r="3.2"
                            fill={mode === "CONVERT" ? "#FF5E00" : "#FFFFFF"}
                            stroke={mode === "CONVERT" ? "none" : "#94A3B8"}
                            strokeWidth="1.2"
                          />
                          <circle
                            cx={CX + 6.5}
                            cy={CY + 28}
                            r="3.2"
                            fill={mode === "ACTIONS" ? "#7C3AED" : "#FFFFFF"}
                            stroke={mode === "ACTIONS" ? "none" : "#94A3B8"}
                            strokeWidth="1.2"
                          />
                        </>
                      ) : (
                        <circle cx={CX} cy={CY + 28} r="3.2" fill="#7C3AED" />
                      )}
                    </g>
                  </>
                )}
              </g>
            </svg>
            </div>
          </div>
        ) : (
          /* Collapsed FloatingOrb on right edge */
          <div className="relative z-20 flex justify-center py-8 sm:py-0 sm:block">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              title="Click to open TangerineLinux wheel"
              className="group flex h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-orange-500/25 transition-transform hover:scale-108 active:scale-95 sm:absolute sm:right-5 sm:top-1/2 sm:-translate-y-1/2"
            >
              <TangerineLogo size={46} />
            </button>
          </div>
        )}

        {/* Bottom quick-controls bar inside desktop */}
        <div className="absolute bottom-3 left-4 z-10 flex items-center gap-2 text-[11px] font-medium">
          <button
            type="button"
            onClick={toggleMode}
            disabled={!canToggle}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-slate-900/75 px-2.5 py-1 text-[11px] font-semibold text-slate-100 shadow-sm backdrop-blur-md transition hover:bg-slate-900/95 disabled:opacity-50"
          >
            <Sparkles className="h-3 w-3 text-[#FF6B00]" />
            {canToggle ? (
              <>
                <span className="sm:hidden">Tap to Switch Mode</span>
                <span className="hidden sm:inline">Tab / Right-Click Mode</span>
              </>
            ) : (
              <span>PDF Actions Only</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
