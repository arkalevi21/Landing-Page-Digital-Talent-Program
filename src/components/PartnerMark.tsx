import type { BidangSpec } from "@/data/dtpContent";

interface PartnerMarkProps {
  bidang: Pick<
    BidangSpec,
    | "partner"
    | "partnerLogo"
    | "partnerLabel"
    | "partnerLabelPosition"
    | "partnerLogoClass"
    | "partnerLogoRounded"
  >;
  size?: "sm" | "md";
  align?: "center" | "responsive-end";
  loading?: "eager" | "lazy";
}

export default function PartnerMark({
  bidang,
  size = "md",
  align = "center",
  loading = "lazy",
}: PartnerMarkProps) {
  const heightClass =
    size === "sm"
      ? bidang.partnerLogoClass?.sm ?? "h-5"
      : bidang.partnerLogoClass?.md ?? "h-6";

  const logoElement = bidang.partnerLogo ? (
    <img
      src={bidang.partnerLogo}
      alt={bidang.partner}
      loading={loading}
      decoding="async"
      className={`${heightClass} w-auto object-contain shrink-0 ${
        bidang.partnerLogoRounded ? "rounded-md" : ""
      }`}
    />
  ) : null;

  if (bidang.partnerLabel && bidang.partnerLabelPosition === "bottom") {
    const alignClass =
      align === "responsive-end"
        ? "items-start text-left sm:items-end sm:text-right"
        : "items-center text-center";

    return (
      <span className={`inline-flex flex-col gap-1 max-w-full ${alignClass}`}>
        {logoElement}
        <span
          className={`font-medium tracking-tight text-zinc-600 leading-tight ${
            size === "sm"
              ? "text-[10px]"
              : "text-[10px] sm:text-[11px]"
          }`}
        >
          {bidang.partnerLabel}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 max-w-full">
      {logoElement}
      {bidang.partnerLabel && (
        <span
          className={`font-semibold tracking-tight text-zinc-800 ${
            size === "sm"
              ? "text-[11px] sm:text-xs"
              : "text-xs sm:text-sm"
          }`}
        >
          {bidang.partnerLabel}
        </span>
      )}
    </span>
  );
}
