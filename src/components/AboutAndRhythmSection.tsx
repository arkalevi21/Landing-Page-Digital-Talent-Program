"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import BenefitsShowcase from "@/components/BenefitsShowcase";
import { LEARNING_RHYTHM } from "@/data/dtpContent";

const MODERN_PILLARS = [
  { num: "01", label: "Skill" },
  { num: "02", label: "Portfolio" },
  { num: "03", label: "Experience" },
  { num: "04", label: "Attitude" },
] as const;

type RhythmSession = (typeof LEARNING_RHYTHM)[number];

function RhythmDayCard({
  session,
  variant,
  dayBadge,
  tag,
  compact = false,
}: {
  session: RhythmSession;
  variant: "internal" | "industry";
  dayBadge: string;
  tag: string;
  compact?: boolean;
}) {
  const isIndustry = variant === "industry";

  return (
    <div
      className={`relative rounded-3xl bg-gradient-to-br via-white to-white overflow-hidden flex flex-col justify-between ${
        isIndustry
          ? "from-[#FFF6F7] ring-1 ring-[#D6001C]/20"
          : "from-[#F3F4F6] ring-1 ring-zinc-900/15"
      }`}
    >
      <div
        className={`h-1.5 w-full ${isIndustry ? "bg-[#D6001C]" : "bg-zinc-900"}`}
        aria-hidden="true"
      />
      <div
        className={`flex-1 flex flex-col justify-between ${
          compact ? "p-5 gap-5" : "p-6 sm:p-8 gap-6"
        }`}
      >
        <div className={compact ? "space-y-2.5" : "space-y-3"}>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-block px-3 py-1 rounded-full text-white text-xs font-semibold ${
                isIndustry ? "bg-[#D6001C]" : "bg-zinc-900"
              }`}
            >
              {dayBadge}
            </span>
            <span
              aria-hidden="true"
              className={`text-[11px] font-medium tracking-[0.14em] uppercase ${
                isIndustry ? "text-[#D6001C]/60" : "text-zinc-500"
              }`}
            >
              {tag}
            </span>
          </div>
          <div>
            <h4
              className={`font-semibold tracking-tight text-zinc-950 ${
                compact ? "text-lg" : "text-xl sm:text-2xl"
              }`}
            >
              {session.sessionTitle}
            </h4>
            <p
              className={`font-semibold mt-0.5 ${
                compact ? "text-xs" : "text-xs sm:text-sm"
              } ${isIndustry ? "text-[#D6001C]" : "text-zinc-900"}`}
            >
              {session.lead}
            </p>
          </div>
          <p className="text-sm text-zinc-600 leading-relaxed">
            {session.description}
          </p>
        </div>

        <ul
          className={`border-t grid grid-cols-2 ${
            compact
              ? "pt-3.5 gap-x-3 gap-y-2"
              : "pt-5 gap-x-4 gap-y-2.5"
          } ${isIndustry ? "border-red-100/80" : "border-zinc-200/80"}`}
        >
          {session.focus.map((item) => (
            <li
              key={item}
              className={`flex items-center gap-1.5 sm:gap-2 min-w-0 font-medium text-zinc-800 leading-snug ${
                compact ? "text-xs" : "text-xs sm:text-sm"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                  isIndustry
                    ? "bg-red-50 text-[#D6001C]"
                    : "bg-zinc-900/10 text-zinc-900"
                }`}
              >
                <Check className="w-3 h-3" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function AboutAndRhythmSection() {
  const [rabu, kamis] = LEARNING_RHYTHM;
  const [mobileDay, setMobileDay] = useState<"rabu" | "kamis">("rabu");

  return (
    <section
      id="tentang"
      className="bg-[#F7F7F8] py-12 sm:py-16 lg:py-24 scroll-mt-20"
    >
      <div className="site-container space-y-12 sm:space-y-14 lg:space-y-20">
        {/* BEAT 1: Editorial Intro + Full-Width Paradigm Shift Stage (Zero Orphan Wrap) */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-10">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-900">
                Mengapa DTP?
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-950 leading-[1.1]">
                Dunia kerja berubah.
                <span className="block text-zinc-500 mt-1">
                  Ijazah saja tidak lagi cukup.
                </span>
              </h2>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed max-w-md lg:text-right">
              Kebutuhan industri teknologi terus bergeser setiap tahun. Melalui DTP, siswa kelas XI dibina lewat proyek nyata dan pendampingan praktisi agar siap menghadapi PKL hingga karier setelah lulus.
            </p>
          </div>

          {/* Full-Width Paradigm Shift Stage */}
          <div className="rounded-3xl bg-white ring-1 ring-zinc-200/80 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Old Way (Left 4 cols) */}
            <div className="lg:col-span-4 p-5 sm:p-7 bg-[#FAFAFB] border-b lg:border-b-0 lg:border-r border-zinc-200/80 flex flex-col justify-between gap-3 sm:gap-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                Pola Lama
              </span>
              <div className="space-y-1.5">
                <p className="text-base sm:text-lg xl:text-xl font-semibold text-zinc-400">
                  Lulus <span className="mx-1.5 font-normal">→</span> Cari Kerja
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Hanya mengandalkan kelulusan tanpa rekam jejak proyek dan kesiapan industri.
                </p>
              </div>
            </div>

            {/* New Standard (Right 8 cols) — Dedicated Grid + Outcome Track (Never Wraps Awkwardly) */}
            <div className="lg:col-span-8 p-5 sm:p-7 bg-white flex flex-col justify-between gap-4 sm:gap-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D6001C]">
                  Standar Dunia Kerja Sekarang
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400">
                  4 Bekal Utama
                </span>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center gap-3.5">
                {/* 4 Pillars balanced grid */}
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                  {MODERN_PILLARS.map((pillar) => (
                    <div
                      key={pillar.label}
                      className="rounded-xl bg-[#F7F7F8] px-3 py-2.5 ring-1 ring-zinc-200/70"
                    >
                      <span className="block text-[10px] font-semibold text-[#D6001C] tabular-nums">
                        {pillar.num}
                      </span>
                      <span className="block text-xs sm:text-sm font-semibold text-zinc-900 mt-0.5">
                        {pillar.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Dedicated Connector + Outcome Block */}
                <div className="flex items-center justify-center lg:justify-start gap-2.5 shrink-0">
                  <ArrowRight
                    className="hidden lg:block w-4 h-4 text-[#D6001C] shrink-0"
                    aria-hidden="true"
                  />
                  <ArrowDown
                    className="lg:hidden w-4 h-4 text-[#D6001C] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex-1 lg:flex-none text-center px-4 xl:px-5 py-3 rounded-xl bg-[#D6001C] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shadow-sm shadow-[#D6001C]/20">
                    Diterima Kerja
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BEAT 2: Interactive Synced Auto-Crossfade Photo + Expanding 5 Benefits */}
        <BenefitsShowcase />

        {/* BEAT 3: Connected Weekly Rhythm (Rabu → Kamis) with Visual Accent Bars & 2-Col Focus */}
        <div className="space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                Model Pembelajaran
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950">
                Ritme Mingguan Rabu → Kamis
              </h3>
            </div>
            <p className="text-sm text-zinc-500 max-w-md sm:text-right">
              Fondasi konsep di hari Rabu berlanjut langsung menjadi praktik proyek bersama praktisi di hari Kamis.
            </p>
          </div>

          {/* Mobile Segmented Switcher (Rabu vs Kamis) — Native Tab Feel */}
          <div className="md:hidden space-y-4">
            <div
              className="grid grid-cols-2 rounded-2xl bg-white p-1 ring-1 ring-zinc-200/80 shadow-xs"
              role="tablist"
              aria-label="Pilih jadwal hari DTP"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mobileDay === "rabu"}
                onClick={() => setMobileDay("rabu")}
                className={`min-h-[44px] rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  mobileDay === "rabu"
                    ? "bg-zinc-950 text-white shadow-xs"
                    : "text-zinc-600"
                }`}
              >
                Hari 1 · {rabu.day}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileDay === "kamis"}
                onClick={() => setMobileDay("kamis")}
                className={`min-h-[44px] rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  mobileDay === "kamis"
                    ? "bg-[#D6001C] text-white shadow-xs"
                    : "text-zinc-600"
                }`}
              >
                Hari 2 · {kamis.day}
              </button>
            </div>

            {mobileDay === "rabu" ? (
              <RhythmDayCard
                session={rabu}
                variant="internal"
                dayBadge={`Setiap ${rabu.day}`}
                tag="Internal"
                compact
              />
            ) : (
              <RhythmDayCard
                session={kamis}
                variant="industry"
                dayBadge={`Setiap ${kamis.day}`}
                tag="Industry"
                compact
              />
            )}
          </div>

          {/* Desktop 2-Column Rhythm */}
          <div className="hidden md:grid relative grid-cols-2 gap-7 lg:gap-8 items-stretch">
            {/* Floating Connector Pill between Rabu & Kamis on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:flex items-center justify-center w-9 h-9 lg:w-11 lg:h-11 rounded-full bg-white ring-1 ring-zinc-200 shadow-md text-[#D6001C] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            >
              <ArrowRight className="w-4 h-4" />
            </div>

            <RhythmDayCard
              session={rabu}
              variant="internal"
              dayBadge={`Hari 1 · Setiap ${rabu.day}`}
              tag="Internal"
            />

            <RhythmDayCard
              session={kamis}
              variant="industry"
              dayBadge={`Hari 2 · Setiap ${kamis.day}`}
              tag="Industry"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
