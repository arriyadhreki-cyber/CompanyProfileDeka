import type { PackageTier } from "@/types/content";

export const packagesContent = {
  pageNumber: "08",
  eyebrow: "PAKET LAYANAN",
  headingPrefix: "Package ",
  headingHighlight: "Promotion",
  headingSuffix: " !!!",
  tiers: [
    {
      id: "Pembuatan Website",
      name: "Web Building",
      subtitle: "Pembuatan website profesional untuk bisnis Anda.",
      price: "Start From Rp. 500.000",
      accentColor: "#FF9A73",
      features: [
        "Landing page",
        "Company Profile",
        "Revisi",
        "Custom Design",
        "Fitur Sosmed",
        "Animation",
      ],
    },
    {
      id: "Desain Grafis",
      name: "Desain Grafis",
      subtitle: "Materi desain visual kreatif untuk kebutuhan brand.",
      price: "Start From Rp.100.000",
      featured: true,
      accentColor: "#F77DB4",
      features: [
        "Logo",
        "Poster",
        "Feed Instagram",
        "Banner",
        "Thumbnail",
        "Dll",
      ],
    },
    {
      id: "Dokumentasi (Foto & Video)",
      name: "Dokumentasi",
      subtitle: "Layanan foto dan video profesional untuk berbagai acara.",
      price: "Start From 1 Jt",
      accentColor: "#5FD6F2",
      features: [
        "Video Konten",
        "Video Cinematic",
        "Foto kegiatan",
        "Dokumentasi event",
      ],
    },
  ] as PackageTier[],
};
