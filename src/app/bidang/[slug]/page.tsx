import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SkillBadgeIcon, ToolChip } from "@/components/BidangIcons";
import PartnerMark from "@/components/PartnerMark";
import {
  BIDANG_SPECS,
  COLLABORATION_PROJECTS,
  PORTAL_LOGIN_URL,
} from "@/data/dtpContent";

export const dynamicParams = false;

export function generateStaticParams() {
  return BIDANG_SPECS.map((bidang) => ({
    slug: bidang.code.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bidang = BIDANG_SPECS.find(
    (b) => b.code.toLowerCase() === slug.toLowerCase()
  );
  if (!bidang) {
    return {
      title: "Bidang Keahlian — Digital Talent Program",
    };
  }
  return {
    title: `${bidang.name} — Digital Talent Program SMK Telkom Sidoarjo`,
    description: bidang.simpleSummary,
  };
}

export default async function BidangDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIdx = BIDANG_SPECS.findIndex(
    (b) => b.code.toLowerCase() === slug.toLowerCase()
  );

  if (currentIdx < 0) {
    notFound();
  }

  const bidang = BIDANG_SPECS[currentIdx];
  const prevBidang =
    BIDANG_SPECS[(currentIdx - 1 + BIDANG_SPECS.length) % BIDANG_SPECS.length];
  const nextBidang = BIDANG_SPECS[(currentIdx + 1) % BIDANG_SPECS.length];
  const relatedProjects = COLLABORATION_PROJECTS.filter((p) =>
    p.involvedCodes.includes(bidang.code)
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      {/* Sticky Minimal Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-100 bg-white/95 backdrop-blur-md">
        <div className="site-container h-14 sm:h-16 flex items-center justify-between gap-3">
          <Link
            href="/#bidang"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs sm:text-sm font-semibold text-zinc-800 hover:text-[#D6001C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Kembali ke 9 Bidang</span>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold tabular-nums text-zinc-500 mr-1">
              <span className="text-zinc-950">{bidang.index}</span> / 09
            </span>
            <Link
              href={`/bidang/${prevBidang.code.toLowerCase()}/`}
              aria-label={`Bidang sebelumnya: ${prevBidang.name}`}
              className="w-9 h-9 rounded-full bg-[#F7F7F8] hover:bg-zinc-100 ring-1 ring-zinc-200/80 text-zinc-700 flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link
              href={`/bidang/${nextBidang.code.toLowerCase()}/`}
              aria-label={`Bidang berikutnya: ${nextBidang.name}`}
              className="w-9 h-9 rounded-full bg-[#D6001C] hover:bg-[#A30015] text-white flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Spacious Cardless Editorial Content */}
      <main className="flex-1 site-container py-7 sm:py-12">
        <article className="max-w-3xl mx-auto space-y-8 sm:space-y-10">
          {/* Hero Header */}
          <header className="space-y-4 pb-6 border-b border-zinc-100">
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-950 leading-[1.12]">
              {bidang.name}
            </h1>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
                Mitra Pendamping
              </span>
              <PartnerMark bidang={bidang} size="md" align="center" />
            </div>
          </header>

          {/* Curriculum Summary */}
          <section>
            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              {bidang.summary}
            </p>
          </section>

          {/* Core & Supporting Competencies */}
          <section className="pt-6 border-t border-zinc-100 space-y-5">
            <div className="space-y-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Kompetensi Inti
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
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

            <div className="border-l-2 border-[#D6001C]/35 pl-3.5 py-0.5">
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                <span className="font-semibold text-zinc-900">
                  Kompetensi Pendukung ·{" "}
                </span>
                {bidang.supportingSkills.join(" · ")}
              </p>
            </div>
          </section>

          {/* Career Prospects */}
          <section className="pt-6 border-t border-zinc-100 space-y-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Prospek Karir
            </h2>
            <div className="flex flex-wrap gap-2">
              {bidang.careerProspects.map((career) => (
                <span
                  key={career}
                  className="px-3 py-1.5 rounded-full bg-[#F7F7F8] text-zinc-900 ring-1 ring-zinc-200/75 text-xs sm:text-sm font-medium"
                >
                  {career}
                </span>
              ))}
            </div>
          </section>

          {/* Tools & Technologies */}
          <section className="pt-6 border-t border-zinc-100 space-y-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Tools &amp; Teknologi ({bidang.tools.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {bidang.tools.map((tool) => (
                <ToolChip key={tool} tool={tool} />
              ))}
            </div>
          </section>

          {/* Related Cross-Discipline Projects */}
          <section className="pt-6 border-t border-zinc-100 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Terlibat di Proyek Terpadu ({relatedProjects.length})
              </h2>
              <Link
                href="/#proyek-terpadu"
                className="text-xs font-semibold text-[#D6001C] hover:underline"
              >
                Lihat semua proyek
              </Link>
            </div>

            <div className="divide-y divide-zinc-100">
              {relatedProjects.map((project) => (
                <div key={project.title} className="py-3.5 first:pt-1 last:pb-0 space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-zinc-950">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>

      {/* Ultra-Compact Bottom Bar (No Card Boxes, Linear Next Step) */}
      <footer className="border-t border-zinc-200/70 bg-[#FAFAFA] py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="site-container max-w-3xl mx-auto flex items-center justify-between gap-3 text-xs">
          <Link
            href="/#bidang"
            className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-zinc-700 hover:text-zinc-950 transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Semua 9 Bidang</span>
          </Link>

          {currentIdx < BIDANG_SPECS.length - 1 ? (
            <Link
              href={`/bidang/${nextBidang.code.toLowerCase()}/`}
              className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#D6001C] hover:underline truncate"
            >
              <span className="truncate">Lanjut: {nextBidang.shortName}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          ) : (
            <a
              href={PORTAL_LOGIN_URL}
              className="inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#D6001C] hover:underline shrink-0"
            >
              <span>Masuk Portal DTP</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          )}
        </div>
      </footer>
    </div>
  );
}
