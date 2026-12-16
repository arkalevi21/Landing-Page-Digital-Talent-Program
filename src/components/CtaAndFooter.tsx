"use client";

import { ArrowRight, ArrowUp, ArrowUpRight, Check } from "lucide-react";
import PartnerMark from "@/components/PartnerMark";
import {
  BIDANG_SPECS,
  ECOSYSTEM_ROLES,
  PORTAL_LOGIN_URL,
} from "@/data/dtpContent";

export default function CtaAndFooter() {
  const handleSelectPartner = (code: string) => {
    window.dispatchEvent(
      new CustomEvent("dtp:select-bidang", { detail: { code } })
    );
    const target = document.getElementById("bidang");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-white">
      {/* Ecosystem Section: Internal Teachers & Industry Collaboration (Gray Surface) */}
      <section
        id="ekosistem-peran"
        className="bg-[#F7F7F8] py-10 sm:py-14 lg:py-16 scroll-mt-20"
      >
        <div className="site-container space-y-6 sm:space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-xl space-y-1.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                Sinergi Ekosistem DTP
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 leading-[1.15]">
                Peran Guru Internal &amp; Kolaborasi Mitra Industri
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 max-w-md leading-relaxed lg:text-right">
              Keberhasilan program ditopang kolaborasi guru produktif sekolah di hari Rabu dan praktisi industri di hari Kamis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
            {/* Teacher Card */}
            <div className="rounded-3xl bg-white p-5 sm:p-7 ring-1 ring-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block px-3 py-1 rounded-full bg-zinc-900 text-white text-xs font-semibold">
                  {ECOSYSTEM_ROLES.teacher.tag}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                  Sekolah
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-semibold text-zinc-950 tracking-tight">
                  {ECOSYSTEM_ROLES.teacher.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {ECOSYSTEM_ROLES.teacher.desc}
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 pt-4 border-t border-zinc-200/80">
              {ECOSYSTEM_ROLES.teacher.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-800 leading-snug"
                >
                  <span className="w-5 h-5 rounded-full bg-zinc-900/10 text-zinc-900 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Industry Collaboration Card */}
          <div className="rounded-3xl bg-gradient-to-br from-[#FFF6F7] via-white to-white p-5 sm:p-7 ring-1 ring-[#D6001C]/20 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#D6001C] text-white text-xs font-semibold">
                  {ECOSYSTEM_ROLES.industry.tag}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#D6001C]/65">
                  Industri
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-semibold text-zinc-950 tracking-tight">
                  {ECOSYSTEM_ROLES.industry.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {ECOSYSTEM_ROLES.industry.desc}
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-red-100/80">
              <ul className="space-y-2.5">
                {ECOSYSTEM_ROLES.industry.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-800 leading-snug"
                  >
                    <span className="w-5 h-5 rounded-full bg-red-50 text-[#D6001C] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-zinc-500">
                  Koordinasi melalui Tim DTP &amp; Humas SMK Telkom Sidoarjo
                </span>
                <a
                  href="#proyek-terpadu"
                  className="inline-flex items-center gap-1 font-semibold text-[#D6001C] hover:underline shrink-0"
                >
                  <span>Lihat Proyek Kolaborasi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Clean Seamless Editorial CTA Section (White Canvas, No Card) */}
      <div className="bg-white">
        <div className="site-container relative py-10 sm:py-14 lg:py-16 overflow-x-clip">
        <img
          src="/brand/DTP_TechAccent_45mm_VEKTOR.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-56 w-auto opacity-[0.05]"
        />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              Portal Terintegrasi DTP
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.12] text-zinc-950">
              Sudah terdaftar sebagai siswa, guru internal, atau mentor industri?
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed pt-0.5">
              Masuk ke Portal DTP untuk mengakses jadwal sesi Rabu &amp; Kamis, presensi, materi pembelajaran, logbook harian, jurnal kelas, serta portofolio siswa.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={PORTAL_LOGIN_URL}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-4 py-3 sm:px-7 sm:py-3.5 bg-[#D6001C] hover:bg-[#A30015] text-white text-xs sm:text-sm font-semibold rounded-full transition-all shadow-md shadow-[#D6001C]/20 cursor-pointer"
            >
              <span>Masuk Portal</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href="#bidang"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 sm:px-6 sm:py-3.5 bg-white hover:bg-zinc-50 text-zinc-900 ring-1 ring-zinc-200 text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer"
            >
              <span>Lihat 9 Bidang</span>
            </a>
          </div>
        </div>
      </div>
      </div>

      {/* Clean Institutional Footer */}
      <footer className="border-t border-zinc-200/70 bg-[#FAFAFA]">
        <div className="site-container py-6 sm:py-8 space-y-4 sm:space-y-5">
          {/* Top Row: Compact Brand Info + 2-Col Navigation */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 lg:gap-8">
            {/* Brand + Operational School Info */}
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-3">
                <img
                  src="/brand/DTP_Lengkap.svg"
                  alt="Logo Digital Talent Program SMK Telkom Sidoarjo"
                  className="h-10 sm:h-11 w-auto"
                />
                <span className="h-6 w-px bg-zinc-200" aria-hidden="true" />
                <img
                  src="/brand/logo-smktelkomsdj.png"
                  alt="Logo SMK Telkom Sidoarjo"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Digital Talent Program (DTP) — Pengembangan kompetensi berbasis industri untuk kelas XI SIJA &amp; TJAT SMK Telkom Sidoarjo.
              </p>
            </div>

            {/* Compact Navigation */}
            <div className="space-y-2 shrink-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                Navigasi
              </p>
              <ul className="grid grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-1.5 text-xs sm:text-sm text-zinc-600">
                <li>
                  <a href="#tentang" className="hover:text-[#D6001C] transition-colors">
                    Tentang &amp; Jadwal
                  </a>
                </li>
                <li>
                  <a href="#bidang" className="hover:text-[#D6001C] transition-colors">
                    9 Bidang &amp; Proyek
                  </a>
                </li>
                <li>
                  <a href="#dokumentasi" className="hover:text-[#D6001C] transition-colors">
                    Dokumentasi Praktik
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-[#D6001C] transition-colors">
                    Alur &amp; Peran Orang Tua
                  </a>
                </li>
                <li className="col-span-2 pt-0.5">
                  <a
                    href={PORTAL_LOGIN_URL}
                    className="inline-flex items-center gap-1 font-semibold text-[#D6001C] hover:underline"
                  >
                    <span>Login Portal DTP</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Middle Row: Full-Width Partner Strip (1-row horizontal peek on mobile, wrap on sm+) */}
          <div className="pt-4 border-t border-zinc-200/70 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Mitra Pendamping
            </p>
            <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-between overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory overscroll-x-contain -mx-4 px-4 scroll-px-4 pr-6 sm:mx-0 sm:px-0 sm:pr-0 py-1 gap-x-5 sm:gap-x-6 gap-y-3">
              {BIDANG_SPECS.map((b) => (
                <button
                  key={b.code}
                  type="button"
                  onClick={() => handleSelectPartner(b.code)}
                  title={`Lihat bidang ${b.name} bersama ${b.partner}`}
                  className="shrink-0 snap-start min-h-[44px] inline-flex items-center justify-center opacity-85 hover:opacity-100 hover:scale-[1.03] transition-all cursor-pointer rounded-lg px-1 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C]"
                >
                  <PartnerMark bidang={b} size="sm" />
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 pb-[env(safe-area-inset-bottom)] border-t border-zinc-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] sm:text-xs text-zinc-500">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <span>© 2026 Digital Talent Program · SMK Telkom Sidoarjo</span>
              <span className="hidden sm:inline text-zinc-300">·</span>
              <span className="font-medium text-zinc-600">
                Build Your Skills, Shape Your Future.
              </span>
            </div>

            <a
              href="#"
              className="hidden sm:inline-flex items-center gap-1.5 font-medium text-zinc-600 hover:text-[#D6001C] transition-colors"
            >
              <span>Kembali ke atas</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
