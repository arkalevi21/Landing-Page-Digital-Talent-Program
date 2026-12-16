"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
  VolumeX,
  X,
} from "lucide-react";
import {
  PHOTO_ASSETS,
  VIDEO_REELS,
  type PhotoAsset,
} from "@/data/dtpContent";

type FilterCategory = "Semua" | "Praktik & Tes" | "Fasilitas Kampus";

const INITIAL_VISIBLE_COUNT = 8;

export default function MediaShowcaseSection() {
  const [filter, setFilter] = useState<FilterCategory>("Semua");
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const thumbRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const touchStartXRef = useRef<number | null>(null);

  const categoryCounts: Record<FilterCategory, number> = {
    Semua: PHOTO_ASSETS.length,
    "Praktik & Tes": PHOTO_ASSETS.filter((p) => p.category === "Praktik & Tes")
      .length,
    "Fasilitas Kampus": PHOTO_ASSETS.filter(
      (p) => p.category === "Fasilitas Kampus"
    ).length,
  };

  const filteredPhotos: PhotoAsset[] =
    filter === "Semua"
      ? PHOTO_ASSETS
      : PHOTO_ASSETS.filter((p) => p.category === filter);

  const visiblePhotos =
    showAll || filter !== "Semua"
      ? filteredPhotos
      : filteredPhotos.slice(0, INITIAL_VISIBLE_COUNT);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    thumbRefs.current[lightboxIndex]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [lightboxIndex]);

  const handleLightboxTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || lightboxIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 45) {
      setLightboxIndex((prev) => {
        if (prev === null) return null;
        return delta > 0
          ? (prev + 1) % filteredPhotos.length
          : (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
      });
    }
  };

  const toggleReel = (id: string) => {
    const currentVideo = videoRefs.current[id];
    if (!currentVideo) return;

    Object.entries(videoRefs.current).forEach(([key, vid]) => {
      if (key !== id && vid && !vid.paused) {
        vid.pause();
      }
    });

    if (currentVideo.paused) {
      void currentVideo.play();
      setPlayingReelId(id);
    } else {
      currentVideo.pause();
      setPlayingReelId(null);
    }
  };

  return (
    <section id="dokumentasi" className="scroll-mt-20">
      {/* Light Surface: Curated Photo Gallery */}
      <div className="bg-[#F7F7F8] py-12 sm:py-16 lg:py-24">
        <div className="site-container space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                Dokumentasi Sekolah
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-950 leading-[1.1]">
                Lingkungan Kampus &amp; Tes Praktik Siswa
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed pt-0.5 max-w-xl">
                Potret asli gedung SMK Telkom Sidoarjo serta pelaksanaan tes praktik terminasi fiber optik, pemrograman, dan uji lisan siswa.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap shrink-0 rounded-2xl sm:rounded-full bg-white p-1 ring-1 ring-zinc-200/80 shadow-xs self-start md:self-auto gap-0.5"
              role="group"
              aria-label="Filter kategori dokumentasi"
            >
              {(["Semua", "Praktik & Tes", "Fasilitas Kampus"] as const).map(
                (cat) => {
                  const active = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setFilter(cat);
                        setLightboxIndex(null);
                      }}
                      className={`min-h-[38px] sm:min-h-0 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold rounded-full transition-all cursor-pointer ${
                        active
                          ? "bg-[#D6001C] text-white shadow-xs"
                          : "text-zinc-600 hover:text-zinc-950"
                      }`}
                    >
                      <span>
                        {cat}{" "}
                        <span
                          className={`tabular-nums ${
                            active ? "text-white/80" : "text-zinc-400"
                          }`}
                        >
                          ({categoryCounts[cat]})
                        </span>
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Balanced Bento Grid respecting portrait orientation & zero-gap rows */}
          <div
            className={`grid grid-cols-2 ${
              filter === "Fasilitas Kampus" ? "lg:grid-cols-3" : "lg:grid-cols-4"
            } auto-rows-[138px] sm:auto-rows-[210px] lg:auto-rows-[235px] xl:auto-rows-[245px] gap-2.5 sm:gap-4`}
          >
            {visiblePhotos.map((photo, idx) => {
              const isHeroTile = idx === 0 && filter === "Semua";
              const isPortrait = photo.orientation === "portrait";
              const isClosingFullSpan =
                filter === "Semua" &&
                showAll &&
                idx === visiblePhotos.length - 1 &&
                visiblePhotos.length % 2 === 1;
              const hiddenInitialMobile =
                filter === "Semua" && !showAll && idx >= 6;

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden rounded-2xl bg-zinc-200 text-left cursor-pointer shadow-xs ring-1 ring-zinc-950/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C] ${
                    hiddenInitialMobile ? "hidden sm:block" : ""
                  } ${
                    isHeroTile
                      ? "col-span-2 row-span-2"
                      : isClosingFullSpan
                      ? "col-span-2 lg:col-span-4 lg:row-span-2"
                      : isPortrait
                      ? "row-span-2"
                      : ""
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/15 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  />

                  <span className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 text-zinc-900 shadow-sm flex items-center justify-center opacity-90 sm:opacity-0 sm:scale-90 sm:group-hover:opacity-100 sm:group-hover:scale-100 transition-all duration-200">
                    <Expand className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>

                  <div className="absolute bottom-0 inset-x-0 p-2.5 sm:p-4 translate-y-0 opacity-100 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-black/45 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white">
                      {photo.category}
                    </span>
                    <p className="text-[11px] sm:text-sm font-medium text-white line-clamp-1 sm:line-clamp-2 mt-1 sm:mt-1.5 leading-snug">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {filter === "Semua" && filteredPhotos.length > INITIAL_VISIBLE_COUNT && (
            <div className="flex justify-center pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="min-h-[44px] px-6 py-2.5 rounded-full bg-white hover:bg-zinc-100 text-zinc-800 text-xs sm:text-sm font-semibold ring-1 ring-zinc-200/90 shadow-xs transition-colors cursor-pointer"
              >
                {showAll
                  ? "Tampilkan Lebih Ringkas"
                  : `Lihat Semua Dokumentasi (${filteredPhotos.length} Foto)`}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Clean Light Surface: Vertical 9:16 Practice Video Reels */}
      <div className="bg-white border-t border-zinc-100 py-12 sm:py-16 lg:py-20">
        <div className="site-container space-y-6 sm:space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                Cuplikan Praktik Langsung
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950">
                Video Aktivitas Tes Praktik Siswa
              </h3>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <VolumeX className="w-3.5 h-3.5" />
              <span>Klip visual tanpa suara · ketuk untuk memutar</span>
            </p>
          </div>

          <div className="flex flex-nowrap sm:grid sm:grid-cols-4 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory overscroll-x-contain -mx-4 px-4 scroll-px-4 pr-6 sm:mx-auto sm:px-0 sm:pr-0 py-1 gap-3.5 sm:gap-4 lg:gap-5 max-w-6xl">
            {VIDEO_REELS.map((reel) => {
              const isPlaying = playingReelId === reel.id;
              return (
                <div
                  key={reel.id}
                  className={`group relative w-[62vw] max-w-[230px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-2xl overflow-hidden bg-zinc-100 transition-all shadow-md ${
                    isPlaying
                      ? "ring-2 ring-[#D6001C] shadow-[#D6001C]/10"
                      : "ring-1 ring-zinc-200/80 shadow-zinc-950/[0.06]"
                  }`}
                >
                  <div className="aspect-[9/16] relative bg-zinc-900">
                    <video
                      ref={(el) => {
                        videoRefs.current[reel.id] = el;
                      }}
                      src={reel.src}
                      poster={reel.poster}
                      playsInline
                      loop
                      muted
                      preload="metadata"
                      onEnded={() => setPlayingReelId(null)}
                      className="w-full h-full object-cover"
                    />

                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/25 pointer-events-none transition-opacity duration-300 ${
                        isPlaying
                          ? "opacity-0 group-hover:opacity-100"
                          : "opacity-100"
                      }`}
                      aria-hidden="true"
                    />

                    <button
                      type="button"
                      onClick={() => toggleReel(reel.id)}
                      aria-label={
                        isPlaying
                          ? `Jeda video ${reel.title}`
                          : `Putar video ${reel.title}`
                      }
                      className="absolute inset-0 w-full h-full flex flex-col justify-between p-3.5 sm:p-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C]"
                    >
                      <div
                        className={`flex items-center justify-between w-full transition-opacity duration-300 ${
                          isPlaying
                            ? "opacity-0 group-hover:opacity-100"
                            : "opacity-100"
                        }`}
                      >
                        <span className="px-2.5 py-1 text-[10px] font-semibold bg-black/55 text-zinc-100 rounded-full ring-1 ring-white/15">
                          {reel.tag}
                        </span>
                        <span className="text-[11px] font-medium tabular-nums text-zinc-200 bg-black/55 px-2 py-0.5 rounded-full">
                          {reel.duration}
                        </span>
                      </div>

                      {!isPlaying && (
                        <div className="self-center w-14 h-14 rounded-full bg-black/35 ring-1 ring-white/60 text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#D6001C] group-hover:ring-[#D6001C]">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      )}

                      <div className="flex items-end justify-between gap-2 w-full">
                        <p
                          className={`text-xs sm:text-sm font-semibold text-white leading-snug drop-shadow-xs transition-opacity duration-300 ${
                            isPlaying
                              ? "opacity-0 group-hover:opacity-100"
                              : "opacity-100"
                          }`}
                        >
                          {reel.title}
                        </p>
                        {isPlaying && (
                          <span className="w-8 h-8 rounded-full bg-white/90 text-zinc-950 shadow-md flex items-center justify-center shrink-0">
                            <Pause className="w-3.5 h-3.5 fill-current" />
                          </span>
                        )}
                      </div>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Frameless Modern Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 h-dvh overscroll-contain bg-zinc-950/92 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 pb-[max(1rem,env(safe-area-inset-bottom))] animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setLightboxIndex(null)}
        >
          {/* Floating Top Controls */}
          <div
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/15 text-xs text-zinc-200">
              <span className="font-semibold text-white">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
              <span className="text-white/30">·</span>
              <span>{activePhoto.category}</span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Tutup pratinjau foto"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md ring-1 ring-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Frameless Center Stage */}
          <div
            className="flex-1 min-h-0 flex items-center justify-center gap-4 sm:gap-6 my-4 max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredPhotos.length) %
                    filteredPhotos.length
                )
              }
              aria-label="Foto sebelumnya"
              className="hidden sm:flex w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md ring-1 ring-white/15 text-white items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex-1 flex flex-col items-center justify-center min-w-0">
              <img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[64vh] sm:max-h-[68vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl shadow-black/60 animate-scale-in"
              />
              <p className="mt-4 text-center text-xs sm:text-sm text-zinc-200 max-w-2xl leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
              }
              aria-label="Foto berikutnya"
              className="hidden sm:flex w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md ring-1 ring-white/15 text-white items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Controls + Thumbnail Strip */}
          <div
            className="max-w-4xl w-full mx-auto space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex sm:hidden items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredPhotos.length) %
                      filteredPhotos.length
                  )
                }
                aria-label="Foto sebelumnya"
                className="min-h-[44px] px-4 py-2 rounded-full bg-white/10 text-white text-xs font-semibold inline-flex items-center gap-1.5 ring-1 ring-white/15"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                }
                aria-label="Foto berikutnya"
                className="min-h-[44px] px-4 py-2 rounded-full bg-white/10 text-white text-xs font-semibold inline-flex items-center gap-1.5 ring-1 ring-white/15"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar py-1">
              {filteredPhotos.map((thumb, idx) => {
                const isCurrent = idx === lightboxIndex;
                return (
                  <button
                    key={thumb.id}
                    ref={(el) => {
                      thumbRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Lihat foto ${idx + 1}: ${thumb.alt}`}
                    className={`relative shrink-0 w-14 h-11 sm:w-16 sm:h-11 rounded-lg overflow-hidden transition-all cursor-pointer ${
                      isCurrent
                        ? "ring-2 ring-white scale-105 opacity-100"
                        : "opacity-45 hover:opacity-80"
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
