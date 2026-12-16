import { ArrowRight, BookOpenCheck, Briefcase, GraduationCap, Users } from "lucide-react";
import HeroPartnerStrip from "@/components/HeroPartnerStrip";
import { AUDIENCE_PATHS, HERO_METRICS } from "@/data/dtpContent";

const AUDIENCE_ICONS = [GraduationCap, Users, BookOpenCheck, Briefcase] as const;

export default function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Subtle light red radial glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#D6001C]/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative site-container pt-5 pb-10 sm:pt-8 sm:pb-12 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 xl:gap-14 items-center">
          {/* Left Content — Clean without top eyebrow pill */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="space-y-3.5 sm:space-y-4">
              <h1 className="text-[30px] sm:text-4xl lg:text-[44px] xl:text-[52px] font-semibold tracking-tight text-zinc-950 leading-[1.08]">
                Build Real Skills,
                <span className="block text-[#D6001C] mt-1">
                  Create Real Projects.
                </span>
              </h1>
              <p className="text-[13px] sm:text-sm lg:text-base text-zinc-600 max-w-xl leading-relaxed">
                <strong className="text-zinc-900 font-semibold">
                  Digital Talent Program (DTP)
                </strong>{" "}
                SMK Telkom Sidoarjo membekali siswa kelas XI SIJA &amp; TJAT melalui 9 bidang spesialisasi, pendampingan praktisi industri, dan pengalaman membangun proyek digital nyata.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#bidang"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-3 py-3 sm:px-6 sm:py-3.5 bg-[#D6001C] hover:bg-[#A30015] text-white text-xs sm:text-sm font-semibold whitespace-nowrap rounded-full transition-all shadow-md shadow-[#D6001C]/20 cursor-pointer"
              >
                <span>Eksplor 9 Bidang</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </a>
              <a
                href="#jalur-peran"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-3 py-3 sm:px-6 sm:py-3.5 bg-zinc-100 hover:bg-zinc-200/80 text-zinc-900 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-full transition-colors cursor-pointer"
              >
                <span>Pilih Peran Anda</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-500 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Layered Modern Visual Collage (DSC05584 diagonal + Fiber Optic hands-on) */}
          <div className="lg:col-span-6 relative">
            <div className="relative max-w-[640px] lg:ml-auto">
              {/* Primary Campus Frame */}
              <div className="rounded-3xl overflow-hidden bg-zinc-100 shadow-2xl shadow-zinc-950/10 ring-1 ring-zinc-950/5">
                <img
                  src="/media/kampus-hero.webp"
                  alt="Gedung utama SMK Telkom Sidoarjo"
                  className="w-full aspect-[16/11] object-cover"
                />
              </div>

              {/* Secondary Offset Practice Frame (clean, no fabricated label) */}
              <div className="hidden sm:block absolute -bottom-6 -left-3 lg:-left-5 w-44 lg:w-52 xl:w-60 rounded-2xl overflow-hidden bg-white p-1.5 shadow-xl shadow-zinc-950/12 ring-1 ring-zinc-200/80">
                <img
                  src="/media/praktek-fiber-fokus.webp"
                  alt="Siswa SMK Telkom Sidoarjo melakukan tes praktik terminasi fiber optik"
                  className="w-full aspect-[4/3] object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clean Metrics Row */}
        <div className="mt-10 sm:mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl bg-[#F7F7F8] p-3.5 sm:p-5 lg:p-6 transition-colors hover:bg-zinc-100/90"
            >
              <p className="text-xl sm:text-2xl xl:text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-zinc-900">
                {metric.label}
              </p>
              <p className="mt-0.5 text-[11px] sm:text-xs text-zinc-500 leading-snug sm:leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Partner Logo Strip — clicking selects matching bidang */}
        <HeroPartnerStrip />

        {/* Audience Role Shortcuts — 1-click navigation per visitor segment */}
        <div
          id="jalur-peran"
          className="mt-9 sm:mt-11 pt-7 sm:pt-9 border-t border-zinc-100 space-y-4 sm:space-y-5 scroll-mt-24"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                Pintasan Sesuai Peran
              </p>
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 mt-0.5">
                Jelajahi DTP Berdasarkan Kebutuhan Anda
              </h2>
            </div>
            <p className="text-xs text-zinc-500">
              Pilih peran untuk langsung menuju bagian yang paling relevan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 sm:gap-2.5 lg:gap-4">
            {AUDIENCE_PATHS.map((item, idx) => {
              const Icon = AUDIENCE_ICONS[idx] ?? GraduationCap;
              return (
                <a
                  key={item.role}
                  href={item.href}
                  className="group rounded-2xl bg-[#F7F7F8] hover:bg-white px-3.5 py-3 lg:p-5 ring-1 ring-zinc-200/70 hover:ring-[#D6001C]/35 hover:shadow-sm flex flex-row lg:flex-col items-center lg:items-stretch justify-between gap-3 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C]"
                >
                  <div className="flex lg:block items-center gap-3 lg:space-y-2 min-w-0">
                    <span className="lg:hidden w-9 h-9 rounded-xl bg-white ring-1 ring-zinc-200/70 text-[#D6001C] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0 lg:space-y-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D6001C]">
                        <Icon className="hidden lg:block w-3.5 h-3.5 shrink-0" />
                        <span>{item.role}</span>
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-zinc-950 leading-snug truncate lg:whitespace-normal">
                        {item.headline}
                      </p>
                      <p className="hidden lg:block text-xs text-zinc-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] lg:text-xs font-semibold text-zinc-700 lg:text-zinc-800 group-hover:text-[#D6001C] shrink-0 transition-colors">
                    <span className="hidden sm:inline">{item.cta}</span>
                    <ArrowRight className="w-4 h-4 lg:w-3.5 lg:h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
