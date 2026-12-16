import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import SmoothAnchorHandler from "@/components/SmoothAnchorHandler";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Digital Talent Program (DTP) — SMK Telkom Sidoarjo",
  description:
    "Program pengembangan kompetensi berbasis industri untuk siswa kelas XI SIJA & TJAT SMK Telkom Sidoarjo bersama 9 mitra industri terkemuka.",
  icons: {
    icon: "/brand/DTP_Monogram.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body className="bg-white text-zinc-900 font-sans antialiased selection:bg-[#D6001C] selection:text-white">
        <SmoothAnchorHandler />
        {children}
      </body>
    </html>
  );
}
