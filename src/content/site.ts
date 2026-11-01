export const site = {
  name: "Ashtanga Yoga Bali Research Center",
  shortName: "AYBRC",
  tagline: "The Only Way Out is In",
  url: "https://www.ashtangayogabali.com",
  description:
    "Teach Ashtanga Yoga asana (postures), Ayurveda (lifestyle) and Meditation with love and compassion based on each individual’s body and mind.",
  email: "info@ashtangayogabali.com",
  premEmail: "prem@ashtangayogabali.com",
  location: "Pejeng Village, Ubud, Bali, Indonesia",
  social: {
    facebook: "https://www.facebook.com/ashtangayogabaliofficial/",
    instagram: "https://www.instagram.com/ashtangayogabali/",
    youtube: "https://www.youtube.com/ashtangayogabali1",
    twitter: "@ashtangabali",
  },
} as const;

/** The one-page sections, in order; the header highlights the one in view. */
export const sections = [
  { id: "programs", label: "Programs" },
  { id: "teachers", label: "Prem & Radha" },
  { id: "lineage", label: "Lineage" },
  { id: "shala", label: "The shala" },
  { id: "voices", label: "Students" },
  { id: "book", label: "Prem’s book" },
  { id: "faq", label: "FAQ" },
] as const;

export const applyAnchor = "#apply";
