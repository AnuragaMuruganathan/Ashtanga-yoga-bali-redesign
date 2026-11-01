import type { StaticImageData } from "next/image";
import { images } from "./images";

export type Photo = { image: StaticImageData; alt: string; caption?: string };
export type Endorsement = { quote: string[]; name: string; role?: string; photo?: Photo };

export const prem = {
  name: "Anthony “Prem” Carlisi",
  shortName: "Prem",
  href: "/about-us/prem/",
  portrait: { image: images.premPortrait, alt: "Anthony Prem Carlisi" },
  /** Short bio used on program pages (original copy). */
  excerpt:
    "I began my journey into the Ashtanga Yoga world since 1978. I was blessed with the rare opportunity to be with “Guruji” (Pattabhi Jois) in the most intimate settings from the very beginning…",
  metaDescription:
    "In 1978 I began my journey into the Ashtanga Yoga world. I was blessed with the rare opportunity to be with “Guruji” (Pattabhi Jois) in the most intimate settings from the very beginning.",
  bio: [
    "I began my journey into the world of Consciousness when I was 15 years young. It started with wanting to know more than the current traditional Religiousness of Catholicism. I explored the depths of the Superconscious by taking Psychedelics, namely Mescaline and LSD. This opened my “eyes” (third eye) to what was beyond and gave me glimpses of what was possible Inside.",
    "This eventually led me to Meditation when I was 18 and propelled me to discover Ashtanga Yoga when I was 21.",
    "In 1978 I started my journey into the Ashtanga Yoga world. I was blessed with the rare opportunity to be with “Guruji” ([Pattabhi Jois](https://en.wikipedia.org/wiki/K._Pattabhi_Jois)) in the most intimate settings from the very beginning. I continued to practice and study with him in India and wherever else I could until his passing in 2009.",
    "In 1983 I had the great good fortune of meeting and studying with Dr. Vasant Lad along with senior teachers of Ayurveda, namely Dr. David Frawley and Dr. Robert Svoboda at the Ayurvedic Institute in Albuquerque, New Mexico until 1987. I have a thorough understanding of the principles of Life and Living according to this ancient Science from India. I incorporate these principles into all my teachings. Krishnamachariya and Pattabhi Jois were advocates of this method of lifestyle and teaching in everything they taught as well.",
    "Along with this I have studied extensively with Master teachers in the Arts of Tantra, Meditation (Surat Shabd Yoga/The Yoga of connection to the Sound Current) Herbology, Acupuncture/Chi Gong, Pranayama, Fasting/Cleansing, Iridology, Shiatsu Massage, Pancha Karma, and other forms of Hatha Yoga (Iyengar/Krishnamachariya).",
    "Today I am blessed with having the [Ashtanga Yoga Bali Research Center](/) with my loving wife [Radha](/about-us/radha/). AYBRC is a culmination of our combined energy from our devoted practice and teaching of the traditional method of Ashtanga Yoga and the Vedic Science of Ayurveda to thousands of students around the Globe. I am forever grateful for this opportunity to share with you what I have learned and continue to learn.",
  ],
  photos: [
    { image: images.premBack, alt: "Prem, in the Shala at Ashtanga Yoga Bali Research Centre" },
    { image: images.premTeaching2018, alt: "Prem Carlisi teaching a student in the shala, 2018" },
    { image: images.gurujiAdjustingPrem, alt: "Guruji giving Prem an adjustment in Rajakapotasana", caption: "Guruji giving Prem adjustment in Rajkapotasana" },
    { image: images.premCliff, alt: "Prem in a hand balance on a cliff edge" },
  ] satisfies Photo[],
  interview: {
    podcastSrc: "https://embed.podcasts.apple.com/us/episode/1000360130710",
    video: { id: "MqfxypzyV54", title: "Interview with Prem by Yoga Anatomy" },
  },
  endorsements: [
    {
      quote: [
        "Anthony Carlisi is a wonderful teacher of Ashtanga yoga. His many years of practice and study have given him a very deep understanding of Ashtanga. He approaches from a place of profound spirituality and connection with the true purpose of the practice and what it is supposed to achieve. His experience deepens the students experience. He helps to align the mind with the physical body through his teachings. The asanas are quickly strengthened under his tutelage. He is also very knowledgeable about Ayurvedic medicine which I believe gives him more insight into the body/mind/spirit connection. Practicing with Anthony immediately connects one with the true depth and meaning of this very special form of yoga.",
      ],
      name: "Gwyneth Paltrow",
      role: "Actress",
      photo: { image: images.withGwyneth, alt: "Prem with Gwyneth Paltrow" },
    },
    {
      quote: [
        "Anthony was my first yoga teacher and gave me the ideal starting course; he was patient and kind and really took the time to explain things. I was deeply suspicious when I started but that suspicion soon evaporated. He is a lovely guy and a great teacher, and everyone would benefit from taking lessons with him.",
      ],
      name: "Chris Martin",
      role: "Lead Singer of Coldplay",
      photo: { image: images.withChrisMartin, alt: "Prem with Chris Martin before a concert, 2005" },
    },
    {
      quote: [
        "Raghava (Anthony) is one of my oldest and dearest friends in the Ashtanga Yoga community. We met 30 years ago when we were both neophytes in the yoga world. Anthony brings a depth of experience and insight to his teaching that only a quarter century of practice can bring. Along with his vast experience of practice and teaching, Anthony also has a thorough knowledge of Yoga’s sister science–Ayurveda. The combining of these methodologies is a great boon to the student. Anthony brings a light hearted and playful approach to yoga and life that is delight to be around.",
      ],
      name: "Tim Miller",
      role: "Senior Ashtanga Teacher",
      photo: { image: images.withTimMiller, alt: "Prem with Tim Miller and yogis" },
    },
    {
      quote: [
        "It is an honor to write this recommendation for Anthony Carlisi. We began practicing Ashtanga Yoga together in 1978, in Encinitas, California, when Nancy Gilgoff and I brought K. Pattabhi Jois, to America for the second time. Anthony and I have been friends ever since. Anthony has a sterling reputation for consciously and carefully teaching the Ashtanga Yoga method to students of all levels, from elementary to advanced. I solidly support Anthony in all of his endeavors as he spreads our knowledge and love for Ashtanga Yoga throughout the world.",
      ],
      name: "David Williams",
      role: "First Western Ashtanga Yogi, 1973",
      photo: { image: images.davidWilliams, alt: "David Williams" },
    },
    {
      quote: [
        "I know Anthony is a great yoga teacher and has been practicing for over thirty years, since I’ve known him. He has all my love and support as he travels around the world sharing Ashtanga Yoga.",
      ],
      name: "Manju Jois",
      role: "Pattabhi Jois’ Son",
      photo: { image: images.withJois, alt: "Prem and Radha with Manju and Sathu Jois" },
    },
    {
      quote: [
        "Anthony ‘Prem’ Carlisi brings together the integral, timeless healing wisdom of Ayurveda, Yoga and Tantra as healing modalities for mankind. His depth of study and practice makes him a pioneer in these fields.",
      ],
      name: "Vasant Lad",
      role: "World Renown Ayurvedic Master",
      photo: { image: images.vasantLad, alt: "Ayurvedic master Dr. Vasant Lad and his wife Uma" },
    },
    {
      quote: [
        "Dan worked with me over an 8 month period. It was during the time of his training for the 2000 Olympics. He had some injuries at the time, but we were making great progress. I just recently visited Dan and his wife Leilani in their home and they both agreed saying “that was the best I’ve ever felt physically and mentally in my life”.",
        "Unfortunately Dan hurt his big toe just a few days before the actual Games in 2000. I felt he was definitely on his way to a second Gold Medal. Most importantly Dan lives his life like the champion that he is.",
      ],
      name: "Dan O’Brien",
      role: "Olympic Decathlon Gold Medalist 1996",
      photo: { image: images.danOBrien, alt: "Prem with Olympic Decathlon Gold Medalist Dan O’Brien in 1996" },
    },
    {
      quote: [
        "Prem has been my primary teacher of Ashtanga for the 5 past years when he gave me my first lesson. I had a little yoga experience before, but with Prem, the practice became so much more real for me! Teaching it in a phase, form and manner that made me relax more. No dogma, just pure Yoga from a gangster of the spirit. I consider him a good friend and brother from another mother.",
      ],
      name: "Terje Haakonsen",
      role: "World Class Snowboarder from Norway",
    },
    {
      quote: [
        "Anthony is a very dear friend and a dedicated yogi, on and off the mat — a gift that only comes from ‘long practice’ done faithfully and regularly. There is no substitute for experience and over the last 30 years Anthony has gone deeply into this practice as an instructor and as a student. His wisdom gained from experience has allowed him to give me much needed perspective on my own practice, especially when I have faced obstacles. At different times he has inspired me, motivated me, and consoled me — regardless, I have always enjoyed sharing practice with Anthony. He helps to make practice fun. He’s like a big kid — not childish, but childlike and ready to laugh and learn. Anthony helps me to work hard and enjoy it — to laugh, enjoy, play and evolve.",
      ],
      name: "Olaf Kalfas",
      role: "Former student/Kauai (starting 5th series)",
    },
    {
      quote: [
        "Anthony Carlisi brings a twenty year long study and practice of Ayurvedic medicine into his teaching of yoga. This provides him much insight into yogic healing and yoga therapy, which few yoga teachers today can claim. It makes him one of the most important Yoga teachers in the world for integrating an Ayurvedic approach to Yoga practice, which will probably be the cutting edge of Yoga for the future.",
      ],
      name: "David Frawley",
      role: "Author of Yoga and Ayurvedic Healing",
    },
    {
      quote: [
        "Anthony Carlisi is an expert Yoga instructor who is able to tailor his classes to meet exactly the needs and abilities of students at all levels. Highly recommended.",
      ],
      name: "Dean Ornish, M.D.",
    },
  ] satisfies Endorsement[],
};

