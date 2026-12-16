"use client";

import PartnerMark from "@/components/PartnerMark";
import { BIDANG_SPECS } from "@/data/dtpContent";

export default function HeroPartnerStrip() {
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
    <div className="mt-9 sm:mt-12 pt-7 sm:pt-9 border-t border-zinc-100">
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500 text-center mb-4 sm:mb-6">
        Mitra Industri &amp; Praktisi Pendamping
      </p>
      <div className="max-w-5xl mx-auto flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory overscroll-x-contain -mx-4 px-4 scroll-px-4 pr-6 sm:mx-0 sm:px-0 sm:pr-0 py-1 -my-1 gap-x-7 sm:gap-x-8 lg:gap-x-10 gap-y-5">
        {BIDANG_SPECS.map((bidang) => (
          <button
            key={bidang.code}
            type="button"
            onClick={() => handleSelectPartner(bidang.code)}
            title={`Lihat bidang ${bidang.name} bersama ${bidang.partner}`}
            className="shrink-0 snap-start min-h-[44px] inline-flex items-center justify-center opacity-85 hover:opacity-100 transition-all hover:scale-[1.03] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C] rounded-lg px-1.5 py-1"
          >
            <PartnerMark bidang={bidang} size="md" />
          </button>
        ))}
      </div>
    </div>
  );
}
