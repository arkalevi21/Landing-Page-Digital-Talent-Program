"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTAL_LOGIN_URL } from "@/data/dtpContent";

const NAV_LINKS = [
  { href: "#tentang", id: "tentang", label: "Tentang" },
  { href: "#bidang", id: "bidang", label: "9 Bidang" },
  { href: "#dokumentasi", id: "dokumentasi", label: "Dokumentasi" },
  { href: "#roadmap", id: "roadmap", label: "Alur & Orang Tua" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ease-out ${
          scrolled ? "pt-3 px-3 sm:px-6" : "pt-0 px-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-3 transition-all duration-300 ease-out ${
            scrolled
              ? "max-w-3xl h-14 px-4 sm:px-5 rounded-full bg-white/90 backdrop-blur-xl border border-zinc-200/80 shadow-[0_10px_30px_-10px_rgba(24,24,27,0.12)]"
              : "site-container h-16 sm:h-20 rounded-none bg-white/95 backdrop-blur-sm border-b border-zinc-100"
          }`}
        >
          {/* Brand Logo: Horizontal when top-docked, DTP_Lengkap when floating */}
          <a
            href="#"
            className="flex items-center shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C]"
            aria-label="Digital Talent Program SMK Telkom Sidoarjo"
          >
            <img
              src={scrolled ? "/brand/DTP_Lengkap.svg" : "/brand/DTP_Horizontal.svg"}
              alt="Digital Talent Program SMK Telkom Sidoarjo"
              className={`w-auto transition-all duration-300 ${
                scrolled
                  ? "h-7 sm:h-9"
                  : "h-[18px] sm:h-6 lg:h-7 xl:h-8"
              }`}
            />
          </a>

          {/* Desktop Navigation — Clean light active indicator (no black pill) */}
          <nav
            className="hidden md:flex items-center gap-0.5 lg:gap-1"
            aria-label="Navigasi utama"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-sm whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-red-50 text-[#D6001C] font-semibold"
                      : "text-zinc-600 font-medium hover:text-zinc-950 hover:bg-zinc-100/70"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={PORTAL_LOGIN_URL}
              className={`inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap bg-[#D6001C] hover:bg-[#A30015] text-white font-semibold rounded-full transition-all cursor-pointer shadow-sm shadow-[#D6001C]/20 ${
                scrolled
                  ? "px-3.5 py-1.5 sm:px-4 text-xs sm:text-sm"
                  : "px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm"
              }`}
            >
              <span>Masuk Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 cursor-pointer shrink-0"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer with Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden bg-zinc-950/30 backdrop-blur-xs animate-fade-in"
          onClick={() => setMobileOpen(false)}
        >
          <nav
            className="mx-3 mt-[72px] p-4 rounded-2xl bg-white border border-zinc-200 shadow-2xl space-y-1 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain animate-scale-in"
            aria-label="Navigasi mobile"
            onClick={(e) => e.stopPropagation()}
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between min-h-[44px] px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-red-50 text-[#D6001C]"
                      : "text-zinc-700 hover:bg-zinc-50"
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <div className="pt-2 mt-2 border-t border-zinc-100">
              <a
                href={PORTAL_LOGIN_URL}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#D6001C] hover:bg-[#A30015] text-white text-sm font-semibold transition-colors"
              >
                <span>Masuk Portal DTP</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Spacer for fixed top navbar */}
      <div className="h-16 sm:h-20" aria-hidden="true" />
    </>
  );
}
