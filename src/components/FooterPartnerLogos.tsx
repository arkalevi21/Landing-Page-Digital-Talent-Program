"use client";

import PartnerMark from "@/components/PartnerMark";
import { BIDANG_SPECS } from "@/data/dtpContent";

export default function FooterPartnerLogos() {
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
  );
}