export const radha = {
  name: "Heather “Radha” Carlisi",
  shortName: "Radha",
  href: "/about-us/radha/",
  portrait: { image: images.radhaPortrait, alt: "Heather Radha Carlisi" },
  excerpt:
    "Radha began her Ashtanga practice in 1990, at the age of 20. After meeting Guruji, she felt completely committed and devoted to the practice. He gave her the confidence to actually immerse herself and at that point she knew she wanted to teach the method as her life’s work…",
  metaDescription:
    "Radha began her Ashtanga practice in 1990, at the age of 20, when she was a sophomore at Pepperdine University in Malibu, CA.",
  bio: [
    "Radha began her Ashtanga practice in 1990, at the age of 20, when she was a sophomore at Pepperdine University in Malibu, CA. She wandered into a primary series class at Yoga Works, after looking up “Yoga”, in the Yellow Pages.",
    "The teacher was renowned Ashtangi, Chuck Miller. She considers herself very blessed to have had such a profound teacher from the first day! After that first class, she knew this practice was meant to be a lifelong one, and that it was the beginning of her journey. She even told Chuck after class, she knew she wanted to teach. Of course he probably thought she was just being a naive twenty-year old!",
    "Radha studied with Chuck for five years and then in 1995, she made her first trip to see Sri K. Pattabhi Jois, in Mysore, India. After meeting Guruji, she felt completely committed and devoted to the practice. He gave her the confidence to actually immerse herself and at that point she knew she wanted to teach the method as her life’s work. After the return of her first trip to Mysore, she quit her job in the Los Angeles fashion business and devoted her life solely to the study of all aspects of Ashtanga yoga. She began to study with much-respected Ashtangi Maty Ezraty, original owner of Yoga Works, who asked her to teach at the studio. Radha is deeply grateful for the knowledge she learned and shared while Yoga Works was still a grassroots studio.",
    "Being at Yoga Works, one of the first world-famous studios, gave Radha the opportunity to take workshops with many of the world’s most prominent teachers such as Richard Freeman, Manju Jois, Tim Miller, Dena Kingsberg, Annie Pace, Dona Holleman, Gabriella Guibilaro, and many others. She continued to travel to India to study with Guruji, as well as attending all of his US tours. Guruji gave Radha a personal verbal blessing to teach in 2000 during his visit in New York City. And in 2005, after fifteen years of solid practice, Guruji gave her official authorization to teach.",
    "In addition to studying Ashtanga Yoga, Radha has a passion for the science of Ayurveda. She has studied with Maya Tiwari, Amadea Morningstar, and at The American School of Complimentary Medicine in Los Angeles, as well as with her husband, Prem, an Ayurvedic doctor who studied with Dr. Vasant Lad. Her love for Ayurveda inspired her to really delve into nutrition and cooking, which (next to Prem) is her true love! Radha continues to study this science deeply to increase her personal knowledge. She has also been greatly influenced by the workshops she’s attended with Paul Pitchford, author of Healing with Whole Foods, of which she feels were life changing.",
    "In 2006, she met her dearest Love and now husband, Anthony “Prem” Carlisi at a Ziggy Marley concert. That was the start of the joint teaching team of “Prem and Radha” (LOL — “Pradha”), in Sri Lanka, and eventually led to the opening of their shala, Ashtanga Yoga Bali Research Center in Pejeng, Bali. Radha has a “daughter,” Mira, through Prem, and is now also a “grandmother” to little Einin :), as well as an Aunty to her first nephew, Ford.",
  ],
  photos: [
    { image: images.radhaArchive, alt: "Radha practicing, archive photograph" },
    { image: images.radhaFeetBehindHead, alt: "Radha in a feet-behind-head posture" },
    { image: images.radhaViktor, alt: "Radha in the shala, photographed by Viktor Bentley" },
    { image: images.radhaDscf, alt: "Radha practicing" },
  ] satisfies Photo[],
};

export const teachers = [prem, radha];
