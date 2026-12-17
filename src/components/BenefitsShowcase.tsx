"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { STUDENT_BENEFITS } from "@/data/dtpContent";

const BENEFIT_PHOTOS = [
  {
    src: "/media/praktek-kelas-penuh.webp",
    alt: "Suasana kelas praktik siswa SMK Telkom Sidoarjo",
  },
  {
    src: "/media/praktek-presentasi.webp",
    alt: "Siswa berdiskusi dan mempresentasikan hasil praktik bersama penguji",
  },
  {
    src: "/media/praktek-fiber-fokus.webp",
    alt: "Siswa melakukan pengerjaan praktik langsung dengan fusion splicer",
  },
  {
    src: "/media/praktek-desain-ui.webp",
    alt: "Tampilan karya visual dan desain pada laptop siswa",
  },
  {
    src: "/media/praktek-coding-laptop.webp",
    alt: "Siswa fokus menulis kode program untuk kesiapan karier",
  },
] as const;

const AUTO_DURATION_MS = 3000;
const MANUAL_READ_DURATION_MS = 9000;

export default function BenefitsShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [manualSelection, setManualSelection] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  const currentDurationMs = manualSelection
    ? MANUAL_READ_DURATION_MS
    : AUTO_DURATION_MS;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    const onVisibility = () => {
      if (document.visibilityState === "hidden") setIsVisible(false);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      obs.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (isPaused || !isVisible) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setManualSelection(false);
      setActiveIndex((prev) => (prev + 1) % STUDENT_BENEFITS.length);
      setCycleKey((k) => k + 1);
    }, currentDurationMs);

    return () => window.clearTimeout(timer);
  }, [isPaused, isVisible, activeIndex, currentDurationMs, cycleKey]);

  const handleManualSelect = (idx: number) => {
    setActiveIndex(idx);
    setManualSelection(true);
    setCycleKey((k) => k + 1);
  };

  const activeBenefit = STUDENT_BENEFITS[activeIndex] ?? STUDENT_BENEFITS[0];

  return (
    <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
      <div className="lg:col-span-5">
        <div className="relative rounded-3xl overflow-hidden bg-zinc-200 shadow-lg shadow-zinc-950/[0.06] ring-1 ring-zinc-200/80 aspect-[4/3] lg:aspect-[5/4.4] lg:max-h-[450px]">
          {BENEFIT_PHOTOS.map((photo, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                aria-hidden={!isCurrent}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                  isCurrent
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-[1.04] pointer-events-none"
                }`}
              />
            );
          })}

          <div
            className="absolute inset-0 bg-gradient-to-t from-zinc-950/65 via-zinc-950/10 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/92 backdrop-blur-md shadow-xs max-w-[82%]">
              <span className="text-[11px] font-bold text-[#D6001C] tabular-nums shrink-0">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-xs font-semibold text-zinc-900 truncate">
                {activeBenefit.title}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? "Lanjutkan pergantian foto otomatis"
                  : "Jeda pergantian foto otomatis"
              }
              className="w-11 h-11 rounded-full bg-white/90 hover:bg-white text-zinc-900 backdrop-blur-md shadow-xs flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              ) : (
                <Pause className="w-3.5 h-3.5 fill-current" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4 sm:space-y-6">
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
            Manfaat Untuk Siswa
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950">
            5 Bekal Nyata Selama Mengikuti DTP
          </h3>
        </div>

        <div className="lg:hidden space-y-4">
          <div
            className="grid grid-cols-5"
            role="tablist"
            aria-label="5 Bekal Utama DTP Mobile"
          >
            {STUDENT_BENEFITS.map((benefit, idx) => {
              const isActive = idx === activeIndex;
              const prevInactive = idx > 0 && idx - 1 !== activeIndex;
              const nextInactive =
                idx < STUDENT_BENEFITS.length - 1 && idx + 1 !== activeIndex;

              const inactiveBorders = [
                "bg-white text-zinc-600 font-semibold hover:text-zinc-950 hover:bg-zinc-50 border-y border-zinc-200/80",
                prevInactive
                  ? "border-l border-l-zinc-200/60"
                  : "border-l border-zinc-200/80 rounded-l-xl",
                nextInactive ? "" : "border-r border-zinc-200/80 rounded-r-xl",
              ].join(" ");

              return (
                <button
                  key={benefit.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${String(idx + 1).padStart(2, "0")}: ${benefit.title}`}
                  onClick={() => handleManualSelect(idx)}
                  className={`h-11 flex flex-col items-center justify-center gap-1 text-xs tabular-nums transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C] focus-visible:z-10 ${
                    isActive
                      ? "bg-transparent text-[#D6001C] font-bold"
                      : inactiveBorders
                  }`}
                >
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                  {isActive && (
                    <span
                      className="w-6 h-[2px] rounded-full bg-[#D6001C]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-1 space-y-2">
            <h4 className="text-base font-semibold text-zinc-950 leading-snug">
              {activeBenefit.title}
            </h4>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {activeBenefit.desc}
            </p>
            <div
              className="mt-3 h-[2.5px] w-full rounded-full bg-zinc-200/80 overflow-hidden"
              aria-hidden="true"
            >
              <div
                key={`mobile-progress-${cycleKey}`}
                className="h-full w-full bg-[#D6001C] animate-progress-fill"
                style={{
                  animationDuration: `${currentDurationMs}ms`,
                  animationPlayState: isPaused ? "paused" : "running",
                }}
              />
            </div>
          </div>
        </div>

        <div
          className="hidden lg:block space-y-2"
          role="tablist"
          aria-label="5 Bekal Utama DTP"
        >
          {STUDENT_BENEFITS.map((benefit, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={benefit.title}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleManualSelect(idx)}
                className={`relative w-full text-left rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C] ${
                  isActive
                    ? "bg-white px-4 py-4 sm:px-6 sm:py-5 ring-1 ring-zinc-200/90 shadow-xs"
                    : "bg-transparent hover:bg-white/60 px-4 py-2.5 sm:px-6 sm:py-3.5 min-h-[44px] text-zinc-500 hover:text-zinc-900"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`text-xs font-semibold pt-1 tabular-nums shrink-0 transition-colors ${
                      isActive ? "text-[#D6001C]" : "text-zinc-400"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <div className="flex-1 min-w-0">
                    <h4
                      className={`text-base font-semibold leading-snug transition-colors ${
                        isActive ? "text-zinc-950" : "text-zinc-600"
                      }`}
                    >
                      {benefit.title}
                    </h4>

                    {isActive && (
                      <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed animate-fade-in">
                        {benefit.desc}
                      </p>
                    )}
                  </div>
                </div>

                {isActive && (
                  <div
                    className="absolute bottom-0 inset-x-0 h-[2.5px] bg-zinc-100"
                    aria-hidden="true"
                  >
                    <div
                      key={`progress-${cycleKey}`}
                      className="h-full w-full bg-[#D6001C] animate-progress-fill"
                      style={{
                        animationDuration: `${currentDurationMs}ms`,
                        animationPlayState: isPaused ? "paused" : "running",
                      }}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
