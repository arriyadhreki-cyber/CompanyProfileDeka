export const site = {
  name: "DEKA CREATIVELY",
  tagline: "Think. Create. Grow.",
  description:
    "Studio kreatif yang membantu bisnis tumbuh melalui website, desain grafis, dan dokumentasi yang berkarakter.",
  url: "https://dekacreatively.com",
  locale: "id_ID",
  email: "dekacreatively@gmail.com",
  whatsapp: "+62 812-3456-7890",
  socials: {
    instagram: "https://www.instagram.com/deka.creatively?avpt=eWJ4ZjRhdno2aHNh",
    linkedin: "https://linkedin.com/company/dekacreatively",
    behance: "https://behance.net/dekacreatively",
  },
} as const;

export type Site = typeof site;