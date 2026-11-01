import { images } from "./images";
import type { Photo } from "./teachers";

export type LineageMoment = {
  year: string;
  text: string;
  /** Captions describe the photograph itself; they never re-date it. */
  photo?: Photo;
  href?: string;
};

/**
 * The teachers' path to AYBRC, drawn only from the original About, Prem and
 * Radha pages and their archive captions.
 */
export const lineage: LineageMoment[] = [
  {
    year: "1975",
    text: "Guruji’s first trip to Encinitas, California. A pranayama circle with David Williams, David Swenson, Nancy Gilgoff and Brad Ramsey.",
    photo: { image: images.encinitas1975, alt: "Pranayama circle on Guruji’s first trip to Encinitas, California, 1975" },
  },
  {
    year: "1978",
    text: "Prem begins his journey into Ashtanga Yoga, with the rare opportunity to be with Guruji, Sri K. Pattabhi Jois, in the most intimate settings from the very beginning.",
    photo: {
      image: images.gurujiAdjustingPrem,
      alt: "Guruji giving Prem an adjustment in Rajakapotasana",
      caption: "Guruji giving Prem adjustment in Rajkapotasana",
    },
    href: "#teachers",
  },
  {
    year: "1979",
    text: "Prem’s first trip to Mysore, India.",
    photo: {
      image: images.mysore1979,
      alt: "Prem’s first trip to Mysore in 1979",
      caption: "Brad Ramsey/Gary Lopedota, Pistaschio, Sherry, Hans and Prem",
    },
  },
  {
    year: "1980",
    text: "The Maui Ashtanga tribe on Guruji’s tour.",
    photo: { image: images.maui1980, alt: "The Maui Ashtanga tribe on Guruji’s tour, 1980" },
  },
  {
    year: "1983",
    text: "Prem begins four years of study with Dr. Vasant Lad at the Ayurvedic Institute in Albuquerque, New Mexico, alongside Dr. David Frawley and Dr. Robert Svoboda.",
    photo: { image: images.vasantLad, alt: "Dr. Vasant Lad and his wife Uma", caption: "Dr. Vasant Lad and his wife Uma" },
  },
  {
    year: "1990",
    text: "Radha wanders into a primary series class at Yoga Works. The teacher is Chuck Miller, and she knows the practice is meant to be lifelong.",
    photo: { image: images.radhaArchive, alt: "Radha practicing, archive photograph" },
    href: "#teachers",
  },
  {
    year: "1995",
    text: "Radha’s first trip to Mysore to study with Sri K. Pattabhi Jois. She returns, leaves the Los Angeles fashion business and devotes her life to the practice.",
    photo: { image: images.gurujiFamily, alt: "Guruji with his wife Amma and daughter Saraswati", caption: "Guruji, his wife Amma, and daughter Saraswati" },
  },
  {
    year: "2005",
    text: "After fifteen years of solid practice, Guruji gives Radha official authorization to teach, five years after his verbal blessing in New York City.",
    photo: { image: images.radhaViktor, alt: "Radha in the shala, photographed by Viktor Bentley", caption: "Radha. Photo by Viktor Bentley" },
  },
  {
    year: "2007",
    text: "Having met in 2006, Prem and Radha begin teaching together at Prem’s retreat center in Tangalle, Sri Lanka, and complete his book, The Only Way Out is In.",
    photo: { image: images.pradha, alt: "Prem and Radha", caption: "Prem and Radha" },
    href: "#book",
  },
  {
    year: "2009",
    text: "Guruji passes away in May. In November, the Ashtanga Yoga Bali Research Center is born in Ubud, its name inspired by his Ashtanga Yoga Research Institute in Mysore.",
    photo: { image: images.ourShala, alt: "The open-air AYBRC shala", caption: "The shala in Pejeng" },
    href: "#shala",
  },
  {
    year: "Today",
    text: "A daily, year-round Mysore practice in Pejeng village, 15 minutes from Ubud Market, shared with a growing community of students.",
    photo: { image: images.group2026, alt: "Prem and Radha with students in the AYBRC shala, 2026", caption: "AYBRC, 2026" },
    href: "#programs",
  },
];
