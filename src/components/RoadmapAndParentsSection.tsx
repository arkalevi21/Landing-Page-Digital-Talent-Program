"use client";

import { useState } from "react";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  ChevronDown,
  Code2,
  Compass,
  Flag,
  FolderKanban,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Layers,
  MessageSquareHeart,
} from "lucide-react";
import {
  DAT_WEIGHTS,
  LONG_ROADMAP,
  PARENT_FAQS,
  PARENT_ROLES,
} from "@/data/dtpContent";

const STAGE_META = [
  { phase: "Fondasi", icon: Compass },
  { phase: "Peminatan", icon: Layers },
  { phase: "Industri", icon: BriefcaseBusiness },
  { phase: "Implementasi", icon: Code2 },
  { phase: "Portofolio", icon: Award },
  { phase: "Lapangan", icon: Building2 },
  { phase: "Finish · Karier", icon: GraduationCap },
] as const;

const SELECTION_HIGHLIGHTS = [
  { value: "Min. 4", label: "Trial Class" },
  { value: "3 Bidang", label: "Pilihan Minat" },
  { value: "25–30", label: "Murid / Kelas" },
] as const;

const DAT_COLORS = [
  { bg: "bg-[#D6001C]", stroke: "#D6001C" },
  { bg: "bg-zinc-900", stroke: "#18181B" },
  { bg: "bg-[#F43F5E]", stroke: "#F43F5E" },
  { bg: "bg-zinc-500", stroke: "#71717A" },
  { bg: "bg-zinc-300", stroke: "#D4D4D8" },
] as const;

const PARENT_ICONS = [
  HeartHandshake,
  CalendarClock,
  FolderKanban,
  Laptop,
  MessageSquareHeart,
] as const;

/** X-coordinates (in %) matching 4-col top row (12.5, 37.5, 62.5, 87.5) & 8-col centered bottom row (25, 50, 75) */
const TRACK_NODE_X = [12.5, 25, 37.5, 50, 62.5, 75, 87.5] as const;

/** Normalized pathLength progress up to each milestone along the SVG track */
const TRACK_PROGRESS = [0.135, 0.258, 0.382, 0.506, 0.63, 0.754, 0.878] as const;

const ROAD_PATH =
  "M 0 105 C 75 105, 75 35, 150 35 C 225 35, 225 105, 300 105 C 375 105, 375 35, 450 35 C 525 35, 525 105, 600 105 C 675 105, 675 35, 750 35 C 825 35, 825 105, 900 105 C 975 105, 975 35, 1050 35 C 1125 35, 1140 35, 1200 35";

const TOP_STAGE_INDICES = [0, 2, 4, 6] as const;
const BOTTOM_STAGE_INDICES = [
  { idx: 1, colClass: "col-start-2 col-span-2" },
  { idx: 3, colClass: "col-start-4 col-span-2" },
  { idx: 5, colClass: "col-start-6 col-span-2" },
] as const;

