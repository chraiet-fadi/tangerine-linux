import React from "react";

interface TangerineLogoProps {
  size?: number;
  className?: string;
}

function buildCarpelPath(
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

export const TangerineLogo: React.FC<TangerineLogoProps> = ({ size = 32, className = "" }) => {
  const uid = React.useId().replace(/:/g, "");
  const carpels = Array.from({ length: 6 }, (_, i) =>
    buildCarpelPath(32, 32, 5.2, 23.5, 90 - i * 60, 48.5, 3.6)
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`carpel-${uid}`} x1="16" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF8C33" />
          <stop offset="100%" stopColor="#EC4C00" />
        </linearGradient>
        <linearGradient id={`sheen-${uid}`} x1="10" y1="8" x2="42" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`clip-${uid}`}>
          <circle cx="32" cy="32" r="26" />
        </clipPath>
      </defs>

      {/* Pith cushion */}
      <circle cx="32" cy="32" r="27" fill="#FFF7ED" fillOpacity="0.88" />

      {/* 6 rounded citrus carpels */}
      {carpels.map((d, idx) => (
        <path key={idx} d={d} fill={`url(#carpel-${uid})`} />
      ))}

      {/* Center pith core */}
      <circle cx="32" cy="32" r="3" fill="#FFFFFF" fillOpacity="0.72" />

      {/* Top-left crescent glass reflection */}
      <g clipPath={`url(#clip-${uid})`}>
        <path
          d="M 8 34 A 24 24 0 0 1 48 13 A 26 24 0 0 0 12 38 Z"
          fill={`url(#sheen-${uid})`}
        />
      </g>

      {/* Delicate glass rim */}
      <circle cx="32" cy="32" r="27" stroke="#FFFFFF" strokeOpacity="0.88" strokeWidth="1.6" />
    </svg>
  );
};
