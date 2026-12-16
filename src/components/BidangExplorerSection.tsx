"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Camera,
  Car,
  Globe,
  MonitorSmartphone,
  ScanFace,
  ShieldCheck,
  ShoppingBag,
  Sprout,
} from "lucide-react";
import { SkillBadgeIcon, ToolChip } from "@/components/BidangIcons";
import PartnerMark from "@/components/PartnerMark";
import { BIDANG_SPECS, COLLABORATION_PROJECTS } from "@/data/dtpContent";

const PROJECT_ICONS = [
  Building2,
  Car,
  ScanFace,
  MonitorSmartphone,
  Globe,
  Camera,
  Briefcase,
  Sprout,
  ShieldCheck,
  ShoppingBag,
] as const;

const BIDANG_BY_CODE = new Map(BIDANG_SPECS.map((b) => [b.code, b]));

export default function BidangExplorerSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [highlightedMobileCode, setHighlightedMobileCode] = useState<string | null>(
    null
  );
  const [selectedProjectTitle, setSelectedProjectTitle] = useState(
    COLLABORATION_PROJECTS[0].title
  );
  const [showAllProjectsMobile, setShowAllProjectsMobile] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const tabStripRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const didMountTabScroll = useRef(false);
  const carouselTopRef = useRef<HTMLDivElement | null>(null);
  const projectsRef = useRef<HTMLDivElement | null>(null);

  const total = BIDANG_SPECS.length;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  useEffect(() => {
    const onSelectBidang = (event: Event) => {
      const code = (event as CustomEvent<{ code?: string }>).detail?.code;
      if (!code) return;
      const foundIdx = BIDANG_SPECS.findIndex((b) => b.code === code);
      if (foundIdx >= 0) {
        setActiveIndex(foundIdx);
        setHighlightedMobileCode(code);
      }
    };
    window.addEventListener("dtp:select-bidang", onSelectBidang);
    return () =>
      window.removeEventListener("dtp:select-bidang", onSelectBidang);
  }, []);

  useEffect(() => {
    if (!didMountTabScroll.current) {
      didMountTabScroll.current = true;
      return;
    }
    const strip = tabStripRef.current;
    const tab = tabRefs.current[activeIndex];
    if (strip && tab && strip.scrollWidth > strip.clientWidth) {
      const targetLeft =
        tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [activeIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t) {
        const tag = t.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || t.isContentEditable)
          return;
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  const jumpToBidang = (code: string) => {
    const foundIdx = BIDANG_SPECS.findIndex((b) => b.code === code);
    if (foundIdx >= 0) {
      setActiveIndex(foundIdx);
      carouselTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const jumpToProject = (title: string) => {
    setShowAllProjectsMobile(true);
    setSelectedProjectTitle(title);
    projectsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const spotlightIndex = Math.max(
    0,
    COLLABORATION_PROJECTS.findIndex((p) => p.title === selectedProjectTitle)
  );
  const spotlightProject =
    COLLABORATION_PROJECTS[spotlightIndex] ?? COLLABORATION_PROJECTS[0];
  const SpotlightIcon = PROJECT_ICONS[spotlightIndex] ?? Building2;

  const cycleSpotlight = (dir: -1 | 1) => {
    const nextIdx =
      (spotlightIndex + dir + COLLABORATION_PROJECTS.length) %
      COLLABORATION_PROJECTS.length;
    setSelectedProjectTitle(COLLABORATION_PROJECTS[nextIdx].title);
  };

  return (
    <section
      id="bidang"
      className="bg-white py-12 sm:py-16 lg:py-20 scroll-mt-20"
    >
      <div className="site-container space-y-8 sm:space-y-10">
        {/* Header — typography first, minimal chrome */}
        <div
          ref={carouselTopRef}
          className="scroll-mt-24 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <div className="max-w-xl space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              Spesialisasi Peminatan
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-950 leading-[1.1]">
              9 Bidang Keahlian DTP
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed pt-0.5">
              <span className="sm:hidden">
                Pilih bidang di bawah untuk membuka halaman detail materi, tools, dan prospek karir.
              </span>
              <span className="hidden sm:inline">
                Geser atau pilih bidang di bawah untuk melihat materi, tools, dan
                prospek karir setiap bidang.
              </span>
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 self-start sm:self-end shrink-0">
            <div className="text-sm font-medium text-zinc-400 tabular-nums mr-1 overflow-hidden">
              <span
                key={activeIndex}
                className="inline-block text-zinc-950 font-semibold animate-[fadeSlide_280ms_cubic-bezier(0.32,0.72,0,1)]"
              >
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-zinc-300 mx-0.5">/</span>
              <span>09</span>
            </div>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Bidang sebelumnya"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white ring-1 ring-zinc-200/80 hover:ring-zinc-300 text-zinc-700 hover:text-zinc-950 flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Bidang berikutnya"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-[#D6001C] hover:bg-[#A30015] text-white shadow-sm shadow-[#D6001C]/20 flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </div>
        </div>

        {/* Mobile: Vertical Compact List (Each links to dedicated spacious detail page) */}
        <div className="sm:hidden space-y-2.5">
          {BIDANG_SPECS.map((bidang) => {
            const isHighlighted = highlightedMobileCode === bidang.code;
            return (
              <Link
                key={bidang.code}
                href={`/bidang/${bidang.code.toLowerCase()}/`}
                className={`block rounded-2xl bg-white px-4 py-3.5 ring-1 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C] ${
                  isHighlighted
                    ? "ring-[#D6001C]/50 shadow-xs"
                    : "ring-zinc-200/80 hover:ring-zinc-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <PartnerMark
                      bidang={bidang}
                      size="sm"
                      align="responsive-end"
                    />
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F7F7F8] ring-1 ring-zinc-200/70 text-[11px] font-semibold text-[#D6001C] shrink-0">
                    <span>Lihat Detail</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>

                <h3 className="mt-2.5 text-[15px] font-semibold text-zinc-950 tracking-tight leading-snug">
                  {bidang.name}
                </h3>

                <p className="mt-1 text-xs text-zinc-600 leading-relaxed">
                  {bidang.simpleSummary}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Tablet & Desktop: Tab Strip + Interactive Carousel */}
        <div className="hidden sm:block space-y-4">
          {/* Quick Selectable Bidang Tabs: 1-row swipeable on mobile, wrapped on sm+ */}
          <div
            ref={tabStripRef}
            className="relative flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-1.5 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory overscroll-x-contain -mx-4 px-4 scroll-px-4 pr-6 sm:mx-0 sm:px-0 sm:pr-0 py-1.5"
          >
            {BIDANG_SPECS.map((bidang, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={bidang.code}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Buka slide ${bidang.index}: ${bidang.name}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`shrink-0 snap-start min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#D6001C] text-white shadow-xs shadow-[#D6001C]/25"
                      : "bg-[#F7F7F8] text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 ring-1 ring-zinc-200/60"
                  }`}
                >
                  <span
                    className={`text-[10px] font-semibold tabular-nums ${
                      isActive ? "text-white/80" : "text-zinc-400"
                    }`}
                  >
                    {bidang.index}
                  </span>
                  <span>{bidang.shortName}</span>
                </button>
              );
            })}
          </div>

          <div
            className="overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-200/75 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_10px_28px_-14px_rgba(0,0,0,0.08)]"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-roledescription="carousel"
            aria-label="9 Bidang Keahlian DTP"
          >
            {/* Subtle top accent bar */}
            <div
              className="h-1 w-full bg-gradient-to-r from-[#D6001C] via-[#FB7185] to-zinc-200"
              aria-hidden="true"
            />

            <div
              className="flex items-start sm:items-stretch transition-transform duration-[520ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {BIDANG_SPECS.map((bidang, idx) => {
                const relatedProjects = COLLABORATION_PROJECTS.filter((p) =>
                  p.involvedCodes.includes(bidang.code)
                );
                const isInactiveSlide = idx !== activeIndex;

                return (
                  <article
                    key={bidang.code}
                    className={`w-full shrink-0 p-4 sm:p-8 lg:p-10 flex flex-col gap-4 sm:gap-7 ${
                      isInactiveSlide ? "max-h-[340px] overflow-hidden sm:max-h-none" : ""
                    }`}
                  >
                    {/* Slide header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-zinc-100">
                      <h3 className="text-xl sm:text-2xl lg:text-[28px] font-semibold text-zinc-950 tracking-tight leading-[1.15]">
                        {bidang.name}
                      </h3>

                      <div className="self-start sm:self-center shrink-0 flex flex-col items-start sm:items-end gap-1">
                        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
                          Mitra Pendamping
                        </span>
                        <PartnerMark
                          bidang={bidang}
                          size="md"
                          align="responsive-end"
                        />
                      </div>
                    </div>

                    {/* Slide body */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-10">
                      {/* Left */}
                      <div className="lg:col-span-7 space-y-4 sm:space-y-6">
                        <div className="space-y-2 max-w-2xl">
                          <p className="text-sm sm:text-base font-semibold text-zinc-950 leading-snug">
                            <span className="inline-block mr-2 px-2 py-0.5 rounded-md bg-red-50 text-[#D6001C] text-[10px] font-semibold uppercase tracking-wider align-middle">
                              Gambaran Singkat
                            </span>
                            {bidang.simpleSummary}
                          </p>
                          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                            {bidang.summary}
                          </p>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                            Kompetensi Inti
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                            {bidang.coreSkills.map((skill) => (
                              <li
                                key={skill}
                                className="flex items-start gap-2.5 text-sm text-zinc-800"
                              >
                                <SkillBadgeIcon skill={skill} />
                                <span className="leading-snug pt-0.5">{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="hidden sm:block pt-1 border-l-2 border-[#D6001C]/30 pl-3">
                          <p className="text-xs text-zinc-500 leading-relaxed">
                            <span className="font-semibold text-zinc-700">
                              Kompetensi Pendukung ·{" "}
                            </span>
                            {bidang.supportingSkills.join(" · ")}
                          </p>
                        </div>
                      </div>

                      {/* Right */}
                      <div className="lg:col-span-5 lg:border-l lg:border-zinc-100 lg:pl-8 space-y-4 sm:space-y-5">
                        <div className="space-y-2.5">
                          <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                            Prospek Karir
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {bidang.careerProspects.map((career) => (
                              <span
                                key={career}
                                className="px-2.5 py-1 rounded-full bg-white text-zinc-900 ring-1 ring-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-xs font-medium"
                              >
                                {career}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-5">
                          <div className="space-y-2.5">
                            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                              Tools &amp; Teknologi
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {bidang.tools.map((tool) => (
                                <ToolChip key={tool} tool={tool} />
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2.5 pt-3 border-t border-zinc-100">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                                Terlibat di Proyek Terpadu
                              </h4>
                              <a
                                href="#proyek-terpadu"
                                className="text-[11px] font-semibold text-[#D6001C] hover:underline"
                              >
                                {relatedProjects.length} proyek
                              </a>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {relatedProjects.map((p) => (
                                <button
                                  key={p.title}
                                  type="button"
                                  onClick={() => jumpToProject(p.title)}
                                  className="px-2.5 py-1 rounded-lg bg-[#F7F7F8] hover:bg-zinc-100 text-[11px] font-medium text-zinc-700 ring-1 ring-zinc-200/70 transition-colors cursor-pointer"
                                >
                                  {p.title}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Projects — Calm Spotlight + Interactive 01–10 Index */}
        <div
          id="proyek-terpadu"
          ref={projectsRef}
          className="pt-8 lg:pt-10 border-t border-zinc-200/80 space-y-6 scroll-mt-24"
        >
          <div className="max-w-xl space-y-1.5">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              Kolaborasi Lintas Bidang
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-zinc-950 tracking-tight">
              10 Contoh Proyek Nyata Siswa
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Kolaborasi nyata lintas bidang membangun satu produk digital utuh.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: 01–10 List (Active item has NO card/bg; inactive items are cards) */}
            <div className="lg:col-span-5 flex flex-col gap-2">
              {COLLABORATION_PROJECTS.map((proj, projIdx) => {
                const isSelected = proj.title === spotlightProject.title;
                const hiddenOnMobile =
                  !showAllProjectsMobile && projIdx >= 5 && !isSelected;

                return (
                  <div
                    key={proj.title}
                    className={hiddenOnMobile ? "hidden sm:block" : "block"}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProjectTitle(proj.title)}
                      aria-current={isSelected ? "true" : undefined}
                      className={`w-full min-h-[44px] flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-transparent py-2.5 pl-3.5 pr-2 border-l-2 border-[#D6001C] text-zinc-950"
                          : "rounded-xl bg-[#F7F7F8] hover:bg-zinc-100 ring-1 ring-zinc-200/80 px-4 py-2.5 text-zinc-800 hover:text-zinc-950"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`text-xs font-semibold tabular-nums shrink-0 ${
                            isSelected ? "text-[#D6001C]" : "text-zinc-500"
                          }`}
                        >
                          {String(projIdx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`text-[13px] sm:text-sm truncate ${
                            isSelected
                              ? "font-semibold text-zinc-950"
                              : "font-medium text-zinc-800"
                          }`}
                        >
                          {proj.title}
                        </span>
                      </div>

                      {isSelected && (
                        <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-[#D6001C] shrink-0" />
                      )}
                    </button>

                    {/* Mobile / Tablet Inline Seamless Content (No card/bg) */}
                    {isSelected && (
                      <div className="lg:hidden pt-2.5 pb-4 pl-3.5 pr-2 mb-1 space-y-3.5">
                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {spotlightProject.description}
                        </p>
                        <div className="space-y-2">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                            Bidang Terlibat
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {spotlightProject.involvedCodes.map((code) => {
                              const b = BIDANG_BY_CODE.get(code);
                              if (!b) return null;
                              return (
                                <button
                                  key={code}
                                  type="button"
                                  onClick={() => jumpToBidang(code)}
                                  className="px-2 py-0.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer bg-[#F7F7F8] text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 ring-1 ring-zinc-200/70"
                                >
                                  <span className="sm:hidden">{b.shortName}</span>
                                  <span className="hidden sm:inline">{b.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {COLLABORATION_PROJECTS.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowAllProjectsMobile((prev) => !prev)}
                  className="sm:hidden mt-1 w-full min-h-[44px] rounded-full bg-[#F7F7F8] hover:bg-zinc-100 ring-1 ring-zinc-200/80 text-xs font-semibold text-zinc-800 transition-colors cursor-pointer"
                >
                  {showAllProjectsMobile
                    ? "Tampilkan Lebih Ringkas"
                    : `Lihat Semua ${COLLABORATION_PROJECTS.length} Proyek`}
                </button>
              )}
            </div>

            {/* Right (Desktop): Seamless Unboxed Project Detail */}
            <div className="hidden lg:flex lg:col-span-7 flex-col justify-between gap-7 pt-1">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-[#D6001C] text-white shadow-xs flex items-center justify-center shrink-0">
                      <SpotlightIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D6001C] tabular-nums">
                        Proyek {String(spotlightIndex + 1).padStart(2, "0")} / 10
                      </p>
                      <h4 className="text-xl xl:text-2xl font-semibold text-zinc-950 tracking-tight leading-snug">
                        {spotlightProject.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => cycleSpotlight(-1)}
                      aria-label="Proyek sebelumnya"
                      className="w-8 h-8 rounded-full bg-white ring-1 ring-zinc-200/80 hover:ring-zinc-300 text-zinc-700 hover:text-zinc-950 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => cycleSpotlight(1)}
                      aria-label="Proyek berikutnya"
                      className="w-8 h-8 rounded-full bg-white ring-1 ring-zinc-200/80 hover:ring-zinc-300 text-zinc-700 hover:text-zinc-950 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed max-w-2xl">
                  {spotlightProject.description}
                </p>
              </div>

              {/* Involved Disciplines */}
              <div className="space-y-2.5 pt-5 border-t border-zinc-100">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Bidang Terlibat
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {spotlightProject.involvedCodes.map((code) => {
                    const b = BIDANG_BY_CODE.get(code);
                    if (!b) return null;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => jumpToBidang(code)}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer bg-[#F7F7F8] text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 ring-1 ring-zinc-200/70"
                      >
                        {b.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tiny keyframe for counter tick */}
      <style jsx>{`
        @keyframes fadeSlide {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