export default function RoadmapAndParentsSection() {
  const [activeStageIdx, setActiveStageIdx] = useState<number | null>(null);
  const [mobileStageIdx, setMobileStageIdx] = useState<number>(0);
  const [activeDatIdx, setActiveDatIdx] = useState<number | null>(null);
  const [activeParentIdx, setActiveParentIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const activeDat = activeDatIdx !== null ? DAT_WEIGHTS[activeDatIdx] : null;

  const progressLength =
    activeStageIdx !== null ? TRACK_PROGRESS[activeStageIdx] : 0;

  const renderStageCard = (idx: number) => {
    const stage = LONG_ROADMAP[idx];
    const meta = STAGE_META[idx] ?? STAGE_META[0];
    const StageIcon = meta.icon;
    const isFinale = idx === LONG_ROADMAP.length - 1;
    const isActive = activeStageIdx === idx;
    const isReached = activeStageIdx !== null && idx <= activeStageIdx;

    return (
      <article
        key={stage.step}
        onMouseEnter={() => setActiveStageIdx(idx)}
        onMouseLeave={() => setActiveStageIdx(null)}
        onClick={() =>
          setActiveStageIdx((prev) => (prev === idx ? null : idx))
        }
        className={`group relative rounded-2xl p-4 xl:p-5 flex flex-col gap-2.5 xl:gap-3 transition-all duration-200 cursor-pointer ${
          isFinale
            ? `bg-gradient-to-br from-[#FFF6F7] via-white to-white ring-1 ${
                isActive
                  ? "ring-[#D6001C] shadow-[0_8px_24px_-8px_rgba(214,0,28,0.18)]"
                  : "ring-[#D6001C]/25 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_8px_20px_-10px_rgba(214,0,28,0.12)] hover:ring-[#D6001C]/50"
              }`
            : `bg-white ring-1 ${
                isActive
                  ? "ring-[#D6001C]/50 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.1)]"
                  : isReached
                  ? "ring-[#D6001C]/25 shadow-xs"
                  : "ring-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.025),0_6px_18px_-10px_rgba(0,0,0,0.06)] hover:ring-zinc-300"
              }`
        }`}
      >

        {/* Calm editorial eyebrow + minimal icon */}
        <div className="flex items-center justify-between gap-2">
          <p
            className={`text-[9.5px] xl:text-[10px] font-semibold uppercase tracking-[0.12em] xl:tracking-[0.14em] tabular-nums ${
              isFinale || isActive ? "text-[#D6001C]" : "text-zinc-400"
            }`}
          >
            Tahap {stage.step} · {meta.phase}
          </p>
          <StageIcon
            className={`w-4 h-4 shrink-0 transition-colors ${
              isFinale || isActive
                ? "text-[#D6001C]"
                : "text-zinc-400 group-hover:text-[#D6001C]"
            }`}
            strokeWidth={1.9}
          />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-sm xl:text-[15px] font-semibold tracking-tight leading-snug text-zinc-950">
            {isFinale ? "BMW · Siap Karier" : stage.title}
          </h3>
          {isFinale && (
            <p className="text-[10.5px] xl:text-[11px] font-semibold tracking-wide text-[#D6001C]">
              Bekerja · Melanjutkan · Wirausaha
            </p>
          )}
          <p className="text-xs xl:text-[13px] leading-relaxed text-zinc-600">
            {stage.desc}
          </p>
        </div>
      </article>
    );
  };

  return (
    <div id="roadmap" className="scroll-mt-20 overflow-x-clip">
      {/* Section: 7-Stage Roadmap (Gray Surface) */}
      <section className="bg-[#F7F7F8] pt-12 pb-12 sm:pt-16 sm:pb-14 lg:pt-24 lg:pb-14">
        <div className="site-container">
          {/* Long Roadmap 01 - 07 with Edge-to-Edge Racing Track */}
          <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                Peta Perjalanan Siswa
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-950 leading-[1.1]">
                7 Tahap Menuju Kesiapan Karier
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed pt-0.5">
                Lintasan pembinaan terstruktur dari penguasaan kompetensi dasar di kelas hingga siap bekerja, kuliah lanjut, atau berwirausaha.
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 sm:gap-2 self-start lg:self-end rounded-2xl bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 ring-1 ring-zinc-200/80 text-[11px] sm:text-xs text-zinc-600 whitespace-nowrap max-w-full overflow-x-auto no-scrollbar">
              <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 shrink-0">
                <span className="w-2 h-2 rounded-full bg-zinc-400" />
                <span>Start · Fondasi</span>
              </span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-zinc-300 shrink-0" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 shrink-0">
                <span className="w-2 h-2 rounded-full bg-zinc-800" />
                <span className="sm:hidden">Industri</span>
                <span className="hidden sm:inline">Industri &amp; Proyek</span>
              </span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-zinc-300 shrink-0" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#D6001C] shrink-0">
                <Flag className="w-3 h-3" aria-hidden="true" />
                <span>Finish · BMW</span>
              </span>
            </div>
          </div>

          {/* Desktop Edge-to-Edge Winding Racing Track (lg+) */}
          <div className="hidden lg:block pt-2">
            {/* Top Row: Stages 01, 03, 05, 07 bottom-aligned cleanly to track stems */}
            <div className="grid grid-cols-4 gap-3.5 xl:gap-5 items-end">
              {TOP_STAGE_INDICES.map((idx) => renderStageCard(idx))}
            </div>

            {/* Full-Bleed Asphalt Racing Track + 7 Waypoint Pins */}
            <div className="relative h-[140px] w-full select-none">
              {/* Left edge continuation from viewport left to x=0, y=105px */}
              <svg
                aria-hidden="true"
                preserveAspectRatio="none"
                viewBox="0 0 100 34"
                className="absolute top-[105px] -translate-y-1/2 h-[34px] block"
                style={{ right: "100%", width: "calc(50vw - 50% + 2px)" }}
              >
                <line x1="0" y1="17" x2="100" y2="17" stroke="#E4E4E7" strokeWidth="34" />
                <line x1="0" y1="17" x2="100" y2="17" stroke="#18181B" strokeWidth="26" />
                <line
                  x1="0"
                  y1="17"
                  x2="100"
                  y2="17"
                  stroke={activeStageIdx !== null ? "#D6001C" : "#FFFFFF"}
                  strokeOpacity={activeStageIdx !== null ? 1 : 0.8}
                  strokeWidth={activeStageIdx !== null ? 4 : 2.5}
                  strokeDasharray={activeStageIdx !== null ? undefined : "10 10"}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Right edge continuation from x=1200, y=35px to viewport right */}
              <svg
                aria-hidden="true"
                preserveAspectRatio="none"
                viewBox="0 0 100 34"
                className="absolute top-[35px] -translate-y-1/2 h-[34px] block"
                style={{ left: "100%", width: "calc(50vw - 50% + 2px)" }}
              >
                <line x1="0" y1="17" x2="100" y2="17" stroke="#E4E4E7" strokeWidth="34" />
                <line x1="0" y1="17" x2="100" y2="17" stroke="#18181B" strokeWidth="26" />
                <line
                  x1="0"
                  y1="17"
                  x2="100"
                  y2="17"
                  stroke="#FFFFFF"
                  strokeOpacity={0.8}
                  strokeWidth={2.5}
                  strokeDasharray="10 10"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Start & Finish Pill Markers on Track Edges */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-[60px] px-2.5 py-0.5 rounded-full bg-zinc-900 text-[10px] font-semibold uppercase tracking-wider text-zinc-100 shadow-xs"
              >
                Start
              </span>
              <span
                aria-hidden="true"
                className="absolute right-0 top-[60px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#D6001C] text-[10px] font-semibold uppercase tracking-wider text-white shadow-xs"
              >
                <Flag className="w-2.5 h-2.5" />
                Finish
              </span>

              {/* Main Winding SVG Track */}
              <svg
                viewBox="0 0 1200 140"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="w-full h-full block overflow-visible"
              >
                {/* Outer road shoulder / curb */}
                <path
                  d={ROAD_PATH}
                  fill="none"
                  stroke="#E4E4E7"
                  strokeWidth="34"
                  strokeLinecap="butt"
                />
                {/* Main dark asphalt road */}
                <path
                  d={ROAD_PATH}
                  fill="none"
                  stroke="#18181B"
                  strokeWidth="26"
                  strokeLinecap="butt"
                />
                {/* Crisp white center lane dashes */}
                <path
                  d={ROAD_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.8"
                  strokeWidth="2.5"
                  strokeDasharray="10 10"
                />
                {/* Red progress trail up to hovered/selected stage */}
                <path
                  d={ROAD_PATH}
                  fill="none"
                  stroke="#D6001C"
                  strokeWidth="4"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - progressLength}
                  className="transition-[stroke-dashoffset] duration-300 ease-out"
                />
              </svg>

              {/* Vertical Connector Stems + Interactive Milestone Pins */}
              {LONG_ROADMAP.map((stage, idx) => {
                const isTop = idx % 2 === 0;
                const isFinale = idx === LONG_ROADMAP.length - 1;
                const isActive = activeStageIdx === idx;
                const isReached =
                  activeStageIdx !== null && idx <= activeStageIdx;

                return (
                  <div
                    key={stage.step}
                    className="absolute -translate-x-1/2"
                    style={{
                      left: `${TRACK_NODE_X[idx]}%`,
                      top: isTop ? "0px" : "105px",
                      height: "35px",
                    }}
                  >
                    {/* Stem linking pin to card above or below */}
                    <span
                      aria-hidden="true"
                      className={`block mx-auto w-0.5 h-full transition-colors ${
                        isActive || isFinale
                          ? "bg-[#D6001C]"
                          : isReached
                          ? "bg-zinc-900"
                          : "bg-zinc-300"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ring-2 ring-white transition-colors ${
                        isTop ? "-top-1" : "-bottom-1"
                      } ${
                        isActive || isFinale
                          ? "bg-[#D6001C]"
                          : isReached
                          ? "bg-zinc-900"
                          : "bg-zinc-300"
                      }`}
                    />
                    <button
                      type="button"
                      onMouseEnter={() => setActiveStageIdx(idx)}
                      onMouseLeave={() => setActiveStageIdx(null)}
                      onFocus={() => setActiveStageIdx(idx)}
                      onBlur={() => setActiveStageIdx(null)}
                      onClick={() =>
                        setActiveStageIdx((prev) =>
                          prev === idx ? null : idx
                        )
                      }
                      aria-label={`Tahap ${stage.step}: ${stage.title}`}
                      className={`absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold tabular-nums transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C] ${
                        isTop ? "bottom-0 translate-y-1/2" : "top-0 -translate-y-1/2"
                      } ${
                        isFinale || isActive
                          ? "bg-[#D6001C] text-white ring-4 ring-white shadow-md scale-110"
                          : isReached
                          ? "bg-zinc-900 text-white ring-4 ring-[#D6001C]/25 shadow-sm"
                          : "bg-white text-zinc-900 ring-4 ring-zinc-900 shadow-sm hover:scale-110 hover:bg-[#D6001C] hover:text-white hover:ring-white"
                      }`}
                    >
                      {isFinale ? <Flag className="w-4 h-4" /> : stage.step}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Bottom Row: Stages 02, 04, 06 top-aligned cleanly to track stems */}
            <div className="grid grid-cols-8 gap-3.5 xl:gap-5 items-start">
              {BOTTOM_STAGE_INDICES.map(({ idx, colClass }) => (
                <div key={LONG_ROADMAP[idx].step} className={`${colClass}`}>
                  {renderStageCard(idx)}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Vertical Racing Track (< lg) */}
          <div className="lg:hidden relative space-y-3 sm:space-y-4">
            {/* Continuous vertical asphalt road behind pins */}
            <div
              aria-hidden="true"
              className="absolute left-[13px] top-4 bottom-4 w-7 rounded-full bg-zinc-900 ring-4 ring-zinc-200/90 flex justify-center py-3"
            >
              <div className="h-full border-l-2 border-dashed border-white/75" />
            </div>

            {LONG_ROADMAP.map((stage, idx) => {
              const meta = STAGE_META[idx] ?? STAGE_META[0];
              const StageIcon = meta.icon;
              const isFinale = idx === LONG_ROADMAP.length - 1;
              const isOpenMobile = mobileStageIdx === idx;

              return (
                <div
                  key={stage.step}
                  className="relative pl-14 sm:pl-16 flex items-center"
                >
                  <button
                    type="button"
                    onClick={() => setMobileStageIdx(idx)}
                    aria-label={`Tahap ${stage.step}: ${stage.title}`}
                    aria-expanded={isOpenMobile}
                    className={`absolute left-[7px] w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold tabular-nums transition-all cursor-pointer ${
                      isFinale || isOpenMobile
                        ? "bg-[#D6001C] text-white ring-4 ring-white shadow-md"
                        : "bg-white text-zinc-900 ring-4 ring-zinc-900 shadow-xs"
                    }`}
                  >
                    {isFinale ? <Flag className="w-4 h-4" /> : stage.step}
                  </button>

                  <button
                    type="button"
                    onClick={() => setMobileStageIdx(idx)}
                    aria-expanded={isOpenMobile}
                    className={`w-full text-left rounded-2xl p-3.5 sm:p-5 flex flex-col gap-2 transition-all cursor-pointer ${
                      isFinale
                        ? "bg-gradient-to-br from-[#FFF6F7] via-white to-white ring-1 ring-[#D6001C]/25 shadow-xs"
                        : isOpenMobile
                        ? "bg-white ring-1 ring-[#D6001C]/40 shadow-sm"
                        : "bg-white ring-1 ring-zinc-200/80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p
                          className={`text-[10px] font-semibold uppercase tracking-[0.12em] tabular-nums ${
                            isFinale || isOpenMobile ? "text-[#D6001C]" : "text-zinc-400"
                          }`}
                        >
                          Tahap {stage.step} · {meta.phase}
                        </p>
                        <h3 className="text-sm sm:text-[15px] font-semibold tracking-tight leading-snug text-zinc-950 mt-0.5">
                          {isFinale ? "BMW · Siap Karier" : stage.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <StageIcon
                          className={`w-4 h-4 ${
                            isFinale || isOpenMobile ? "text-[#D6001C]" : "text-zinc-400"
                          }`}
                          strokeWidth={1.9}
                        />
                        <ChevronDown
                          className={`sm:hidden w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                            isOpenMobile ? "rotate-180 text-[#D6001C]" : ""
                          }`}
                        />
                      </div>
                    </div>

                    <div
                      className={`${
                        isOpenMobile ? "block" : "hidden"
                      } sm:block space-y-1`}
                    >
                      {isFinale && (
                        <p className="text-[11px] font-semibold tracking-wide text-[#D6001C]">
                          Bekerja · Melanjutkan · Wirausaha
                        </p>
                      )}
                      <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-600">
                        {stage.desc}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        </div>
      </section>

      {/* Selection & Parents: Separate Full-Bleed White/Gray Sections on Mobile, 2-Col White Cards on Gray Surface on Desktop */}
      <div id="orang-tua" className="lg:bg-[#F7F7F8] lg:pb-24 scroll-mt-24">
        <div className="lg:site-container grid grid-cols-1 lg:grid-cols-12 lg:gap-8 items-stretch">
          {/* Left: Transparansi Pemetaan & Interactive DAT Donut (Mobile = White Section, Desktop = White Card) */}
          <section className="bg-white py-10 sm:py-12 lg:py-0 lg:col-span-7 lg:rounded-3xl lg:p-8 lg:ring-1 lg:ring-zinc-200/80 lg:shadow-[0_1px_2px_rgba(0,0,0,0.03),0_10px_28px_-14px_rgba(0,0,0,0.08)] flex flex-col justify-between">
            <div className="max-lg:site-container flex-1 flex flex-col justify-between gap-6 sm:gap-7">
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                    Pemetaan Peminatan
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-zinc-950 tracking-tight">
                    Seleksi Transparan Berbasis Minat &amp; Potensi
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed pt-0.5">
                    Penempatan bidang memadukan minat siswa, hasil Digital Aptitude Test (DAT), Career Interview &amp; Tes Praktik, serta portofolio agar tepat sasaran.
                  </p>
                </div>

              {/* Unified 3-Step Selection Strip */}
              <div className="grid grid-cols-3 divide-x divide-zinc-200/80 rounded-2xl bg-[#F8F8FA] ring-1 ring-zinc-200/70">
                {SELECTION_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="px-2.5 py-2.5 sm:px-4 sm:py-3.5">
                    <p className="text-xs sm:text-sm xl:text-base font-semibold text-zinc-950 tabular-nums tracking-tight">
                      {item.value}
                    </p>
                    <p className="text-[10px] sm:text-xs text-zinc-500 leading-tight mt-0.5">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive SVG Donut + Clean Breakdown List */}
              <div
                className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 xl:gap-7 pt-1"
                onMouseLeave={() => setActiveDatIdx(null)}
              >
                {/* Interactive Donut Chart */}
                <div className="relative w-36 h-36 xl:w-44 xl:h-44 shrink-0">
                  <svg
                    viewBox="0 0 180 180"
                    className="w-full h-full -rotate-90"
                    role="img"
                    aria-label="Diagram bobot kisi-kisi Digital Aptitude Test"
                  >
                    <circle
                      cx="90"
                      cy="90"
                      r="66"
                      fill="none"
                      stroke="#F4F4F5"
                      strokeWidth="18"
                    />
                    {DAT_WEIGHTS.map((item, idx) => {
                      const offset = DAT_WEIGHTS.slice(0, idx).reduce(
                        (sum, prev) => sum + prev.percent,
                        0
                      );
                      const gap = 1.4;
                      const dash = Math.max(item.percent - gap, 1);
                      const isActive = activeDatIdx === idx;
                      const isDimmed = activeDatIdx !== null && !isActive;

                      return (
                        <circle
                          key={item.label}
                          cx="90"
                          cy="90"
                          r="66"
                          fill="none"
                          pathLength={100}
                          stroke={DAT_COLORS[idx].stroke}
                          strokeWidth={isActive ? 22 : 18}
                          strokeDasharray={`${dash} ${100 - dash}`}
                          strokeDashoffset={-offset}
                          strokeLinecap="butt"
                          onMouseEnter={() => setActiveDatIdx(idx)}
                          onClick={() =>
                            setActiveDatIdx((prev) =>
                              prev === idx ? null : idx
                            )
                          }
                          className={`cursor-pointer transition-all duration-200 ${
                            isDimmed ? "opacity-30" : "opacity-100"
                          }`}
                        />
                      );
                    })}
                  </svg>

                  {/* Center Readout */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4 xl:px-5">
                    <span
                      className={`text-xl xl:text-2xl font-bold tabular-nums tracking-tight transition-colors ${
                        activeDat ? "text-[#D6001C]" : "text-zinc-950"
                      }`}
                    >
                      {activeDat ? `${activeDat.percent}%` : "100%"}
                    </span>
                    <span className="text-[10px] xl:text-[11px] font-medium text-zinc-500 leading-tight mt-0.5 line-clamp-2">
                      {activeDat ? activeDat.label : "Bobot DAT"}
                    </span>
                  </div>
                </div>

                {/* Clean Interactive Breakdown Rows */}
                <div className="flex-1 w-full">
                  <div className="flex items-center justify-between pb-2.5 border-b border-zinc-100">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                      Kisi-Kisi DAT
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      Sentuh / arahkan untuk detail
                    </span>
                  </div>

                  <div className="divide-y divide-zinc-100">
                    {DAT_WEIGHTS.map((item, idx) => {
                      const isActive = activeDatIdx === idx;
                      const isDimmed = activeDatIdx !== null && !isActive;

                      return (
                        <button
                          key={item.label}
                          type="button"
                          onMouseEnter={() => setActiveDatIdx(idx)}
                          onFocus={() => setActiveDatIdx(idx)}
                          onBlur={() => setActiveDatIdx(null)}
                          onClick={() =>
                            setActiveDatIdx((prev) =>
                              prev === idx ? null : idx
                            )
                          }
                          className={`w-full min-h-[44px] flex items-center justify-between gap-3 py-2.5 px-2.5 -mx-2.5 rounded-xl text-left text-xs sm:text-[13px] transition-all cursor-pointer ${
                            isActive ? "bg-[#F8F8FA]" : "hover:bg-[#F8F8FA]/70"
                          } ${isDimmed ? "opacity-45" : "opacity-100"}`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${DAT_COLORS[idx].bg}`}
                              aria-hidden="true"
                            />
                            <span className="text-zinc-700 font-medium">
                              {item.label}
                            </span>
                          </div>
                          <span className="font-semibold text-zinc-950 tabular-nums shrink-0">
                            {item.percent}%
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

              {/* Clean Editorial Left-Border Note for Career Counseling */}
              <div className="border-l-2 border-[#D6001C] pl-4 py-0.5">
                <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                  <strong className="text-zinc-900 font-semibold">
                    Pendampingan Career Counseling:
                  </strong>{" "}
                  apabila hasil rekomendasi di luar 3 pilihan utama, sekolah mengundang siswa dan orang tua untuk evaluasi serta diskusi potensi bersama.
                </p>
              </div>
            </div>
          </section>

          {/* Right: 5 Roles of Parents (Mobile = Gray Section, Desktop = White Card) */}
          <section className="bg-[#F7F7F8] py-10 sm:py-12 lg:py-0 lg:bg-white lg:col-span-5 lg:rounded-3xl lg:p-8 lg:ring-1 lg:ring-zinc-200/80 lg:shadow-[0_1px_2px_rgba(0,0,0,0.03),0_10px_28px_-14px_rgba(0,0,0,0.08)] flex flex-col justify-between">
            <div className="max-lg:site-container flex-1 flex flex-col justify-between gap-5 sm:gap-6">
              <div className="space-y-5 sm:space-y-6">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                    Sinergi Wali Murid
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-zinc-950 tracking-tight">
                    5 Peran Orang Tua
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed pt-0.5">
                    Pendampingan di rumah menjadi kunci konsistensi siswa sepanjang program.
                  </p>
                </div>

                {/* Connected Vertical Thread (Accordion on < sm, always expanded on sm+) */}
                <div className="relative space-y-1">
                  <div
                    aria-hidden="true"
                    className="absolute left-[19px] top-5 bottom-5 w-px bg-zinc-200"
                  />

                  {PARENT_ROLES.map((role, idx) => {
                    const Icon = PARENT_ICONS[idx] ?? HeartHandshake;
                    const isOpenMobile = activeParentIdx === idx;
                    return (
                      <button
                        key={role.title}
                        type="button"
                        onClick={() => setActiveParentIdx(idx)}
                        aria-expanded={isOpenMobile}
                        className="w-full text-left group relative flex items-start gap-3.5 rounded-2xl p-2.5 -mx-1 sm:-mx-2.5 min-h-[44px] transition-colors hover:bg-white/70 lg:hover:bg-[#F8F8FA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C]"
                      >
                        <span className="relative z-10 w-10 h-10 rounded-full bg-[#D6001C] text-white ring-4 ring-[#F7F7F8] lg:ring-white shadow-xs group-hover:bg-[#A30015] group-hover:scale-105 flex items-center justify-center shrink-0 transition-all">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="flex-1 min-w-0 pt-0.5 space-y-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-[10px] font-semibold text-[#D6001C] tabular-nums shrink-0">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <p className="text-sm font-semibold text-zinc-950 leading-snug">
                                {role.title}
                              </p>
                            </div>
                            <ChevronDown
                              className={`sm:hidden w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                                isOpenMobile ? "rotate-180 text-[#D6001C]" : ""
                              }`}
                            />
                          </div>
                          <p
                            className={`${
                              isOpenMobile ? "block" : "hidden"
                            } sm:block text-xs text-zinc-600 leading-relaxed`}
                          >
                            {role.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200/70 lg:border-zinc-100 flex items-center justify-between gap-3 text-xs text-zinc-500">
                <span>Sinergi rutin setiap Rabu &amp; Kamis</span>
                <span className="font-semibold text-[#D6001C] shrink-0">
                  Sekolah × Orang Tua
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Dedicated Cardless Parent FAQ Section (White Surface on Mobile & Desktop) */}
      <section
        id="faq-orang-tua"
        className="bg-white py-10 sm:py-16 lg:py-20 scroll-mt-20"
      >
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 items-start">
          <div className="lg:col-span-4 space-y-1.5">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              Tanya Jawab Orang Tua
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-zinc-950 tracking-tight leading-snug">
              Hal yang Paling Sering Ditanyakan Wali Murid
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pt-0.5">
              Jawaban ringkas seputar kesiapan awal siswa, sistem peminatan, dan pantauan belajar.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-zinc-200/70">
            {PARENT_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[44px] py-3.5 sm:py-4 flex items-center justify-between gap-4 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C] rounded-lg"
                  >
                    <span
                      className={`text-xs sm:text-sm font-semibold transition-colors ${
                        isOpen
                          ? "text-[#D6001C]"
                          : "text-zinc-900 group-hover:text-zinc-950"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-[#D6001C]"
                          : "text-zinc-400 group-hover:text-zinc-700"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
