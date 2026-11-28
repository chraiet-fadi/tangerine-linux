import React, { useState } from "react";
import { ArrowRightLeft, FileText, Film, Image as ImageIcon, Music, Sparkles } from "lucide-react";
import { CategoryKey, FORMATS_MATRIX } from "../data/tangerineData";

const CATEGORY_TABS: readonly { key: CategoryKey; label: string; icon: React.ReactNode }[] = [
  { key: "image", label: "Images", icon: <ImageIcon className="h-4 w-4" /> },
  { key: "audio", label: "Audio", icon: <Music className="h-4 w-4" /> },
  { key: "video", label: "Video", icon: <Film className="h-4 w-4" /> },
  { key: "pdf", label: "PDF", icon: <FileText className="h-4 w-4" /> },
];

export const FormatsExplorer: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("image");
  const data = FORMATS_MATRIX[activeCategory];

  return (
    <section id="formats" className="border-y border-slate-200/80 bg-white/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Formats &amp; Quick Actions Explorer
          </h2>
          <p className="mt-3 text-base text-slate-600">
            One radial wheel adapts automatically to every file type you drop or copy.
          </p>

          {/* Segmented Pill Tabs */}
          <div className="mt-8 grid w-full grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-1.5 shadow-inner sm:inline-flex sm:w-auto">
            {CATEGORY_TABS.map((tab) => {
              const active = tab.key === activeCategory;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveCategory(tab.key)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <span className={active ? "text-[#FF6B00]" : "text-slate-400"}>{tab.icon}</span>
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="mt-3 font-mono text-xs text-slate-500">
            Detected extensions: {data.extensions}
          </p>
        </div>

        {/* Two side-by-side cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Convert Mode Card */}
          <div className="rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-[#FF5E00] ring-1 ring-orange-200/70">
                  <ArrowRightLeft className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Convert Mode</h3>
                  <p className="text-xs text-slate-500">6 Format Slices</p>
                </div>
              </div>
              <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5E00]">
                CONVERT
              </span>
            </div>

            {data.supportsConvert ? (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {data.convert.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 transition hover:border-orange-300 hover:bg-orange-50/40"
                  >
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.note}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 flex min-h-[168px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-[#F8FAFC] p-6 text-center">
                <p className="text-sm font-semibold text-slate-700">
                  PDFs automatically open in Actions Mode
                </p>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  Convert images directly into multi-page PDFs from the Images → To PDF action.
                </p>
              </div>
            )}
          </div>

          {/* Actions Mode Card */}
          <div className="rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-[#7C3AED] ring-1 ring-violet-200/70">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Actions Mode</h3>
                  <p className="text-xs text-slate-500">6 Quick-Action Slices</p>
                </div>
              </div>
              <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#7C3AED]">
                ACTIONS
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {data.actions.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 transition hover:border-orange-300 hover:bg-orange-50/40"
                >
                  <p className="text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
