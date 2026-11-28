import React from "react";
import { Stethoscope } from "lucide-react";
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

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/80 bg-white/75 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <TangerineLogo size={32} />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-900">
                TangerineLinux
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-50 text-[#E64A00] border border-orange-200/70 font-medium">
                MIT License
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Built by{" "}
              <a
                href="https://github.com/chraiet-fadi"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-slate-700 hover:text-[#FF6B00] transition-colors"
              >
                Fadi Chraiet (@chraiet-fadi)
              </a>{" "}
              • Native Linux X11 Radial Utility
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/90 border border-slate-200/80 text-slate-700 font-mono">
            <Stethoscope className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>tangerine --doctor</span>
          </div>

          <a
            href="https://github.com/chraiet-fadi/tangerine-linux"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors"
          >
            <GitHubMark className="w-3.5 h-3.5" />
            <span>chraiet-fadi/tangerine-linux</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
