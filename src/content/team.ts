
import type { TeamMember } from "@/types/content";

export type TeamPerson = {
  name: string;
  role: string;
};

export type TeamDivision = {
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  leaders: TeamPerson[];
  members: TeamPerson[];
};

export const teamContent = {
  pageNumber: "03",
  eyebrow: "TIM KAMI",
  headingPrefix: "Orang-orang di balik ",
  headingHighlight: "setiap karya",
  headingSuffix: ".",

  members: [
    {
      name: "Deka Founder",
      initial: "D",
      role: "FOUNDER · CREATIVE DIRECTOR",
      roleColor: "#FF9A73",
      description:
        "Memimpin arah kreatif dan memastikan setiap proyek selaras dengan tujuan klien.",
      gradient:
        "radial-gradient(circle at 30% 25%, #FF6B3D 0%, rgba(255,107,61,0) 55%), radial-gradient(circle at 75% 80%, #EC3A8C 0%, rgba(236,58,140,0) 55%), rgba(255,255,255,0.06)",
      kind: "founder",
    },
    {
      name: "Tim Web Dev",
      initial: "W",
      role: "WEB DEVELOPMENT",
      roleColor: "#5FD6F2",
      description:
        "Membangun website yang cepat, aman, dan nyaman di semua perangkat.",
      gradient:
        "radial-gradient(circle at 70% 25%, #1BC0E8 0%, rgba(27,192,232,0) 55%), radial-gradient(circle at 25% 80%, #1F6FE5 0%, rgba(31,111,229,0) 55%), rgba(255,255,255,0.06)",
      kind: "division",
      divisionId: "web",
    },
    {
      name: "Tim Desain",
      initial: "G",
      role: "GRAPHIC DESIGN",
      roleColor: "#F77DB4",
      description:
        "Merancang identitas visual dan konten yang konsisten dan mudah dikenali.",
      gradient:
        "radial-gradient(circle at 70% 25%, #EC3A8C 0%, rgba(236,58,140,0) 55%), radial-gradient(circle at 25% 80%, #8A2BE2 0%, rgba(138,43,226,0) 55%), rgba(255,255,255,0.06)",
      kind: "division",
      divisionId: "design",
    },
    {
      name: "Tim Produksi/Dokumentasi",
      initial: "P",
      role: "PHOTO & VIDEO",
      roleColor: "#FFC94D",
      description:
        "Merekam momen dan mengolahnya menjadi cerita visual yang kuat.",
      gradient:
        "radial-gradient(circle at 30% 25%, #FFB300 0%, rgba(255,179,0,0) 55%), radial-gradient(circle at 75% 80%, #1F6FE5 0%, rgba(31,111,229,0) 55%), rgba(255,255,255,0.06)",
      kind: "division",
      divisionId: "production",
    },
  ] satisfies (TeamMember & {
    kind: "founder" | "division";
    divisionId?: string;
  })[],

  founder: {
    name: "Ahmad Munajat Qodrat",
    role: "Founder · Creative Director",
    description:
      "Memimpin DEKA CREATIVELY dan mengarahkan visi kreatif di setiap proyek.",
  } satisfies TeamPerson & { description: string },

  divisions: {
    web: {
      title: "Web Development",
      subtitle: "Digital experience & development",
      description:
        "Tim yang menangani perancangan dan pengembangan pengalaman digital DEKA.",
      accent: "#5FD6F2",
      leaders: [
        { name: "Reqi", role: "Web Development Leader" },
      ],
      members: [
        { name: "Agha", role: "Team Member" },
      ],
    },

    design: {
      title: "Graphic Design",
      subtitle: "Visual identity & creative design",
      description:
        "Tim yang mengolah ide menjadi identitas visual dan materi komunikasi.",
      accent: "#F77DB4",
      leaders: [
        { name: "Melan", role: "Graphic Design Leader" },
      ],
      members: [
        { name: "Alfin", role: "Team Member" },
        { name: "Zihan", role: "Team Member" },
        { name: "Robby", role: "Team Member" },
      ],
    },

    production: {
      title: "Dokumentasi",
      subtitle: "Photography, videography & production",
      description:
        "Tim yang bertanggung jawab atas produksi foto, video, dan dokumentasi.",
      accent: "#FFC94D",
      leaders: [
        { name: "Naufal", role: "Production Leader" },
        { name: "Ifan", role: "Production Leader" },
      ],
      members: [
        { name: "Hendrik", role: "Team Member" },
        { name: "Akbar", role: "Team Member" },
      ],
    },
  } satisfies Record<string, TeamDivision>,

  toolsTitle: "PERANGKAT KERJA",
  toolsSubtitle: "Standar industri untuk hasil yang rapi dan siap pakai.",

  tools: [
    "Figma",
    "Adobe Illustrator",
    "Adobe Photoshop",
    "Premiere Pro",
    "WordPress",
  ],
};
